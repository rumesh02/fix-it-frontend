"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ImagePlus, Pencil, Plus, Trash2, X } from "lucide-react";
import {
  Busy,
  FilePickerButton,
  FormAlert,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/forms/controls";
import { FieldError } from "@/components/ui/form-field";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { WORK_FIELDS } from "@/constants/work-fields";
import { errorMessage, useApi } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";
import {
  MAX_PORTFOLIO_PHOTOS,
  addPortfolioImages,
  createPortfolioItem,
  deletePortfolioItem,
  listPortfolio,
  removePortfolioImage,
  updatePortfolioItem,
} from "@/services/portfolio";
import type { PortfolioItem } from "@/types/profile";
import { fieldErrorsFromApi, formatDate, workFieldName } from "./labels";
import { CardSkeleton, LoadFailed } from "./parts";

const PHOTO_TYPES = "image/jpeg,image/png,image/webp";
const MAX_MB = 10;

type Details = {
  title: string;
  category: string;
  completedOn: string;
  description: string;
};
const EMPTY: Details = {
  title: "",
  category: "",
  completedOn: "",
  description: "",
};

function checkDetails(d: Details) {
  const errors: Record<string, string> = {};
  if (!d.title.trim()) errors.title = "Give the job a title.";
  if (d.completedOn && d.completedOn > new Date().toISOString().slice(0, 10))
    errors.completedOn = "The date can't be in the future.";
  return errors;
}

function checkPhotos(files: File[], room: number) {
  if (files.length > room)
    return `You can add ${room} more ${room === 1 ? "photo" : "photos"} to this job.`;
  if (files.some((f) => f.size > MAX_MB * 1024 * 1024))
    return `Each photo must be under ${MAX_MB} MB.`;
  return null;
}

const toPayload = (d: Details) => ({
  title: d.title.trim(),
  category: d.category || undefined,
  completedOn: d.completedOn || undefined,
  description: d.description.trim() || undefined,
});

export function PortfolioManager() {
  const { result, reload, set } = useApi(listPortfolio);
  const [adding, setAdding] = useState(false);

  if (result.state === "loading") return <CardSkeleton className="h-96" />;
  if (result.state === "failed") {
    if (
      result.error instanceof ApiError &&
      [401, 403].includes(result.error.status)
    ) {
      return (
        <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
          <p className="text-stone-700">Only professionals have a portfolio.</p>
          <ButtonLink href={ROUTES.login} className="mt-4">
            Log in
          </ButtonLink>
        </div>
      );
    }
    return <LoadFailed onRetry={reload} />;
  }
  const items = result.data;
  const replace = (item: PortfolioItem) =>
    set(items.map((x) => (x.id === item.id ? item : x)));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <ButtonLink href={ROUTES.profile} variant="outline">
            <ArrowLeft aria-hidden />
            My profile
          </ButtonLink>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Your portfolio
          </h1>
          <p className="mt-2 text-lg text-stone-600">
            Photos of jobs you&apos;ve done. Customers see them on your profile.
          </p>
        </div>
        {!adding && (
          <Button size="lg" onClick={() => setAdding(true)}>
            <Plus aria-hidden />
            Add a job
          </Button>
        )}
      </div>

      {adding && (
        <NewItemForm
          onCancel={() => setAdding(false)}
          onCreated={(item) => {
            set([item, ...items]);
            setAdding(false);
          }}
        />
      )}

      {items.length === 0 && !adding ? (
        <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-stone-200 px-6 py-16 text-center">
          <ImagePlus className="size-8 text-brand-500" aria-hidden />
          <h2 className="mt-4 text-xl font-bold text-stone-900">No jobs yet</h2>
          <p className="mt-2 max-w-sm text-stone-600">
            Add a few of your best jobs with before and after photos.
          </p>
        </div>
      ) : (
        <ul className="space-y-6">
          {items.map((item) => (
            <li key={item.id}>
              <ItemCard
                item={item}
                onChange={replace}
                onDeleted={() => set(items.filter((x) => x.id !== item.id))}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function DetailFields({
  details,
  errors,
  onChange,
}: {
  details: Details;
  errors: Record<string, string>;
  onChange: (patch: Partial<Details>) => void;
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <TextInput
        label="Job title"
        placeholder="Like kitchen rewiring in Kandy"
        maxLength={150}
        value={details.title}
        onChange={(title) => onChange({ title })}
        error={errors.title}
        className="sm:col-span-2"
      />
      <SelectInput
        label="Type of work"
        optional
        value={details.category}
        onChange={(category) => onChange({ category })}
        options={WORK_FIELDS.map((f) => ({ value: f.slug, label: f.name }))}
        error={errors.category}
      />
      <TextInput
        label="Finished on"
        optional
        type="date"
        max={new Date().toISOString().slice(0, 10)}
        value={details.completedOn}
        onChange={(completedOn) => onChange({ completedOn })}
        error={errors.completedOn}
      />
      <TextArea
        label="What did you do?"
        optional
        rows={3}
        maxLength={1000}
        value={details.description}
        onChange={(description) => onChange({ description })}
        error={errors.description}
        className="sm:col-span-2"
      />
    </div>
  );
}

function NewItemForm({
  onCancel,
  onCreated,
}: {
  onCancel: () => void;
  onCreated: (item: PortfolioItem) => void;
}) {
  const [details, setDetails] = useState(EMPTY);
  const [photos, setPhotos] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  function pick(files: File[]) {
    const problem = checkPhotos(files, MAX_PORTFOLIO_PHOTOS - photos.length);
    setErrors((e) => ({ ...e, images: problem ?? "" }));
    if (!problem) setPhotos([...photos, ...files]);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const found = checkDetails(details);
    if (photos.length === 0) found.images = "Add at least one photo.";
    setErrors(found);
    setFailure(null);
    if (Object.values(found).some(Boolean)) return;

    setSaving(true);
    try {
      onCreated(await createPortfolioItem(toPayload(details), photos));
    } catch (error) {
      setSaving(false);
      if (error instanceof ApiError)
        setErrors(fieldErrorsFromApi(error.fieldErrors));
      setFailure(
        errorMessage(error, "We couldn't save this job. Please try again."),
      );
    }
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8"
    >
      <h2 className="text-xl font-bold tracking-tight text-stone-900">
        Add a job
      </h2>
      <div className="mt-6">
        <DetailFields
          details={details}
          errors={errors}
          onChange={(patch) => setDetails((d) => ({ ...d, ...patch }))}
        />
      </div>
      <div className="mt-6">
        <p className="text-[15px] font-semibold text-stone-900">Photos</p>
        <p className="mt-1 text-sm text-stone-500">
          1 to {MAX_PORTFOLIO_PHOTOS} photos. JPG, PNG or WebP, up to {MAX_MB}{" "}
          MB each.
        </p>
        {photos.length > 0 && (
          <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {photos.map((file, i) => (
              <li key={`${file.name}-${i}`} className="relative aspect-square">
                <LocalPreview file={file} />
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => setPhotos(photos.filter((_, j) => j !== i))}
                  className="absolute top-1.5 right-1.5 grid size-8 place-items-center rounded-full bg-stone-950/70 text-white hover:bg-stone-950"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}
        {photos.length < MAX_PORTFOLIO_PHOTOS && (
          <FilePickerButton
            accept={PHOTO_TYPES}
            multiple
            onPick={pick}
            className="mt-3"
          >
            <ImagePlus aria-hidden />
            Choose photos
          </FilePickerButton>
        )}
        <FieldError
          id="new-item-images-error"
          message={errors.images || undefined}
        />
      </div>
      {failure && (
        <div className="mt-6">
          <FormAlert>{failure}</FormAlert>
        </div>
      )}
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="outline" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? <Busy>Saving…</Busy> : "Add to portfolio"}
        </Button>
      </div>
    </form>
  );
}

/** Shows a chosen file before it is uploaded. */
function LocalPreview({ file }: { file: File }) {
  const [url] = useState(() => URL.createObjectURL(file));
  return (
    <Image
      src={url}
      alt=""
      fill
      unoptimized
      className="rounded-xl object-cover ring-1 ring-stone-200"
      onLoad={() => URL.revokeObjectURL(url)}
    />
  );
}

function ItemCard({
  item,
  onChange,
  onDeleted,
}: {
  item: PortfolioItem;
  onChange: (item: PortfolioItem) => void;
  onDeleted: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [details, setDetails] = useState<Details>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function run(action: () => Promise<void>, fallback: string) {
    setBusy(true);
    setFailure(null);
    try {
      await action();
    } catch (error) {
      if (error instanceof ApiError)
        setErrors(fieldErrorsFromApi(error.fieldErrors));
      setFailure(errorMessage(error, fallback));
    } finally {
      setBusy(false);
    }
  }

  function startEditing() {
    setDetails({
      title: item.title,
      category: item.category ?? "",
      completedOn: item.completedOn ?? "",
      description: item.description ?? "",
    });
    setErrors({});
    setEditing(true);
  }

  function save(event: FormEvent) {
    event.preventDefault();
    const found = checkDetails(details);
    setErrors(found);
    if (Object.keys(found).length) return;
    run(async () => {
      onChange(await updatePortfolioItem(item.id, toPayload(details)));
      setEditing(false);
    }, "We couldn't save your changes.");
  }

  function addPhotos(files: File[]) {
    const problem = checkPhotos(
      files,
      MAX_PORTFOLIO_PHOTOS - item.images.length,
    );
    if (problem) return setFailure(problem);
    run(
      async () => onChange(await addPortfolioImages(item.id, files)),
      "We couldn't add the photos.",
    );
  }

  return (
    <article className="rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
      {editing ? (
        <form noValidate onSubmit={save}>
          <DetailFields
            details={details}
            errors={errors}
            onChange={(patch) => setDetails((d) => ({ ...d, ...patch }))}
          />
          <div className="mt-6 flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setEditing(false)}
              disabled={busy}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? <Busy>Saving…</Busy> : "Save"}
            </Button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-xl font-bold tracking-tight text-stone-900">
              {item.title}
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              {[
                workFieldName(item.category),
                item.completedOn && formatDate(item.completedOn),
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {item.description && (
              <p className="mt-3 whitespace-pre-line text-stone-700">
                {item.description}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={startEditing} disabled={busy}>
              <Pencil aria-hidden />
              Edit
            </Button>
            {confirmDelete ? (
              <Button
                onClick={() =>
                  run(async () => {
                    await deletePortfolioItem(item.id);
                    onDeleted();
                  }, "We couldn't remove this job.")
                }
                disabled={busy}
                className="bg-red-600 hover:bg-red-700 active:bg-red-800"
              >
                Remove for good
              </Button>
            ) : (
              <Button
                variant="outline"
                aria-label={`Remove ${item.title}`}
                onClick={() => setConfirmDelete(true)}
                disabled={busy}
              >
                <Trash2 aria-hidden />
              </Button>
            )}
          </div>
        </div>
      )}

      <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
        {item.images.map((image, i) => (
          <li key={image.id} className="relative aspect-square">
            <Image
              src={image.url}
              alt={`${item.title}, photo ${i + 1}`}
              fill
              unoptimized
              className="rounded-xl object-cover ring-1 ring-stone-200"
            />
            {item.images.length > 1 && (
              <button
                type="button"
                aria-label={`Remove photo ${i + 1}`}
                disabled={busy}
                onClick={() =>
                  run(
                    async () =>
                      onChange(await removePortfolioImage(item.id, image.id)),
                    "We couldn't remove the photo.",
                  )
                }
                className="absolute top-1.5 right-1.5 grid size-8 place-items-center rounded-full bg-stone-950/70 text-white hover:bg-stone-950 disabled:opacity-50"
              >
                <X className="size-4" aria-hidden />
              </button>
            )}
          </li>
        ))}
        {item.images.length < MAX_PORTFOLIO_PHOTOS && (
          <li className="aspect-square">
            <FilePickerButton
              accept={PHOTO_TYPES}
              multiple
              disabled={busy}
              onPick={addPhotos}
              className="size-full! flex-col rounded-xl! border-2 border-dashed px-2 text-sm whitespace-normal"
            >
              {busy ? (
                <Busy>Saving…</Busy>
              ) : (
                <>
                  <ImagePlus aria-hidden />
                  Add photos
                </>
              )}
            </FilePickerButton>
          </li>
        )}
      </ul>
      {failure && (
        <div className="mt-4">
          <FormAlert>{failure}</FormAlert>
        </div>
      )}
    </article>
  );
}
