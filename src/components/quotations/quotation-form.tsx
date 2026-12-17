"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Lock,
  MapPin,
  Send,
  Wallet,
} from "lucide-react";
import {
  Busy,
  FormAlert,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/forms/controls";
import { DocumentPicker, PhotoPicker } from "@/components/jobs/file-pickers";
import { DURATION_LABELS, formatBudget } from "@/components/jobs/labels";
import { JobsFrame, Notice, RoleGate } from "@/components/jobs/role-gate";
import {
  fieldErrorsFromApi,
  formatDate,
  workFieldName,
} from "@/components/profile/labels";
import {
  CardSkeleton,
  LoadFailed,
  SectionCard,
} from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES, jobHref } from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";
import { getJob } from "@/services/jobs";
import {
  QUOTATION_LIMITS as LIMITS,
  addQuotationFiles,
  getMyQuotation,
  removeQuotationFile,
  sendQuotation,
  updateQuotation,
} from "@/services/quotations";
import type { Job, JobAttachment } from "@/types/job";
import type {
  DurationUnit,
  Quotation,
  QuotationDetails,
} from "@/types/quotation";
import { DURATION_UNIT_LABELS, QuotationFiles } from "./parts";

type Values = {
  price: string;
  durationValue: string;
  durationUnit: DurationUnit | "";
  proposedStartDate: string;
  proposal: string;
  includedServices: string;
  excludedServices: string;
  additionalRequirements: string;
  photos: File[];
  documents: File[];
};
type Errors = Partial<Record<keyof Values | "files", string>>;

/** A day in Sri Lanka, "YYYY-MM-DD", `days` from today. */
const dayFromToday = (days = 0) =>
  new Date(Date.now() + days * 24 * 60 * 60 * 1000).toLocaleDateString(
    "en-CA",
    { timeZone: "Asia/Colombo" },
  );

const emptyValues = (): Values => ({
  price: "",
  durationValue: "",
  durationUnit: "",
  proposedStartDate: "",
  proposal: "",
  includedServices: "",
  excludedServices: "",
  additionalRequirements: "",
  photos: [],
  documents: [],
});

const toValues = (q: Quotation): Values => ({
  ...emptyValues(),
  price: String(q.price),
  durationValue: String(q.durationValue),
  durationUnit: q.durationUnit,
  proposedStartDate: q.proposedStartDate,
  proposal: q.proposal,
  includedServices: q.includedServices ?? "",
  excludedServices: q.excludedServices ?? "",
  additionalRequirements: q.additionalRequirements ?? "",
});

const wholeNumber = (text: string) => {
  const digits = text.replace(/[,\s]/g, "");
  return /^\d+$/.test(digits) ? Number(digits) : NaN;
};

function validate(v: Values, originalDate?: string): Errors {
  const errors: Errors = {};
  const price = wholeNumber(v.price);
  if (!v.price.trim()) errors.price = "Enter your price.";
  else if (Number.isNaN(price))
    errors.price = "Enter whole rupees, like 15000.";
  else if (price < LIMITS.minPrice)
    errors.price = `Enter at least LKR ${LIMITS.minPrice}.`;
  else if (price > LIMITS.maxPrice) errors.price = "That price is too large.";

  const duration = wholeNumber(v.durationValue);
  if (!v.durationValue.trim()) errors.durationValue = "Enter how long.";
  else if (
    Number.isNaN(duration) ||
    duration < 1 ||
    duration > LIMITS.durationMax
  )
    errors.durationValue = `Enter a number from 1 to ${LIMITS.durationMax}.`;
  if (!v.durationUnit) errors.durationUnit = "Choose hours, days or weeks.";

  if (!v.proposedStartDate) errors.proposedStartDate = "Choose a date.";
  else if (v.proposedStartDate !== originalDate) {
    if (v.proposedStartDate < dayFromToday())
      errors.proposedStartDate = "Choose today or a later date.";
    else if (v.proposedStartDate > dayFromToday(365))
      errors.proposedStartDate = "Choose a date within a year.";
  }

  const proposal = v.proposal.trim().length;
  if (!proposal) errors.proposal = "Say how you'll do the work.";
  else if (proposal < LIMITS.proposalMin)
    errors.proposal = `Write at least ${LIMITS.proposalMin} characters.`;
  return errors;
}

