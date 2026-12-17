"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Lock } from "lucide-react";
import { AuthAside, AuthShell } from "@/components/auth/auth-shell";
import {
  Busy,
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
import { WORK_FIELDS } from "@/constants/work-fields";
import { errorMessage } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/cn";
import { JOB_LIMITS, postJob, updateJob } from "@/services/jobs";
import type {
  BudgetType,
  Job,
  JobDetails,
  JobDuration,
  ScheduleType,
} from "@/types/job";
import { DocumentPicker, PhotoPicker } from "./file-pickers";
import { BUDGET_TYPE_LABELS, DURATION_LABELS } from "./labels";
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
};

type Errors = Record<string, string>;

const STEPS = [
  {
    label: "The job",
    title: "What needs doing?",
    description:
      "A clear title and description help professionals quote accurately.",
  },
  {
    label: "Where",
    title: "Where is the job?",
    description:
      "Professionals see only the general area until you both confirm.",
  },
  {
    label: "When",
    title: "When should it happen?",
    description: "Tell professionals when to start and what the job needs.",
  },
  {
    label: "Budget & files",
    title: "Budget and photos",
    description: "Both are optional, but photos get you better quotations.",
  },
] as const;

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

function checkAmount(
  errors: Errors,
  field: string,
  text: string,
  required: boolean,
) {
  if (!text.trim()) {
    if (required) errors[field] = "Enter an amount.";
    return;
  }
  const amount = rupees(text);
  if (Number.isNaN(amount)) errors[field] = "Enter whole rupees, like 15000.";
  else if (amount < MIN_BUDGET)
    errors[field] = `Enter at least LKR ${MIN_BUDGET}.`;
  else if (amount > MAX_BUDGET) errors[field] = "That amount is too large.";
}

