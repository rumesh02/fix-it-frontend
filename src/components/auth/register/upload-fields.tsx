import { Camera, FileText, ImageIcon, Upload, X } from "lucide-react";
import type { ReactNode } from "react";
import { FieldError, OptionalMark } from "@/components/ui/form-field";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { controlProps } from "./fields";
import type { FieldsOf, RegisterForm } from "./form";

const MAX_MB = 10;
const MAX_FILES = 5;
const isTooLarge = (file: File) => file.size > MAX_MB * 1024 * 1024;

const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const DOCUMENT_TYPES = ["application/pdf", "image/jpeg"];

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** Profile photo or company logo, with a preview. */
export function PhotoField({
  form,
  label,
  hint,
  shape,
}: {
  form: RegisterForm;
  label: ReactNode;
  hint: string;
  /** Photos of people fill a circle; logos are shown whole in a square. */
  shape: "person" | "logo";
}) {
  const { photo } = form.values;
  const { m, L, t } = useI18n();
  const control = controlProps(form, "photo", true);
  const labelId = `${control.id}-label`;

  function select(file: File) {
    if (!PHOTO_TYPES.includes(file.type)) {
      form.setError("photo", m.register.upload.photoType);
      return;
    }
    if (isTooLarge(file)) {
      form.setError("photo", t((m) => m.register.upload.photoSize, { mb: MAX_MB }));
      return;
    }
    if (photo) URL.revokeObjectURL(photo.previewUrl);
    form.update({ photo: { file, previewUrl: URL.createObjectURL(file) } });
  }

  function remove() {
    if (photo) URL.revokeObjectURL(photo.previewUrl);
    form.update({ photo: null });
    document.getElementById(control.id)?.focus();
  }

  return (
    <div>
      <div className="flex items-center gap-5">
        <span
          className={cn(
            "grid size-24 shrink-0 place-items-center overflow-hidden",
            shape === "person" ? "rounded-full" : "rounded-2xl",
            photo
              ? "bg-white ring-1 ring-stone-200"
              : control.error
                ? "border-2 border-dashed border-red-400 bg-red-50/50 text-red-400"
                : "border-2 border-dashed border-stone-300 bg-stone-50 text-stone-500",
          )}
        >
          {photo ? (
            // A local blob preview, so next/image's optimiser doesn't apply.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo.previewUrl}
              alt={shape === "person" ? m.register.upload.yourPhoto : m.register.upload.yourLogo}
              className={cn(
                "size-full",
                shape === "person" ? "object-cover" : "object-contain p-1.5",
              )}
            />
          ) : shape === "person" ? (
            <Camera className="size-8" aria-hidden />
          ) : (
            <ImageIcon className="size-8" aria-hidden />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p id={labelId} className="text-[15px] font-semibold text-stone-900">
            {label}
          </p>
          <p
            id={control.hintId}
            data-fit="register.photo.hint"
            className="mt-0.5 text-sm text-stone-500"
          >
            {hint}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <label className="relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-stone-300 bg-white px-4 text-[15px] font-semibold text-stone-900 transition-colors hover:border-stone-400 hover:bg-stone-50 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-brand-500">
              <input
                id={control.id}
                name="photo"
                type="file"
                accept={PHOTO_TYPES.join(",")}
                aria-labelledby={labelId}
                aria-invalid={!!control.error}
                aria-describedby={control.describedBy}
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) select(file);
                  // Allow choosing the same file again after removing it.
                  event.target.value = "";
                }}
              />
              <Upload className="size-4" aria-hidden />
              {photo
                ? L((m) => m.register.upload.change)
                : L((m) => m.register.upload.choosePicture)}
            </label>
            {photo && (
              <button
                type="button"
                onClick={remove}
                className="min-h-11 rounded-full px-3 text-[15px] font-semibold text-stone-600 transition-colors hover:text-red-700"
              >
                {L((m) => m.register.upload.remove)}
              </button>
            )}
          </div>
        </div>
      </div>
      <FieldError id={control.errorId} message={control.error} />
    </div>
  );
}