function toDetails(v: Values): QuotationDetails {
  const text = (s: string) => s.trim() || undefined;
  return {
    price: wholeNumber(v.price),
    durationValue: wholeNumber(v.durationValue),
    durationUnit: v.durationUnit as DurationUnit,
    proposedStartDate: v.proposedStartDate,
    proposal: v.proposal.trim(),
    includedServices: text(v.includedServices),
    excludedServices: text(v.excludedServices),
    additionalRequirements: text(v.additionalRequirements),
  };
}

/** /jobs/[id]/quote: a worker sends a quotation for a job, or changes theirs. */
export function QuotePage() {
  const { id } = useParams<{ id: string }>();
  return (
    <RoleGate
      roles={["provider"]}
      loggedOut={{
        title: "Log in to send a quotation",
        text: "Quotations are sent by FixIT professionals.",
      }}
      wrongRole={
        <Notice
          title="Quotations are sent by professionals"
          actions={
            <ButtonLink href={jobHref(id)} size="lg" fullWidthOnMobile>
              Back to the job
            </ButtonLink>
          }
        >
          Log in with a professional account to send a quotation.
        </Notice>
      }
    >
      {() => <QuoteLoader id={id} />}
    </RoleGate>
  );
}

function QuoteLoader({ id }: { id: string }) {
  const { result, reload } = useApi(() =>
    Promise.all([getJob(id), getMyQuotation(id)]),
  );
  if (result.state === "loading") {
    return (
      <JobsFrame wide>
        <CardSkeleton className="h-[32rem]" />
      </JobsFrame>
    );
  }
  if (result.state === "failed") {
    const gone =
      result.error instanceof ApiError &&
      [403, 404].includes(result.error.status);
    return (
      <JobsFrame>
        {gone ? (
          <Notice
            title="This job isn't taking quotations"
            actions={
              <ButtonLink href={ROUTES.findJobs} size="lg" fullWidthOnMobile>
                Find other jobs
              </ButtonLink>
            }
          >
            It may have been cancelled, or the customer has chosen someone.
          </Notice>
        ) : (
          <LoadFailed onRetry={reload} />
        )}
      </JobsFrame>
    );
  }
  const [job, mine] = result.data;
  const back = (
    <ButtonLink href={jobHref(job.id)} size="lg" fullWidthOnMobile>
      Back to the job
    </ButtonLink>
  );
  if (mine.quotation && !mine.quotation.editable) {
    return (
      <JobsFrame>
        <Notice title="Your quotation can't be changed now" actions={back}>
          {mine.quotation.status === "pending"
            ? "The customer has selected a professional, so quotations are on hold."
            : "It's no longer waiting for the customer."}
        </Notice>
      </JobsFrame>
    );
  }
  if (!mine.quotation && !mine.canQuote) {
    return (
      <JobsFrame>
        <Notice title="You can't quote for this job" actions={back}>
          {mine.reason}
        </Notice>
      </JobsFrame>
    );
  }
  return (
    <QuotationForm
      key={
        mine.quotation
          ? `${mine.quotation.id}-${mine.quotation.revisedAt}`
          : "new"
      }
      job={job}
      quotation={mine.quotation ?? undefined}
    />
  );
}