function validate(
  step: number,
  v: JobFormValues,
  originalDate?: string,
): Errors {
  const errors: Errors = {};
  if (step === 0) {
    if (!v.category) errors.category = "Choose the type of work.";
    const title = v.title.trim().length;
    if (title < TITLE_MIN)
      errors.title = `Write at least ${TITLE_MIN} characters.`;
    if (title > TITLE_MAX)
      errors.title = `Keep it under ${TITLE_MAX} characters.`;
    const description = v.description.trim().length;
    if (description < DESCRIPTION_MIN)
      errors.description = `Write at least ${DESCRIPTION_MIN} characters.`;
    if (description > DESCRIPTION_MAX)
      errors.description = `Keep it under ${DESCRIPTION_MAX} characters.`;
  }
  if (step === 1) {
    if (!v.province) errors.province = "Choose a province.";
    if (!v.district) errors.district = "Choose a district.";
    if (!v.city.trim()) errors.city = "Enter the city or town.";
  }
  if (step === 2) {
    if (!v.preferredStartDate) errors.preferredStartDate = "Choose a date.";
    else if (
      v.preferredStartDate < today() &&
      v.preferredStartDate !== originalDate
    )
      errors.preferredStartDate = "Choose today or a later date.";
    if (!v.scheduleType) errors.scheduleType = "Choose one.";
    if (!v.expectedDuration)
      errors.expectedDuration = "Choose how long it may take.";
    const workers = Number(v.workersNeeded);
    if (!Number.isInteger(workers) || workers < 1 || workers > 20)
      errors.workersNeeded = "Enter a number from 1 to 20.";
  }
  if (step === 3) {
    if (v.budgetType === "fixed")
      checkAmount(errors, "budgetAmount", v.budgetAmount, true);
    if (v.budgetType === "negotiable")
      checkAmount(errors, "budgetAmount", v.budgetAmount, false);
    if (v.budgetType === "range") {
      checkAmount(errors, "budgetMin", v.budgetMin, true);
      checkAmount(errors, "budgetMax", v.budgetMax, true);
      if (
        !errors.budgetMin &&
        !errors.budgetMax &&
        rupees(v.budgetMax) <= rupees(v.budgetMin)
      )
        errors.budgetMax = "Must be more than the lowest amount.";
    }
  }
  return errors;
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
  const editing = !!job;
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
  const isLast = step === STEPS.length - 1;
  const screen = STEPS[step];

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
    const found = validate(step, values, job?.preferredStartDate);
    setErrors(found);
    setFailure(null);
    if (Object.keys(found).length) return;
    if (!isLast) return goTo(step + 1);

    setSaving(true);
    try {
      const saved = editing
        ? await updateJob(job.id, toDetails(values))
        : await postJob(toDetails(values), {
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
          Math.min(...fields.map((f) => FIELD_STEP[f] ?? STEPS.length - 1)),
        );
        setErrors(fieldErrorsFromApi(error.fieldErrors));
      }
      setFailure(
        errorMessage(
          error,
          editing
            ? "We couldn't save your changes. Please try again."
            : "We couldn't post your job. Please try again.",
        ),
      );
    }
  }

  return (
    <AuthShell
      aside={
        <AuthAside
          image="/images/service-plumbing.jpeg"
          eyebrow={editing ? "Edit your job" : "Post a job"}
          title="Get quotations from trusted professionals."
          points={[
            "Free to post, no obligation",
            "Compare private quotations side by side",
            "Your address stays private until you confirm",
          ]}
        />
      }
    >
      <form noValidate onSubmit={submit}>
        <div className="mb-8">
          <p className="flex items-center justify-between gap-4 text-sm">
            <span className="font-semibold text-brand-700">
              Step {step + 1} of {STEPS.length}
            </span>
            <span className="text-stone-500">{screen.label}</span>
          </p>
          <div aria-hidden className="mt-3 flex gap-2">
            {STEPS.map((s, index) => (
              <span
                key={s.label}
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
            <JobStep values={values} errors={errors} update={update} />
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
              Cancel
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
              Back
            </Button>
          )}
          <Button type="submit" size="lg" fullWidthOnMobile disabled={saving}>
            {saving ? (
              <Busy>{editing ? "Saving…" : "Posting…"}</Busy>
            ) : isLast ? (
              <>
                {editing ? "Save changes" : "Post my job"}
                <Check aria-hidden />
              </>
            ) : (
              <>
                Continue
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

function JobStep({ values, errors, update }: StepProps) {
  const suggestions =
    SERVICE_CATEGORIES.find((c) => c.slug === values.category)?.jobs ?? [];
  const length = values.description.trim().length;
  return (
    <>
      <Choices label="Type of work" error={errors.category}>
        <div className="grid gap-3 sm:grid-cols-2">
          {WORK_FIELDS.map(({ slug, name, icon: Icon }) => {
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
                  <span className="text-[15px] leading-snug font-semibold text-stone-900">
                    {name}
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
            label="What kind of job?"
            optional
            placeholder={
              suggestions[0]
                ? `Like ${suggestions[0].toLowerCase()}`
                : "Like a repair or an installation"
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
              aria-label="Common jobs"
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
        label="Job title"
        placeholder="Like: Fix a leaking kitchen sink"
        maxLength={TITLE_MAX}
        value={values.title}
        onChange={(title) => update({ title })}
        error={errors.title}
      />
      <TextArea
        label="Describe the job"
        rows={7}
        maxLength={DESCRIPTION_MAX}
        hint={`What's wrong or what you need, and anything a professional should know. At least ${DESCRIPTION_MIN} characters.`}
        placeholder="The pipe under the kitchen sink leaks whenever the tap is on…"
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
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        <SelectInput
          label="Province"
          value={values.province}
          onChange={(province) =>
            update({
              province,
              district: districtsIn(province).includes(values.district)
                ? values.district
                : "",
            })
          }
          options={SRI_LANKA_PROVINCES.map((p) => p.name)}
          error={errors.province}
        />
        <SelectInput
          label="District"
          value={values.district}
          onChange={(district) => update({ district })}
          options={districtsIn(values.province)}
          placeholder={values.province ? "Choose…" : "Choose a province first"}
          error={errors.district}
        />
      </div>
      <TextInput
        label="City or town"
        autoComplete="address-level2"
        placeholder="Like Peradeniya"
        maxLength={100}
        value={values.city}
        onChange={(city) => update({ city })}
        error={errors.city}
      />
      <TextInput
        label="Describe the area"
        optional
        maxLength={300}
        hint="A landmark or neighbourhood, like 'near the university'. Not your house number or street."
        value={values.areaDescription}
        onChange={(areaDescription) => update({ areaDescription })}
        error={errors.areaDescription}
      />
      <p className="flex gap-3 rounded-2xl bg-brand-50 p-4 text-[15px] text-brand-900">
        <Lock className="mt-0.5 size-5 shrink-0" aria-hidden />
        Your exact address and phone number are shared only with the
        professional you choose, after you both confirm the job.
      </p>
    </>
  );
}

function WhenStep({ values, errors, update }: StepProps) {
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextInput
          label="Preferred start date"
          type="date"
          min={today()}
          value={values.preferredStartDate}
          onChange={(preferredStartDate) => update({ preferredStartDate })}
          error={errors.preferredStartDate}
        />
        <TextInput
          label="Preferred time"
          optional
          type="time"
          value={values.preferredStartTime}
          onChange={(preferredStartTime) => update({ preferredStartTime })}
          error={errors.preferredStartTime}
        />
      </div>
      <Choices label="Is the date fixed?" error={errors.scheduleType}>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["flexible", "Flexible, a few days either way is fine"],
              ["fixed", "Fixed, it must start that day"],
            ] as const
          ).map(([value, label]) => (
            <ChipToggle
              key={value}
              type="radio"
              name="scheduleType"
              label={label}
              checked={values.scheduleType === value}
              invalid={!!errors.scheduleType}
              onChange={() => update({ scheduleType: value })}
            />
          ))}
        </div>
      </Choices>
      <Choices label="How long might it take?" error={errors.expectedDuration}>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(DURATION_LABELS) as JobDuration[]).map((value) => (
            <ChipToggle
              key={value}
              type="radio"
              name="expectedDuration"
              label={DURATION_LABELS[value]}
              checked={values.expectedDuration === value}
              invalid={!!errors.expectedDuration}
              onChange={() => update({ expectedDuration: value })}
            />
          ))}
        </div>
      </Choices>
      <TextInput
        label="How many workers are needed?"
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
        label="Skills needed"
        optional
        maxLength={300}
        placeholder="Like tiling, or a licensed electrician"
        value={values.requiredSkills}
        onChange={(requiredSkills) => update({ requiredSkills })}
        error={errors.requiredSkills}
      />
      <TextInput
        label="Tools or materials"
        optional
        maxLength={300}
        placeholder="Like 'I have the tiles; bring your own tools'"
        value={values.toolsEquipment}
        onChange={(toolsEquipment) => update({ toolsEquipment })}
        error={errors.toolsEquipment}
      />
      <TextArea
        label="Anything else?"
        optional
        rows={3}
        maxLength={1000}
        placeholder="Parking, pets, the best time to call…"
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
}: StepProps & { editing: boolean }) {
  const amountInput = (
    field: "budgetAmount" | "budgetMin" | "budgetMax",
    label: string,
    optional = false,
  ) => (
    <TextInput
      label={label}
      optional={optional}
      inputMode="numeric"
      placeholder="LKR"
      maxLength={12}
      value={values[field]}
      onChange={(value) => update({ [field]: value })}
      error={errors[field]}
    />
  );
  return (
    <>
      <Choices
        label="Your budget"
        optional
        hint="In Sri Lankan rupees. Professionals quote their own price either way."
      >
        <div className="flex flex-wrap gap-2">
          {(["not_specified", "fixed", "range", "negotiable"] as const).map(
            (value) => (
              <ChipToggle
                key={value}
                type="radio"
                name="budgetType"
                label={BUDGET_TYPE_LABELS[value]}
                checked={values.budgetType === value}
                onChange={() => update({ budgetType: value })}
              />
            ),
          )}
        </div>
      </Choices>
      {values.budgetType === "fixed" &&
        amountInput("budgetAmount", "Amount (LKR)")}
      {values.budgetType === "negotiable" &&
        amountInput("budgetAmount", "Around (LKR)", true)}
      {values.budgetType === "range" && (
        <div className="grid gap-6 sm:grid-cols-2">
          {amountInput("budgetMin", "From (LKR)")}
          {amountInput("budgetMax", "To (LKR)")}
        </div>
      )}
      {editing ? (
        <p className="rounded-2xl bg-stone-100 p-4 text-[15px] text-stone-700">
          You can add or remove photos, documents and the voice note on the
          job&apos;s page.
        </p>
      ) : (
        <>
          <Choices
            label="Photos"
            optional
            hint={`Up to ${JOB_LIMITS.photos} photos of the problem or the space. JPG, PNG or WebP.`}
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
            label="Documents"
            optional
            hint={`Plans, quotes or lists, up to ${JOB_LIMITS.documents} PDFs.`}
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
            label="Voice note"
            optional
            hint="Easier to say than to type? Describe the job in your own words."
          >
            <VoiceNoteInput
              value={values.voiceNote}
              onChange={(voiceNote) => update({ voiceNote })}
              error={errors.voiceNote}
            />
          </Choices>
          <p className="text-sm text-stone-500">
            Only professionals who can see your job can open these files.
          </p>
        </>
      )}
    </>
  );
}