/** One or more scanned documents (PDF or JPG), listed with a remove button. */
export function DocumentsField({
  form,
  name,
  label,
  hint,
  optional,
}: {
  form: RegisterForm;
  name: FieldsOf<File[]>;
  label: ReactNode;
  hint: string;
  optional?: boolean;
}) {
  const files = form.values[name];
  const { m, L, t } = useI18n();
  const control = controlProps(form, name, true);
  const labelId = `${control.id}-label`;
  const isFull = files.length >= MAX_FILES;

  function add(chosen: File[]) {
    const isNew = (file: File) =>
      !files.some(
        (f) =>
          f.name === file.name &&
          f.size === file.size &&
          f.lastModified === file.lastModified,
      );
    const allowed = chosen.filter((file) => DOCUMENT_TYPES.includes(file.type));
    const usable = allowed.filter((file) => !isTooLarge(file));
    const next = [...files, ...usable.filter(isNew)];

    // Keep the files that are fine, and explain any that were left out.
    form.update({ [name]: next.slice(0, MAX_FILES) });
    if (allowed.length < chosen.length)
      form.setError(name, m.register.upload.docType);
    else if (usable.length < allowed.length)
      form.setError(name, t((m) => m.register.upload.docSize, { mb: MAX_MB }));
    else if (next.length > MAX_FILES)
      form.setError(name, t((m) => m.register.upload.tooMany, { max: MAX_FILES }));
  }

  function remove(index: number) {
    form.update({ [name]: files.filter((_, i) => i !== index) });
    // The button that had focus is gone, so move focus to the file picker
    // (once it is enabled again, if the list was full).
    requestAnimationFrame(() => document.getElementById(control.id)?.focus());
  }

  return (
    <div>
      <p id={labelId} className="text-[15px] font-semibold text-stone-900">
        {label}
        {optional && <OptionalMark />}
      </p>
      <p
        id={control.hintId}
        data-fit={`register.${name}.hint`}
        className="mt-1 text-sm text-stone-500"
      >
        {hint}
      </p>

      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${file.size}-${file.lastModified}`}
              className="flex items-center gap-3 rounded-xl bg-stone-50 py-1.5 pr-1.5 pl-3 ring-1 ring-stone-200"
            >
              {file.type === "application/pdf" ? (
                <FileText className="size-5 shrink-0 text-brand-600" aria-hidden />
              ) : (
                <ImageIcon className="size-5 shrink-0 text-brand-600" aria-hidden />
              )}
              <span className="min-w-0 flex-1 truncate text-[15px] font-medium text-stone-900">
                {file.name}
              </span>
              <span className="shrink-0 text-sm text-stone-500">
                {formatSize(file.size)}
              </span>
              <button
                type="button"
                onClick={() => remove(index)}
                aria-label={t((m) => m.common.remove, { name: file.name })}
                className="grid size-11 shrink-0 place-items-center rounded-lg text-stone-500 transition-colors hover:bg-white hover:text-red-700"
              >
                <X className="size-5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}

      <label
        className={cn(
          "relative mt-3 flex min-h-16 items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-4 py-3 transition-colors has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-brand-500",
          isFull
            ? "cursor-not-allowed border-stone-200 text-stone-500"
            : "cursor-pointer text-brand-700",
          !isFull &&
            (control.error
              ? "border-red-400 bg-red-50/50"
              : "border-stone-300 bg-stone-50 hover:border-brand-400 hover:bg-brand-50/60"),
        )}
      >
        <input
          id={control.id}
          name={name}
          type="file"
          multiple
          disabled={isFull}
          accept={DOCUMENT_TYPES.join(",")}
          aria-labelledby={labelId}
          aria-invalid={!!control.error}
          aria-describedby={control.describedBy}
          className="sr-only"
          onChange={(event) => {
            // Copy first: clearing the input also empties its file list.
            const chosen = Array.from(event.target.files ?? []);
            event.target.value = "";
            if (chosen.length > 0) add(chosen);
          }}
        />
        <Upload className="size-5 shrink-0" aria-hidden />
        <span className="leading-[1.65]">
          <span className="font-semibold">
            {isFull
              ? L((m) => m.register.upload.full, { max: MAX_FILES })
              : files.length > 0
                ? L((m) => m.register.upload.addAnother)
                : L((m) => m.register.upload.chooseFiles)}
          </span>
          {!isFull && (
            <span className="block text-sm text-stone-500 sm:ml-2 sm:inline">
              {L((m) => m.register.upload.accepted, { mb: MAX_MB })}
            </span>
          )}
        </span>
      </label>
      <FieldError id={control.errorId} message={control.error} />
    </div>
  );
}