function QuotationForm({
  job,
  quotation,
}: {
  job: Job;
  quotation?: Quotation;
}) {
  const router = useRouter();
  const editing = !!quotation;
  const [values, setValues] = useState<Values>(() =>
    quotation ? toValues(quotation) : emptyValues(),
  );
  const [existing, setExisting] = useState<JobAttachment[]>(
    quotation?.attachments ?? [],
  );
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [removing, setRemoving] = useState<number | null>(null);
  const [failure, setFailure] = useState<string | null>(null);

  const update = (patch: Partial<Values>) => {
    setValues((v) => ({ ...v, ...patch }));
    setErrors((e) => {
      const rest = { ...e };
      Object.keys(patch).forEach((k) => delete rest[k as keyof Values]);
      return rest;
    });
  };
  const chosen = values.photos.length + values.documents.length;
  const limitMessage = `A quotation can have at most ${LIMITS.files} files.`;

  async function removeExisting(attachment: JobAttachment) {
    if (!quotation) return;
    setRemoving(attachment.id);
    setFailure(null);
    try {
      setExisting(
        (await removeQuotationFile(quotation.id, attachment.id)).attachments,
      );
    } catch (error) {
      setFailure(
        errorMessage(error, "We couldn't remove that file. Please try again."),
      );
    } finally {
      setRemoving(null);
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const found = validate(values, quotation?.proposedStartDate);
    setErrors(found);
    setFailure(null);
    if (Object.keys(found).length) {
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus(),
      );
      return;
    }
    setSaving(true);
    const files = [...values.photos, ...values.documents];
    try {
      if (quotation) {
        await updateQuotation(quotation.id, toDetails(values));
        if (files.length) await addQuotationFiles(quotation.id, files);
      } else {
        await sendQuotation(job.id, toDetails(values), files);
        // Next keeps this page alive in the background: start afresh, so coming back
        // never shows (and sends again) the quotation just sent.
        setValues(emptyValues());
      }
      setSaving(false);
      router.push(jobHref(job.id));
    } catch (error) {
      setSaving(false);
      if (error instanceof ApiError && Object.keys(error.fieldErrors).length) {
        setErrors(fieldErrorsFromApi(error.fieldErrors) as Errors);
      }
      setFailure(
        errorMessage(
          error,
          editing
            ? "We couldn't save your changes. Please try again."
            : "We couldn't send your quotation. Please try again.",
        ),
      );
    }
  }

  return (
    <JobsFrame wide>
      <Link
        href={jobHref(job.id)}
        className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-stone-700 hover:text-stone-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to the job
      </Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-balance text-stone-900 sm:text-4xl">
        {editing ? "Change your quotation" : "Send a quotation"}
      </h1>
      <p className="mt-2 text-lg text-stone-600">
        {editing
          ? "The customer sees that you updated it."
          : "Your price and plan go to the customer only."}
      </p>

      <form
        noValidate
        onSubmit={submit}
        className="mt-8 grid gap-6 lg:grid-cols-[1fr_22rem]"
      >
        <div className="min-w-0 space-y-6">
          <SectionCard title="Price and time">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput
                label="Your price (LKR)"
                hint="The full price for the job, in whole rupees."
                inputMode="numeric"
                placeholder="LKR"
                maxLength={12}
                value={values.price}
                onChange={(price) => update({ price })}
                error={errors.price}
                className="sm:col-span-2"
              />
              <TextInput
                label="Time to finish"
                inputMode="numeric"
                maxLength={3}
                value={values.durationValue}
                onChange={(durationValue) => update({ durationValue })}
                error={errors.durationValue}
              />
              <SelectInput
                label="In"
                value={values.durationUnit}
                onChange={(unit) =>
                  update({ durationUnit: unit as DurationUnit | "" })
                }
                options={(["hours", "days", "weeks"] as const).map((u) => ({
                  value: u,
                  label: DURATION_UNIT_LABELS[u],
                }))}
                error={errors.durationUnit}
              />
              <TextInput
                type="date"
                label="When you can start"
                min={dayFromToday()}
                max={dayFromToday(365)}
                value={values.proposedStartDate}
                onChange={(proposedStartDate) => update({ proposedStartDate })}
                error={errors.proposedStartDate}
                className="sm:col-span-2"
              />
            </div>
          </SectionCard>

          <SectionCard title="How you'll do it">
            <div className="space-y-5">
              <TextArea
                label="Your plan"
                hint="What you'll do, the materials you'll use and anything the customer should know."
                rows={6}
                maxLength={LIMITS.proposalMax}
                value={values.proposal}
                onChange={(proposal) => update({ proposal })}
                error={errors.proposal}
              />
              <TextArea
                label="Included in the price"
                optional
                rows={2}
                maxLength={LIMITS.textMax}
                value={values.includedServices}
                onChange={(includedServices) => update({ includedServices })}
                error={errors.includedServices}
              />
              <TextArea
                label="Not included"
                optional
                rows={2}
                maxLength={LIMITS.textMax}
                value={values.excludedServices}
                onChange={(excludedServices) => update({ excludedServices })}
                error={errors.excludedServices}
              />
              <TextArea
                label="What you need from the customer"
                optional
                hint="For example, the water turned off at the main, or parking for a van."
                rows={2}
                maxLength={LIMITS.textMax}
                value={values.additionalRequirements}
                onChange={(additionalRequirements) =>
                  update({ additionalRequirements })
                }
                error={errors.additionalRequirements}
              />
            </div>
          </SectionCard>

          <SectionCard title="Files">
            <p className="-mt-2 mb-4 text-[15px] text-stone-600">
              Optional: up to {LIMITS.files} photos of similar work or PDFs such
              as a cost breakdown, {LIMITS.fileMb} MB each.
            </p>
            {existing.length > 0 && (
              <div className="mb-5">
                <QuotationFiles
                  attachments={existing}
                  onRemove={removeExisting}
                  removing={removing}
                />
              </div>
            )}
            <div className="space-y-4">
              <PhotoPicker
                files={values.photos}
                onChange={(photos) => update({ photos })}
                max={LIMITS.files}
                maxMb={LIMITS.fileMb}
                existing={existing.length + values.documents.length}
                limitMessage={limitMessage}
              />
              <DocumentPicker
                files={values.documents}
                onChange={(documents) => update({ documents })}
                max={LIMITS.files}
                maxMb={LIMITS.fileMb}
                existing={existing.length + values.photos.length}
                limitMessage={limitMessage}
                error={errors.files}
              />
            </div>
          </SectionCard>

          {failure && <FormAlert>{failure}</FormAlert>}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <ButtonLink
              href={jobHref(job.id)}
              variant="outline"
              size="lg"
              fullWidthOnMobile
            >
              Cancel
            </ButtonLink>
            <Button type="submit" size="lg" fullWidthOnMobile disabled={saving}>
              {saving ? (
                <Busy>{editing ? "Saving…" : "Sending…"}</Busy>
              ) : (
                <>
                  {editing
                    ? chosen
                      ? `Save and add ${chosen} file${chosen === 1 ? "" : "s"}`
                      : "Save changes"
                    : "Send quotation"}
                  <Send aria-hidden />
                </>
              )}
            </Button>
          </div>
        </div>

        <aside className="space-y-6">
          <SectionCard title="The job">
            <p className="text-sm font-semibold text-brand-700">
              {workFieldName(job.category)}
            </p>
            <p className="mt-1 text-lg font-bold text-stone-900">{job.title}</p>
            <ul className="mt-3 space-y-2 text-[15px] text-stone-600">
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" aria-hidden />
                {job.city}, {job.district}
              </li>
              <li className="flex items-center gap-2">
                <CalendarDays className="size-4 shrink-0" aria-hidden />
                From {formatDate(job.preferredStartDate)} ·{" "}
                {DURATION_LABELS[job.expectedDuration]}
              </li>
              <li className="flex items-center gap-2">
                <Wallet className="size-4 shrink-0" aria-hidden />
                Budget: {formatBudget(job.budget)}
              </li>
            </ul>
          </SectionCard>
          <p className="flex gap-3 rounded-2xl bg-brand-50 p-4 text-[15px] text-brand-900">
            <Lock className="mt-0.5 size-5 shrink-0" aria-hidden />
            <span>
              Only the customer sees your quotation. Other professionals never
              see your price or plan. You can change or withdraw it until the
              customer chooses.
            </span>
          </p>
        </aside>
      </form>
    </JobsFrame>
  );
}
