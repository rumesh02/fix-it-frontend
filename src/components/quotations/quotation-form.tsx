"use client";

import Link from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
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
import { formatBudget } from "@/components/jobs/labels";
import { JobsFrame, Notice, RoleGate } from "@/components/jobs/role-gate";
import { fieldErrorsFromApi, workFieldName } from "@/components/profile/labels";
import {
  CardSkeleton,
  LoadFailed,
  SectionCard,
} from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES, jobHref } from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { fmt, type Formatters } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import { districtName } from "@/i18n/places";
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
import { QuotationFiles } from "./parts";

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

function validate(
  v: Values,
  { m, f }: { m: Messages; f: Formatters },
  originalDate?: string,
): Errors {
  const e = m.quoteForm.errors;
  const errors: Errors = {};
  const price = wholeNumber(v.price);
  if (!v.price.trim()) errors.price = e.price;
  else if (Number.isNaN(price)) errors.price = e.wholeRupees;
  else if (price < LIMITS.minPrice)
    errors.price = fmt(e.atLeast, { amount: f.lkr(LIMITS.minPrice) });
  else if (price > LIMITS.maxPrice) errors.price = e.tooLarge;

  const duration = wholeNumber(v.durationValue);
  if (!v.durationValue.trim()) errors.durationValue = e.duration;
  else if (
    Number.isNaN(duration) ||
    duration < 1 ||
    duration > LIMITS.durationMax
  )
    errors.durationValue = fmt(e.durationRange, { max: LIMITS.durationMax });
  if (!v.durationUnit) errors.durationUnit = e.unit;

  if (!v.proposedStartDate) errors.proposedStartDate = e.date;
  else if (v.proposedStartDate !== originalDate) {
    if (v.proposedStartDate < dayFromToday()) errors.proposedStartDate = e.datePast;
    else if (v.proposedStartDate > dayFromToday(365)) errors.proposedStartDate = e.dateYear;
  }

  const proposal = v.proposal.trim().length;
  if (!proposal) errors.proposal = e.proposal;
  else if (proposal < LIMITS.proposalMin)
    errors.proposal = fmt(e.proposalMin, { min: LIMITS.proposalMin });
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
  const { m, L } = useI18n();
  const x = m.quoteForm;
  return (
    <RoleGate
      roles={["provider"]}
      loggedOut={{ title: x.loggedOutTitle, text: x.loggedOutText }}
      wrongRole={
        <Notice
          title={x.professionalsOnly}
          actions={
            <ButtonLink href={jobHref(id)} size="lg" fullWidthOnMobile>
              {L((m) => m.quoteForm.backToJob)}
            </ButtonLink>
          }
        >
          {x.professionalsOnlyText}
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
  const { m, L } = useI18n();
  const x = m.quoteForm;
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
            title={x.notTaking}
            actions={
              <ButtonLink href={ROUTES.findJobs} size="lg" fullWidthOnMobile>
                {L((m) => m.jobs.detail.findOther)}
              </ButtonLink>
            }
          >
            {x.notTakingText}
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
      {L((m) => m.quoteForm.backToJob)}
    </ButtonLink>
  );
  if (mine.quotation && !mine.quotation.editable) {
    return (
      <JobsFrame>
        <Notice title={x.cantChange} actions={back}>
          {mine.quotation.status === "pending" ? x.onHold : x.notWaiting}
        </Notice>
      </JobsFrame>
    );
  }
  if (!mine.quotation && !mine.canQuote) {
    return (
      <JobsFrame>
        <Notice title={x.cantQuote} actions={back}>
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
  const { m, L, Lp, t, f } = useI18n();
  const x = m.quoteForm;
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
  const limitMessage = t((m) => m.quoteForm.filesLimit, { max: LIMITS.files });

  async function removeExisting(attachment: JobAttachment) {
    if (!quotation) return;
    setRemoving(attachment.id);
    setFailure(null);
    try {
      setExisting(
        (await removeQuotationFile(quotation.id, attachment.id)).attachments,
      );
    } catch (error) {
      setFailure(errorMessage(error, x.removeFailed));
    } finally {
      setRemoving(null);
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const found = validate(values, { m, f }, quotation?.proposedStartDate);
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
          editing ? x.saveFailed : x.sendFailed,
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
        {L((m) => m.quoteForm.backToJob, undefined, "start")}
      </Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-balance text-stone-900 sm:text-4xl">
        {editing ? x.changeTitle : x.sendTitle}
      </h1>
      <p className="mt-2 text-lg text-stone-600">
        {editing ? x.changeIntro : x.sendIntro}
      </p>

      <form
        noValidate
        onSubmit={submit}
        className="mt-8 grid gap-6 lg:grid-cols-[1fr_22rem]"
      >
        <div className="min-w-0 space-y-6">
          <SectionCard title={x.priceAndTime}>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput
                label={L((m) => m.quoteForm.price, undefined, "start")}
                hint={x.priceHint}
                inputMode="numeric"
                placeholder={m.common.lkr}
                maxLength={12}
                value={values.price}
                onChange={(price) => update({ price })}
                error={errors.price}
                className="sm:col-span-2"
              />
              <TextInput
                label={L((m) => m.quoteForm.time, undefined, "start")}
                inputMode="numeric"
                maxLength={3}
                value={values.durationValue}
                onChange={(durationValue) => update({ durationValue })}
                error={errors.durationValue}
              />
              <SelectInput
                label={L((m) => m.quoteForm.in, undefined, "start")}
                value={values.durationUnit}
                onChange={(unit) =>
                  update({ durationUnit: unit as DurationUnit | "" })
                }
                options={(["hours", "days", "weeks"] as const).map((u) => ({
                  value: u,
                  label: m.quotes.unitNames[u],
                }))}
                error={errors.durationUnit}
              />
              <TextInput
                type="date"
                label={L((m) => m.quoteForm.start, undefined, "start")}
                min={dayFromToday()}
                max={dayFromToday(365)}
                value={values.proposedStartDate}
                onChange={(proposedStartDate) => update({ proposedStartDate })}
                error={errors.proposedStartDate}
                className="sm:col-span-2"
              />
            </div>
          </SectionCard>

          <SectionCard title={x.how}>
            <div className="space-y-5">
              <TextArea
                label={L((m) => m.quoteForm.plan, undefined, "start")}
                hint={x.planHint}
                rows={6}
                maxLength={LIMITS.proposalMax}
                value={values.proposal}
                onChange={(proposal) => update({ proposal })}
                error={errors.proposal}
              />
              <TextArea
                label={L((m) => m.quoteForm.included, undefined, "start")}
                optional
                rows={2}
                maxLength={LIMITS.textMax}
                value={values.includedServices}
                onChange={(includedServices) => update({ includedServices })}
                error={errors.includedServices}
              />
              <TextArea
                label={L((m) => m.quoteForm.notIncluded, undefined, "start")}
                optional
                rows={2}
                maxLength={LIMITS.textMax}
                value={values.excludedServices}
                onChange={(excludedServices) => update({ excludedServices })}
                error={errors.excludedServices}
              />
              <TextArea
                label={L((m) => m.quoteForm.needs, undefined, "start")}
                optional
                hint={x.needsHint}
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

          <SectionCard title={x.files}>
            <p className="-mt-2 mb-4 text-[15px] text-stone-600">
              {t((m) => m.quoteForm.filesHint, { max: LIMITS.files, mb: LIMITS.fileMb })}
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
              {L((m) => m.common.cancel)}
            </ButtonLink>
            <Button type="submit" size="lg" fullWidthOnMobile disabled={saving}>
              {saving ? (
                <Busy>{L((m) => (editing ? m.common.saving : m.quoteForm.sending))}</Busy>
              ) : (
                <>
                  {editing
                    ? chosen
                      ? Lp((m) => m.quoteForm.saveAndAdd, chosen)
                      : L((m) => m.common.saveChanges)
                    : L((m) => m.quoteForm.send)}
                  <Send aria-hidden />
                </>
              )}
            </Button>
          </div>
        </div>

        <aside className="min-w-0 space-y-6">
          <SectionCard title={x.theJob}>
            <p className="text-sm font-semibold text-brand-700">
              {workFieldName(m, job.category)}
            </p>
            <p className="mt-1 text-lg font-bold text-stone-900">{job.title}</p>
            <ul className="mt-3 space-y-2 text-[15px] text-stone-600">
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" aria-hidden />
                {t((m) => m.jobs.card.place, (m) => ({
                  city: job.city,
                  district: districtName(m, job.district),
                }))}
              </li>
              <li className="flex items-center gap-2">
                <CalendarDays className="size-4 shrink-0" aria-hidden />
                {t((m) => m.quoteForm.fromDuration, {
                  date: f.date(job.preferredStartDate),
                  duration: m.labels.duration[job.expectedDuration],
                })}
              </li>
              <li className="flex items-center gap-2">
                <Wallet className="size-4 shrink-0" aria-hidden />
                {t((m) => m.quoteForm.budget, {
                  budget: formatBudget(job.budget, { m, f, t }),
                })}
              </li>
            </ul>
          </SectionCard>
          <p className="flex gap-3 rounded-2xl bg-brand-50 p-4 text-[15px] text-brand-900">
            <Lock className="mt-0.5 size-5 shrink-0" aria-hidden />
            <span className="min-w-0 flex-1">{x.private}</span>
          </p>
        </aside>
      </form>
    </JobsFrame>
  );
}
