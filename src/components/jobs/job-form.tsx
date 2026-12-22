"use client";

import { useRouter } from "@/i18n/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Lock } from "lucide-react";
import { AuthAside, AuthShell } from "@/components/auth/auth-shell";
import {
  Busy,
  CheckboxRow,
  ChipToggle,
  Choices,
  FormAlert,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/forms/controls";
import { fieldErrorsFromApi } from "@/components/profile/labels";
import { Button, ButtonLink } from "@/components/ui/button";
import { SRI_LANKA_PROVINCES, districtsIn } from "@/constants/districts";
import { ROUTES, jobHref } from "@/constants/routes";
import { SERVICE_CATEGORIES } from "@/constants/services";
import { errorMessage } from "@/hooks/use-api";
import { usePlatformOptions, useWorkFields } from "@/hooks/use-options";
import { useI18n } from "@/i18n/client";
import { fmt, type Formatters } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import { districtName, provinceName } from "@/i18n/places";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/cn";
import { COORDINATION_LIMITS } from "@/services/coordination";
import { JOB_LIMITS, postJob, updateJob } from "@/services/jobs";
import type {
  BudgetType,
  Job,
  JobDetails,
  JobDuration,
  ScheduleType,
} from "@/types/job";
import { DocumentPicker, PhotoPicker } from "./file-pickers";
import { VoiceNoteInput } from "./voice-note";

const TITLE_MIN = 10;
const TITLE_MAX = 120;
const DESCRIPTION_MIN = 30;
const DESCRIPTION_MAX = 3000;
const MIN_BUDGET = 100;
const MAX_BUDGET = 100_000_000;

export type JobFormValues = {
  title: string;
  category: string;
  subcategory: string;
  description: string;
  province: string;
  district: string;
  city: string;
  areaDescription: string;
  preferredStartDate: string;
  preferredStartTime: string;
  scheduleType: ScheduleType | "";
  expectedDuration: JobDuration | "";
  workersNeeded: string;
  requiredSkills: string;
  toolsEquipment: string;
  extraInstructions: string;
  budgetType: BudgetType;
  budgetAmount: string;
  budgetMin: string;
  budgetMax: string;
  photos: File[];
  documents: File[];
  voiceNote: File | null;
  requestCoordination: boolean;
  coordinationNote: string;
};

type Errors = Record<string, string>;

/** The form's screens; their texts are in m.jobs.form.steps, in this order. */
const STEP_COUNT = 4;

const DURATIONS: JobDuration[] = [
  "few_hours",
  "one_day",
  "few_days",
  "one_week",
  "few_weeks",
  "over_month",
  "not_sure",
];

/** Which step each API field belongs to, so a server error opens the right step. */
const FIELD_STEP: Record<string, number> = {
  title: 0,
  category: 0,
  subcategory: 0,
  description: 0,
  province: 1,
  district: 1,
  city: 1,
  areaDescription: 1,
  preferredStartDate: 2,
  preferredStartTime: 2,
  scheduleType: 2,
  expectedDuration: 2,
  workersNeeded: 2,
  requiredSkills: 2,
  toolsEquipment: 2,
  extraInstructions: 2,
};

/** Today in Sri Lanka, "YYYY-MM-DD". */
const today = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Colombo" });

export function emptyJobValues(province = "", district = ""): JobFormValues {
  return {
    title: "",
    category: "",
    subcategory: "",
    description: "",
    province,
    district,
    city: "",
    areaDescription: "",
    preferredStartDate: "",
    preferredStartTime: "",
    scheduleType: "flexible",
    expectedDuration: "",
    workersNeeded: "1",
    requiredSkills: "",
    toolsEquipment: "",
    extraInstructions: "",
    budgetType: "not_specified",
    budgetAmount: "",
    budgetMin: "",
    budgetMax: "",
    photos: [],
    documents: [],
    voiceNote: null,
    requestCoordination: false,
    coordinationNote: "",
  };
}

export function jobToValues(job: Job): JobFormValues {
  const b = job.budget;
  return {
    ...emptyJobValues(job.province, job.district),
    title: job.title,
    category: job.category,
    subcategory: job.subcategory ?? "",
    description: job.description,
    city: job.city,
    areaDescription: job.areaDescription ?? "",
    preferredStartDate: job.preferredStartDate,
    preferredStartTime: job.preferredStartTime?.slice(0, 5) ?? "",
    scheduleType: job.scheduleType,
    expectedDuration: job.expectedDuration,
    workersNeeded: String(job.workersNeeded),
    requiredSkills: job.requiredSkills ?? "",
    toolsEquipment: job.toolsEquipment ?? "",
    extraInstructions: job.extraInstructions ?? "",
    budgetType: b.type,
    budgetAmount: b.amount ? String(b.amount) : "",
    budgetMin: b.min ? String(b.min) : "",
    budgetMax: b.max ? String(b.max) : "",
  };
}

const rupees = (text: string) => {
  const digits = text.replace(/[,\s]/g, "");
  return /^\d+$/.test(digits) ? Number(digits) : NaN;
};

type Texts = { m: Messages; f: Formatters };

function checkAmount(
  errors: Errors,
  field: string,
  text: string,
  required: boolean,
  { m, f }: Texts,
) {
  const e = m.jobs.form.errors;
  if (!text.trim()) {
    if (required) errors[field] = e.amount;
    return;
  }
  const amount = rupees(text);
  if (Number.isNaN(amount)) errors[field] = e.wholeRupees;
  else if (amount < MIN_BUDGET)
    errors[field] = fmt(e.atLeast, { amount: f.lkr(MIN_BUDGET) });
  else if (amount > MAX_BUDGET) errors[field] = e.tooLarge;
}

function validate(
  step: number,
  v: JobFormValues,
  texts: Texts,
  originalDate?: string,
): Errors {
  const e = texts.m.jobs.form.errors;
  const errors: Errors = {};
  if (step === 0) {
    if (!v.category) errors.category = e.category;
    const title = v.title.trim().length;
    if (title < TITLE_MIN) errors.title = fmt(e.min, { min: TITLE_MIN });
    if (title > TITLE_MAX) errors.title = fmt(e.max, { max: TITLE_MAX });
    const description = v.description.trim().length;
    if (description < DESCRIPTION_MIN)
      errors.description = fmt(e.min, { min: DESCRIPTION_MIN });
    if (description > DESCRIPTION_MAX)
      errors.description = fmt(e.max, { max: DESCRIPTION_MAX });
  }
  if (step === 1) {
    if (!v.province) errors.province = e.province;
    if (!v.district) errors.district = e.district;
    if (!v.city.trim()) errors.city = e.city;
  }
  if (step === 2) {
    if (!v.preferredStartDate) errors.preferredStartDate = e.date;
    else if (
      v.preferredStartDate < today() &&
      v.preferredStartDate !== originalDate
    )
      errors.preferredStartDate = e.datePast;
    if (!v.scheduleType) errors.scheduleType = e.chooseOne;
    if (!v.expectedDuration) errors.expectedDuration = e.duration;
    const workers = Number(v.workersNeeded);
    if (!Number.isInteger(workers) || workers < 1 || workers > 20)
      errors.workersNeeded = e.workers;
  }
  if (step === 3) {
    if (v.budgetType === "fixed")
      checkAmount(errors, "budgetAmount", v.budgetAmount, true, texts);
    if (v.budgetType === "negotiable")
      checkAmount(errors, "budgetAmount", v.budgetAmount, false, texts);
    if (v.budgetType === "range") {
      checkAmount(errors, "budgetMin", v.budgetMin, true, texts);
      checkAmount(errors, "budgetMax", v.budgetMax, true, texts);
      if (
        !errors.budgetMin &&
        !errors.budgetMax &&
        rupees(v.budgetMax) <= rupees(v.budgetMin)
      )
        errors.budgetMax = e.maxBelowMin;
    }
  }
  return errors;
}

/** Whether the customer can ask for a FixIT coordinator: the budget or the workers needed make it a large job. */
function isLarge(v: JobFormValues, minBudget: number) {
  const budget =
    v.budgetType === "range"
      ? v.budgetMax
      : v.budgetType === "not_specified"
        ? ""
        : v.budgetAmount;
  return Number(v.workersNeeded) > 1 || rupees(budget) > minBudget;
}

function toDetails(v: JobFormValues): JobDetails {
  const text = (s: string) => s.trim() || undefined;
  return {
    title: v.title.trim(),
    category: v.category,
    subcategory: text(v.subcategory),
    description: v.description.trim(),
    province: v.province,
    district: v.district,
    city: v.city.trim(),
    areaDescription: text(v.areaDescription),
    preferredStartDate: v.preferredStartDate,
    preferredStartTime: v.preferredStartTime || undefined,
    scheduleType: v.scheduleType as ScheduleType,
    expectedDuration: v.expectedDuration as JobDuration,
    workersNeeded: Number(v.workersNeeded),
    requiredSkills: text(v.requiredSkills),
    toolsEquipment: text(v.toolsEquipment),
    extraInstructions: text(v.extraInstructions),
    budgetType: v.budgetType,
    budgetAmount:
      ["fixed", "negotiable"].includes(v.budgetType) && v.budgetAmount.trim()
        ? rupees(v.budgetAmount)
        : undefined,
    budgetMin: v.budgetType === "range" ? rupees(v.budgetMin) : undefined,
    budgetMax: v.budgetType === "range" ? rupees(v.budgetMax) : undefined,
  };
}

/**
 * Posting a job (`job` not given) or changing one (`job` given). Changing covers the details only;
 * photos and files are managed on the job's page.
 */
export function JobForm({
  initial,
  job,
}: {
  initial: JobFormValues;
  job?: Job;
}) {
  const router = useRouter();
  const { m, L, f } = useI18n();
  const x = m.jobs.form;
  const editing = !!job;
  const options = usePlatformOptions();
  const [values, setValues] = useState(initial);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const update = (patch: Partial<JobFormValues>) => {
    setValues((v) => ({ ...v, ...patch }));
    // A field's message goes once it is changed; the rest wait for Continue.
    setErrors((e) => {
      const keys = Object.keys(patch).filter((k) => k in e);
      if (!keys.length) return e;
      const rest = { ...e };
      keys.forEach((k) => delete rest[k]);
      return rest;
    });
  };
  const isLast = step === STEP_COUNT - 1;
  const canCoordinate =
    !editing && !!options && isLarge(values, options.coordinationMinBudget);
  const screen = x.steps[step];

  function goTo(next: number) {
    setStep(next);
    setErrors({});
    requestAnimationFrame(() => {
      headingRef.current?.focus();
      headingRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const found = validate(step, values, { m, f }, job?.preferredStartDate);
    setErrors(found);
    setFailure(null);
    if (Object.keys(found).length) return;
    if (!isLast) return goTo(step + 1);

    setSaving(true);
    const coordination =
      canCoordinate && values.requestCoordination
        ? {
            requestCoordination: true,
            coordinationNote: values.coordinationNote.trim() || undefined,
          }
        : {};
    try {
      const saved = editing
        ? await updateJob(job.id, toDetails(values))
        : await postJob({ ...toDetails(values), ...coordination }, {
            photos: values.photos,
            documents: values.documents,
            voiceNote: values.voiceNote,
          });
      // Next keeps this page alive in the background, so start it afresh: coming back to
      // "Post a job" must not show (and post again) the job just sent.
      setSaving(false);
      if (!editing) {
        setValues(initial);
        setStep(0);
      }
      router.push(jobHref(saved.id));
    } catch (error) {
      setSaving(false);
      if (error instanceof ApiError && Object.keys(error.fieldErrors).length) {
        const fields = Object.keys(error.fieldErrors);
        setStep(
          Math.min(...fields.map((name) => FIELD_STEP[name] ?? STEP_COUNT - 1)),
        );
        setErrors(fieldErrorsFromApi(error.fieldErrors));
      }
      setFailure(
        errorMessage(
          error,
          editing ? x.saveFailed : x.postFailed,
        ),
      );
    }
  }

  return (
    <AuthShell
      aside={
        <AuthAside
          image="/images/service-plumbing.jpeg"
          fitId="jobForm.aside"
          eyebrow={editing ? x.asideEdit : x.asidePost}
          title={x.asideTitle}
          points={x.asidePoints}
        />
      }
    >
      <form noValidate onSubmit={submit}>
        <div className="mb-8">
          <p className="flex items-center justify-between gap-4 text-sm">
            <span className="font-semibold text-brand-700">
              {L((m) => m.jobs.form.step, { number: step + 1, total: STEP_COUNT }, "start")}
            </span>
            <span className="text-stone-500">
              {L((m) => m.jobs.form.steps[step].label, undefined, "end")}
            </span>
          </p>
          <div aria-hidden className="mt-3 flex gap-2">
            {x.steps.map((s, index) => (
              <span
                key={index}
                className={cn(
                  "h-2 flex-1 rounded-full transition-colors duration-500",
                  index <= step ? "bg-brand-600" : "bg-stone-200",
                )}
              />
            ))}
          </div>
        </div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="scroll-mt-28 text-3xl font-bold tracking-tight text-balance text-stone-900 outline-none sm:text-4xl"
        >
          {screen.title}
        </h1>
        <p className="mt-2 text-lg text-stone-600">{screen.description}</p>

        <div className="mt-8 space-y-7">
          {step === 0 && (
            <JobStep
              values={values}
              errors={errors}
              update={update}
              current={job?.category}
            />
          )}
          {step === 1 && (
            <WhereStep values={values} errors={errors} update={update} />
          )}
          {step === 2 && (
            <WhenStep values={values} errors={errors} update={update} />
          )}
          {step === 3 && (
            <BudgetStep
              values={values}
              errors={errors}
              update={update}
              editing={editing}
              canCoordinate={canCoordinate}
            />
          )}
        </div>

        {failure && (
          <div className="mt-6">
            <FormAlert>{failure}</FormAlert>
          </div>
        )}

        <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          {step === 0 ? (
            <ButtonLink
              href={editing ? jobHref(job.id) : ROUTES.myJobs}
              variant="outline"
              size="lg"
              fullWidthOnMobile
            >
              <ArrowLeft aria-hidden />
              {L((m) => m.common.cancel)}
            </ButtonLink>
          ) : (
            <Button
              variant="outline"
              size="lg"
              fullWidthOnMobile
              disabled={saving}
              onClick={() => goTo(step - 1)}
            >
              <ArrowLeft aria-hidden />
              {L((m) => m.common.back)}
            </Button>
          )}
          <Button type="submit" size="lg" fullWidthOnMobile disabled={saving}>
            {saving ? (
              <Busy>
                {L((m) => (editing ? m.common.saving : m.jobs.form.posting))}
              </Busy>
            ) : isLast ? (
              <>
                {L((m) => (editing ? m.common.saveChanges : m.jobs.form.postMyJob))}
                <Check aria-hidden />
              </>
            ) : (
              <>
                {L((m) => m.common.continue)}
                <ArrowRight aria-hidden />
              </>
            )}
          </Button>
        </div>
      </form>
    </AuthShell>
  );
}

type StepProps = {
  values: JobFormValues;
  errors: Errors;
  update: (patch: Partial<JobFormValues>) => void;
};

function JobStep({
  values,
  errors,
  update,
  current,
}: StepProps & {
  /** The category of the job being changed: it can keep it, even if it is turned off now. */
  current?: string;
}) {
  const workFields = useWorkFields(current ? [current] : []);
  const { m, L, t, locale } = useI18n();
  const x = m.jobs.form;
  const service = SERVICE_CATEGORIES.find((c) => c.slug === values.category);
  const suggestions = service ? m.serviceCatalog[service.slug].jobs : [];
  const length = values.description.trim().length;
  return (
    <>
      <Choices label={L((m) => m.jobs.form.typeOfWork, undefined, "start")} error={errors.category}>
        <div className="grid auto-rows-fr gap-3 sm:grid-cols-2">
          {workFields.map(({ slug, icon: Icon }) => {
            const checked = values.category === slug;
            return (
              <label key={slug} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={slug}
                  checked={checked}
                  onChange={() => update({ category: slug, subcategory: "" })}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "flex h-full min-h-14 items-center gap-3 rounded-2xl bg-white p-3 ring-1 transition peer-checked:bg-brand-50 peer-checked:ring-2 peer-checked:ring-brand-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 hover:ring-brand-300",
                    errors.category ? "ring-red-400" : "ring-stone-200",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-xl transition-colors",
                      checked
                        ? "bg-brand-600 text-white"
                        : "bg-stone-100 text-stone-600",
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1 text-[15px] leading-snug font-semibold text-stone-900">
                    {L((m) => m.workFields[slug], undefined, "start")}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </Choices>
      {values.category && (
        <div>
          <TextInput
            label={L((m) => m.jobs.form.kind, undefined, "start")}
            optional
            placeholder={
              suggestions[0]
                ? t((m) => m.jobs.form.kindPlaceholder, {
                    job: locale === "en" ? suggestions[0].toLowerCase() : suggestions[0],
                  })
                : x.kindPlaceholderAny
            }
            maxLength={100}
            value={values.subcategory}
            onChange={(subcategory) => update({ subcategory })}
            error={errors.subcategory}
          />
          {suggestions.length > 0 && (
            <div
              className="mt-3 flex flex-wrap gap-2"
              role="group"
              aria-label={x.commonJobs}
            >
              {suggestions.map((s) => (
                <ChipToggle
                  key={s}
                  type="radio"
                  name="subcategory-suggestion"
                  label={s}
                  checked={values.subcategory === s}
                  onChange={() => update({ subcategory: s })}
                />
              ))}
            </div>
          )}
        </div>
      )}
      <TextInput
        label={L((m) => m.jobs.form.title, undefined, "start")}
        placeholder={x.titlePlaceholder}
        maxLength={TITLE_MAX}
        value={values.title}
        onChange={(title) => update({ title })}
        error={errors.title}
      />
      <TextArea
        label={L((m) => m.jobs.form.description, undefined, "start")}
        rows={7}
        maxLength={DESCRIPTION_MAX}
        hint={t((m) => m.jobs.form.descriptionHint, { min: DESCRIPTION_MIN })}
        placeholder={x.descriptionPlaceholder}
        value={values.description}
        onChange={(description) => update({ description })}
        error={errors.description}
      />
      <p aria-live="polite" className="-mt-4 text-right text-sm text-stone-500">
        {length} / {DESCRIPTION_MAX}
      </p>
    </>
  );
}

function WhereStep({ values, errors, update }: StepProps) {
  const { m, L } = useI18n();
  const x = m.jobs.form;
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        <SelectInput
          label={L((m) => m.jobs.form.province, undefined, "start")}
          value={values.province}
          onChange={(province) =>
            update({
              province,
              district: districtsIn(province).includes(values.district)
                ? values.district
                : "",
            })
          }
          options={SRI_LANKA_PROVINCES.map((p) => ({
            value: p.name,
            label: provinceName(m, p.name),
          }))}
          error={errors.province}
        />
        <SelectInput
          label={L((m) => m.jobs.form.district, undefined, "start")}
          value={values.district}
          onChange={(district) => update({ district })}
          options={districtsIn(values.province).map((d) => ({
            value: d,
            label: districtName(m, d),
          }))}
          placeholder={values.province ? m.common.choose : x.provinceFirst}
          error={errors.district}
        />
      </div>
      <TextInput
        label={L((m) => m.jobs.form.city, undefined, "start")}
        autoComplete="address-level2"
        placeholder={x.cityPlaceholder}
        maxLength={100}
        value={values.city}
        onChange={(city) => update({ city })}
        error={errors.city}
      />
      <TextInput
        label={L((m) => m.jobs.form.area, undefined, "start")}
        optional
        maxLength={300}
        hint={x.areaHint}
        value={values.areaDescription}
        onChange={(areaDescription) => update({ areaDescription })}
        error={errors.areaDescription}
      />
      <p className="flex gap-3 rounded-2xl bg-brand-50 p-4 text-[15px] text-brand-900">
        <Lock className="mt-0.5 size-5 shrink-0" aria-hidden />
        <span className="min-w-0 flex-1">{x.private}</span>
      </p>
    </>
  );
}

function WhenStep({ values, errors, update }: StepProps) {
  const { m, L } = useI18n();
  const x = m.jobs.form;
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextInput
          label={L((m) => m.jobs.form.startDate, undefined, "start")}
          type="date"
          min={today()}
          value={values.preferredStartDate}
          onChange={(preferredStartDate) => update({ preferredStartDate })}
          error={errors.preferredStartDate}
        />
        <TextInput
          label={L((m) => m.jobs.form.startTime, undefined, "start")}
          optional
          type="time"
          value={values.preferredStartTime}
          onChange={(preferredStartTime) => update({ preferredStartTime })}
          error={errors.preferredStartTime}
        />
      </div>
      <Choices label={L((m) => m.jobs.form.dateFixed, undefined, "start")} error={errors.scheduleType}>
        <div className="flex flex-wrap gap-2">
          {(["flexible", "fixed"] as const).map((value) => (
            <ChipToggle
              key={value}
              type="radio"
              name="scheduleType"
              value={value}
              label={L((m) => m.jobs.form[value])}
              checked={values.scheduleType === value}
              invalid={!!errors.scheduleType}
              onChange={() => update({ scheduleType: value })}
            />
          ))}
        </div>
      </Choices>
      <Choices label={L((m) => m.jobs.form.duration, undefined, "start")} error={errors.expectedDuration}>
        <div className="flex flex-wrap gap-2">
          {DURATIONS.map((value) => (
            <ChipToggle
              key={value}
              type="radio"
              name="expectedDuration"
              value={value}
              label={L((m) => m.labels.duration[value])}
              checked={values.expectedDuration === value}
              invalid={!!errors.expectedDuration}
              onChange={() => update({ expectedDuration: value })}
            />
          ))}
        </div>
      </Choices>
      <TextInput
        label={L((m) => m.jobs.form.workers, undefined, "start")}
        type="number"
        inputMode="numeric"
        min={1}
        max={20}
        className="sm:max-w-48"
        value={values.workersNeeded}
        onChange={(workersNeeded) => update({ workersNeeded })}
        error={errors.workersNeeded}
      />
      <TextInput
        label={L((m) => m.jobs.form.skills, undefined, "start")}
        optional
        maxLength={300}
        placeholder={x.skillsPlaceholder}
        value={values.requiredSkills}
        onChange={(requiredSkills) => update({ requiredSkills })}
        error={errors.requiredSkills}
      />
      <TextInput
        label={L((m) => m.jobs.form.tools, undefined, "start")}
        optional
        maxLength={300}
        placeholder={x.toolsPlaceholder}
        value={values.toolsEquipment}
        onChange={(toolsEquipment) => update({ toolsEquipment })}
        error={errors.toolsEquipment}
      />
      <TextArea
        label={L((m) => m.jobs.form.extra, undefined, "start")}
        optional
        rows={3}
        maxLength={1000}
        placeholder={x.extraPlaceholder}
        value={values.extraInstructions}
        onChange={(extraInstructions) => update({ extraInstructions })}
        error={errors.extraInstructions}
      />
    </>
  );
}

function BudgetStep({
  values,
  errors,
  update,
  editing,
  canCoordinate,
}: StepProps & { editing: boolean; canCoordinate: boolean }) {
  const { m, L, t } = useI18n();
  const x = m.jobs.form;
  const amountInput = (
    field: "budgetAmount" | "budgetMin" | "budgetMax",
    label: "amount" | "around" | "from" | "to",
    optional = false,
  ) => (
    <TextInput
      label={L((m) => m.jobs.form[label], undefined, "start")}
      optional={optional}
      inputMode="numeric"
      placeholder={m.common.lkr}
      maxLength={12}
      value={values[field]}
      onChange={(value) => update({ [field]: value })}
      error={errors[field]}
    />
  );
  return (
    <>
      <Choices
        label={L((m) => m.jobs.form.budget, undefined, "start")}
        optional
        hint={x.budgetHint}
      >
        <div className="flex flex-wrap gap-2">
          {(["not_specified", "fixed", "range", "negotiable"] as const).map(
            (value) => (
              <ChipToggle
                key={value}
                type="radio"
                name="budgetType"
                value={value}
                label={L((m) => m.labels.budgetType[value])}
                checked={values.budgetType === value}
                onChange={() => update({ budgetType: value })}
              />
            ),
          )}
        </div>
      </Choices>
      {values.budgetType === "fixed" &&
        amountInput("budgetAmount", "amount")}
      {values.budgetType === "negotiable" &&
        amountInput("budgetAmount", "around", true)}
      {values.budgetType === "range" && (
        <div className="grid gap-6 sm:grid-cols-2">
          {amountInput("budgetMin", "from")}
          {amountInput("budgetMax", "to")}
        </div>
      )}
      {canCoordinate && (
        <Choices
          label={L((m) => m.coordination.title, undefined, "start")}
          optional
          hint={m.coordination.offer}
          error={errors.requestCoordination}
        >
          <CheckboxRow
            checked={values.requestCoordination}
            onChange={(requestCoordination) => update({ requestCoordination })}
          >
            {L((m) => m.coordination.formOption, undefined, "start")}
          </CheckboxRow>
          {values.requestCoordination && (
            <TextArea
              label={L((m) => m.coordination.note, undefined, "start")}
              optional
              rows={3}
              maxLength={COORDINATION_LIMITS.askMax}
              placeholder={m.coordination.notePlaceholder}
              className="mt-4"
              value={values.coordinationNote}
              onChange={(coordinationNote) => update({ coordinationNote })}
              error={errors.coordinationNote}
            />
          )}
        </Choices>
      )}
      {editing ? (
        <p className="rounded-2xl bg-stone-100 p-4 text-[15px] text-stone-700">
          {x.filesOnJobPage}
        </p>
      ) : (
        <>
          <Choices
            label={L((m) => m.jobs.form.photos, undefined, "start")}
            optional
            hint={t((m) => m.jobs.form.photosHint, { max: JOB_LIMITS.photos })}
          >
            <PhotoPicker
              files={values.photos}
              onChange={(photos) => update({ photos })}
              max={JOB_LIMITS.photos}
              maxMb={JOB_LIMITS.photoMb}
              error={errors.photos}
            />
          </Choices>
          <Choices
            label={L((m) => m.jobs.form.documents, undefined, "start")}
            optional
            hint={t((m) => m.jobs.form.documentsHint, { max: JOB_LIMITS.documents })}
          >
            <DocumentPicker
              files={values.documents}
              onChange={(documents) => update({ documents })}
              max={JOB_LIMITS.documents}
              maxMb={JOB_LIMITS.documentMb}
              error={errors.documents}
            />
          </Choices>
          <Choices
            label={L((m) => m.jobs.form.voiceNote, undefined, "start")}
            optional
            hint={x.voiceNoteHint}
          >
            <VoiceNoteInput
              value={values.voiceNote}
              onChange={(voiceNote) => update({ voiceNote })}
              error={errors.voiceNote}
            />
          </Choices>
          <p className="text-sm text-stone-500">
            {x.filesPrivate}
          </p>
        </>
      )}
    </>
  );
}
