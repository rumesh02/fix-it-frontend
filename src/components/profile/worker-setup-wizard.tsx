"use client";

import Link from "@/i18n/navigation";
import { useRouter } from "@/i18n/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Plus, Trash2 } from "lucide-react";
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
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { inputBase, inputState } from "@/components/ui/form-field";
import { ALL_DISTRICTS, SRI_LANKA_PROVINCES } from "@/constants/districts";
import { ROUTES } from "@/constants/routes";
import { useWorkFields } from "@/hooks/use-options";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import { districtName, provinceName } from "@/i18n/places";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/cn";
import { getWorkerProfile, updateWorkerProfile } from "@/services/profile";
import type {
  TimeOff,
  Weekday,
  WorkType,
  WorkerProfile,
} from "@/types/profile";
import { WEEKDAYS, fieldErrorsFromApi } from "./labels";
import { CardSkeleton, LoadFailed } from "./parts";

const EXPERIENCE_OPTIONS = [
  "Less than 1 year",
  "1–3 years",
  "3–5 years",
  "5–10 years",
  "Over 10 years",
];
const DESCRIPTION_MIN = 30;
const DESCRIPTION_MAX = 1500;

type Hours = { on: boolean; start: string; end: string };

type Values = {
  primaryCategory: string;
  skills: string[];
  otherWork: string;
  experience: string;
  baseDistrict: string;
  baseCity: string;
  coverage: string[];
  travelAvailable: boolean;
  workType: WorkType | "";
  hours: Record<Weekday, Hours>;
  timeOff: TimeOff[];
  description: string;
};

type Errors = Record<string, string>;

/** The wizard's screens; their texts are in m.setup.steps, in this order. */
const STEP_COUNT = 4;

/** Which step each API field belongs to, so a server error opens the right step. */
const FIELD_STEP: Record<string, number> = {
  primaryCategory: 0,
  skills: 0,
  otherWork: 0,
  experience: 0,
  baseDistrict: 1,
  baseCity: 1,
  coverage: 1,
  travelAvailable: 1,
  workType: 2,
  workingHours: 2,
  timeOff: 2,
  description: 3,
};

const time = (t: string) => t.slice(0, 5);

function toValues(p: WorkerProfile): Values {
  const primary = p.primaryCategory ?? p.workFields[0] ?? "";
  const hours = Object.fromEntries(
    WEEKDAYS.map((value) => {
      const saved = p.workingHours.find((h) => h.day === value);
      const weekday = !["saturday", "sunday"].includes(value);
      return [
        value,
        saved
          ? { on: true, start: time(saved.start), end: time(saved.end) }
          : {
              on: p.workingHours.length === 0 && weekday,
              start: "08:00",
              end: "17:00",
            },
      ];
    }),
  ) as Record<Weekday, Hours>;
  return {
    primaryCategory: primary,
    skills: p.workFields.filter((f) => f !== primary),
    otherWork: p.otherWork ?? "",
    experience: p.experience ?? "",
    baseDistrict: p.baseDistrict ?? "",
    baseCity: p.baseCity ?? "",
    coverage: p.coverage,
    travelAvailable: p.travelAvailable,
    workType: p.workType ?? "",
    hours,
    timeOff: p.timeOff.map((t) => ({ ...t, reason: t.reason ?? "" })),
    description: p.description ?? "",
  };
}

function validate(step: number, v: Values, m: Messages): Errors {
  const e = m.setup.errors;
  const errors: Errors = {};
  const today = new Date().toISOString().slice(0, 10);
  if (step === 0) {
    if (!v.primaryCategory) errors.primaryCategory = e.primary;
    if (!v.experience) errors.experience = e.experience;
  }
  if (step === 1) {
    if (!v.baseDistrict) errors.baseDistrict = e.baseDistrict;
    if (!v.baseCity.trim()) errors.baseCity = e.baseCity;
    if (v.coverage.length === 0) errors.coverage = e.coverage;
  }
  if (step === 2) {
    if (!v.workType) errors.workType = e.workType;
    const days = WEEKDAYS.filter((d) => v.hours[d].on);
    if (days.length === 0) errors.workingHours = e.noDays;
    for (const d of days) {
      const h = v.hours[d];
      if (!h.start || !h.end || h.end <= h.start) {
        errors.workingHours = fmt(e.dayHours, { day: m.labels.weekdays[d] });
      }
    }
    v.timeOff.forEach((t, i) => {
      if (!t.startsOn || !t.endsOn) {
        errors[`timeOff[${i}]`] = e.bothDays;
      } else if (t.endsOn < t.startsOn) {
        errors[`timeOff[${i}]`] = e.order;
      } else if (t.endsOn < today) {
        errors[`timeOff[${i}]`] = e.past;
      }
    });
  }
  if (step === 3) {
    const length = v.description.trim().length;
    if (length < DESCRIPTION_MIN) errors.description = fmt(e.min, { min: DESCRIPTION_MIN });
    if (length > DESCRIPTION_MAX) errors.description = fmt(e.max, { max: DESCRIPTION_MAX });
  }
  return errors;
}

/** Loading and error states, in the same frame as other profile pages. */
function Frame({ children }: { children: ReactNode }) {
  return (
    <section className="flex-1 bg-stone-50 py-10 sm:py-16">
      <Container className="max-w-6xl">{children}</Container>
    </section>
  );
}

export function WorkerSetupWizard() {
  const { result, reload } = useApi(getWorkerProfile);
  const { m, L } = useI18n();
  if (result.state === "loading") {
    return (
      <Frame>
        <CardSkeleton className="h-[40rem]" />
      </Frame>
    );
  }
  if (result.state === "failed") {
    if (
      result.error instanceof ApiError &&
      [401, 403].includes(result.error.status)
    ) {
      return (
        <Frame>
          <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
            <p className="text-stone-700">{m.setup.onlyProfessionals}</p>
            <ButtonLink href={ROUTES.login} className="mt-4">
              {L((m) => m.nav.logIn)}
            </ButtonLink>
          </div>
        </Frame>
      );
    }
    return (
      <Frame>
        <LoadFailed onRetry={reload} />
      </Frame>
    );
  }
  return (
    <Wizard
      initial={toValues(result.data)}
      editing={result.data.profileComplete}
    />
  );
}

function Wizard({ initial, editing }: { initial: Values; editing: boolean }) {
  const router = useRouter();
  const { m, L, r } = useI18n();
  const x = m.setup;
  const [values, setValues] = useState(initial);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const update = (patch: Partial<Values>) =>
    setValues((v) => ({ ...v, ...patch }));
  const isLast = step === STEP_COUNT - 1;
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
    const found = validate(step, values, m);
    setErrors(found);
    setFailure(null);
    if (Object.keys(found).length) return;
    if (!isLast) return goTo(step + 1);

    setSaving(true);
    try {
      await updateWorkerProfile({
        primaryCategory: values.primaryCategory,
        skills: values.skills.filter((s) => s !== values.primaryCategory),
        otherWork: values.otherWork.trim() || undefined,
        experience: values.experience,
        description: values.description.trim(),
        baseDistrict: values.baseDistrict,
        baseCity: values.baseCity.trim(),
        coverage: values.coverage,
        travelAvailable: values.travelAvailable,
        workType: values.workType as WorkType,
        workingHours: WEEKDAYS.filter((d) => values.hours[d].on).map((d) => ({
          day: d,
          start: values.hours[d].start,
          end: values.hours[d].end,
        })),
        timeOff: values.timeOff.map((t) => ({
          startsOn: t.startsOn,
          endsOn: t.endsOn,
          reason: t.reason?.trim() || undefined,
        })),
      });
      router.push(ROUTES.profile);
    } catch (error) {
      setSaving(false);
      if (error instanceof ApiError && Object.keys(error.fieldErrors).length) {
        const fields = Object.keys(error.fieldErrors);
        const first = Math.min(
          ...fields.map(
            (f) => FIELD_STEP[f.split(/[[.]/)[0]] ?? STEP_COUNT - 1,
          ),
        );
        setStep(first);
        setErrors(fieldErrorsFromApi(error.fieldErrors));
      }
      setFailure(errorMessage(error, x.saveFailed));
    }
  }

  return (
    <AuthShell
      aside={
        <AuthAside
          image="/images/service-electrical.jpeg"
          fitId="setup.aside"
          eyebrow={x.asideEyebrow}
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
              {L((m) => m.setup.steps[step].label, undefined, "end")}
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
            <WorkStep
              values={values}
              errors={errors}
              update={update}
              current={[initial.primaryCategory, ...initial.skills]}
            />
          )}
          {step === 1 && (
            <AreaStep values={values} errors={errors} update={update} />
          )}
          {step === 2 && (
            <TimeStep values={values} errors={errors} update={update} />
          )}
          {step === 3 && (
            <AboutStep values={values} errors={errors} update={update} />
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
              href={ROUTES.profile}
              variant="outline"
              size="lg"
              fullWidthOnMobile
            >
              <ArrowLeft aria-hidden />
              {L((m) => (editing ? m.common.cancel : m.setup.later))}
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
              <Busy>{L((m) => m.common.saving)}</Busy>
            ) : isLast ? (
              <>
                {L((m) => m.setup.saveProfile)}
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
        {editing && step === 0 && (
          <p className="mt-6 text-sm text-stone-500 sm:text-right">
            {r((m) => m.setup.savedOnLast, {
              link: (
                <Link href={ROUTES.profile} className="underline hover:text-stone-800">
                  {x.backToProfile}
                </Link>
              ),
            })}
          </p>
        )}
      </form>
    </AuthShell>
  );
}

type StepProps = {
  values: Values;
  errors: Errors;
  update: (patch: Partial<Values>) => void;
};

const toggle = (list: string[], item: string) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

function WorkStep({
  values,
  errors,
  update,
  current,
}: StepProps & {
  /** The kinds of work they do already: they can keep them, even if one is turned off now. */
  current: string[];
}) {
  const workFields = useWorkFields(current);
  const { m, L } = useI18n();
  const x = m.setup;
  return (
    <>
      <Choices
        label={L((m) => m.setup.mainWork, undefined, "start")}
        hint={x.mainWorkHint}
        error={errors.primaryCategory}
      >
        <div className="grid auto-rows-fr gap-3 sm:grid-cols-2">
          {workFields.map(({ slug, icon: Icon }) => {
            const checked = values.primaryCategory === slug;
            return (
              <label key={slug} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="primaryCategory"
                  value={slug}
                  checked={checked}
                  onChange={() =>
                    update({
                      primaryCategory: slug,
                      skills: values.skills.filter((s) => s !== slug),
                    })
                  }
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "flex h-full min-h-14 items-center gap-3 rounded-2xl bg-white p-3 ring-1 transition peer-checked:bg-brand-50 peer-checked:ring-2 peer-checked:ring-brand-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 hover:ring-brand-300",
                    errors.primaryCategory ? "ring-red-400" : "ring-stone-200",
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
      <Choices
        label={L((m) => m.setup.otherWork, undefined, "start")}
        optional
        hint={x.otherWorkHint}
        error={errors.skills}
      >
        <div className="flex flex-wrap gap-2">
          {workFields.filter((f) => f.slug !== values.primaryCategory).map(
            (field) => (
              <ChipToggle
                key={field.slug}
                type="checkbox"
                name="skills"
                value={field.slug}
                label={L((m) => m.workFields[field.slug])}
                checked={values.skills.includes(field.slug)}
                onChange={() =>
                  update({ skills: toggle(values.skills, field.slug) })
                }
              />
            ),
          )}
        </div>
      </Choices>
      <TextInput
        label={L((m) => m.setup.anythingElse, undefined, "start")}
        optional
        placeholder={x.anythingElsePlaceholder}
        maxLength={500}
        value={values.otherWork}
        onChange={(otherWork) => update({ otherWork })}
        error={errors.otherWork}
      />
      <Choices label={L((m) => m.setup.experience, undefined, "start")} error={errors.experience}>
        <div className="flex flex-wrap gap-2">
          {EXPERIENCE_OPTIONS.map((option) => (
            <ChipToggle
              key={option}
              type="radio"
              name="experience"
              value={option}
              label={L((m) => (m.register.experience as Record<string, string>)[option] ?? option)}
              checked={values.experience === option}
              invalid={!!errors.experience}
              onChange={() => update({ experience: option })}
            />
          ))}
        </div>
      </Choices>
    </>
  );
}

function AreaStep({ values, errors, update }: StepProps) {
  const { m, L, t } = useI18n();
  const x = m.setup;
  const { coverage } = values;
  const hasAll = (districts: string[]) =>
    districts.every((d) => coverage.includes(d));
  const toggleAll = (districts: string[]) =>
    update({
      coverage: hasAll(districts)
        ? coverage.filter((d) => !districts.includes(d))
        : [...new Set([...coverage, ...districts])],
    });

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        <SelectInput
          label={L((m) => m.setup.baseDistrict, undefined, "start")}
          value={values.baseDistrict}
          onChange={(baseDistrict) =>
            update({
              baseDistrict,
              coverage:
                baseDistrict && !coverage.includes(baseDistrict)
                  ? [...coverage, baseDistrict]
                  : coverage,
            })
          }
          options={ALL_DISTRICTS.map((d) => ({ value: d, label: districtName(m, d) }))}
          error={errors.baseDistrict}
        />
        <TextInput
          label={L((m) => m.setup.city, undefined, "start")}
          autoComplete="address-level2"
          placeholder={x.cityPlaceholder}
          maxLength={100}
          value={values.baseCity}
          onChange={(baseCity) => update({ baseCity })}
          error={errors.baseCity}
        />
      </div>
      <Choices
        label={L((m) => m.setup.coverage, undefined, "start")}
        hint={x.coverageHint}
        error={errors.coverage}
      >
        <div className="flex min-h-11 items-center justify-between gap-4">
          <p aria-live="polite" className="text-[15px] text-stone-700">
            {L(
              (m) =>
                coverage.length === ALL_DISTRICTS.length ? m.setup.allChosen : m.setup.someChosen,
              { count: coverage.length, total: ALL_DISTRICTS.length },
              "start",
            )}
          </p>
          <button
            type="button"
            onClick={() => toggleAll(ALL_DISTRICTS)}
            className="min-h-11 text-[15px] font-semibold text-brand-700 hover:underline"
          >
            {L((m) => (hasAll(ALL_DISTRICTS) ? m.setup.clearAll : m.setup.chooseAllSriLanka), undefined, "end")}
          </button>
        </div>
        <div className="divide-y divide-stone-200 rounded-2xl px-4 ring-1 ring-stone-200">
          {SRI_LANKA_PROVINCES.map(({ name, districts }) => (
            <div
              key={name}
              role="group"
              aria-label={fmt(m.places.province, { name: provinceName(m, name) })}
              className="py-3"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-stone-600">
                  {L((m) => provinceName(m, name), undefined, "start")}
                </p>
                <button
                  type="button"
                  onClick={() => toggleAll(districts)}
                  aria-label={t(
                    (m) => (hasAll(districts) ? m.setup.clearIn : m.setup.chooseAllIn),
                    (m) => ({ province: fmt(m.places.province, { name: provinceName(m, name) }) }),
                  )}
                  className="min-h-9 text-sm font-semibold text-brand-700 hover:underline"
                >
                  {L((m) => (hasAll(districts) ? m.setup.clear : m.setup.chooseAll), undefined, "end")}
                </button>
              </div>
              <div className="mt-1 flex flex-wrap gap-2">
                {districts.map((district) => (
                  <ChipToggle
                    key={district}
                    type="checkbox"
                    name="coverage"
                    value={district}
                    label={L((m) => districtName(m, district))}
                    checked={coverage.includes(district)}
                    invalid={!!errors.coverage}
                    onChange={() =>
                      update({ coverage: toggle(coverage, district) })
                    }
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Choices>
      <CheckboxRow
        checked={values.travelAvailable}
        onChange={(travelAvailable) => update({ travelAvailable })}
      >
        {L((m) => m.setup.travel, undefined, "start")}
      </CheckboxRow>
    </>
  );
}

function TimeStep({ values, errors, update }: StepProps) {
  const setHours = (day: Weekday, patch: Partial<Hours>) =>
    update({
      hours: { ...values.hours, [day]: { ...values.hours[day], ...patch } },
    });
  const timeClass = cn(
    inputBase,
    "h-11 w-full px-3 sm:w-32",
    inputState(false),
  );
  const { m, L, t } = useI18n();
  const x = m.setup;

  return (
    <>
      <Choices label={L((m) => m.setup.workType, undefined, "start")} error={errors.workType}>
        <div className="flex flex-wrap gap-2">
          {(["full_time", "part_time"] as const).map((value) => (
            <ChipToggle
              key={value}
              type="radio"
              name="workType"
              value={value}
              label={L((m) => m.labels.workType[value])}
              checked={values.workType === value}
              invalid={!!errors.workType}
              onChange={() => update({ workType: value })}
            />
          ))}
        </div>
      </Choices>

      <Choices
        label={L((m) => m.setup.hours, undefined, "start")}
        hint={x.hoursHint}
        error={errors.workingHours}
      >
        <ul className="divide-y divide-stone-200 rounded-2xl px-4 ring-1 ring-stone-200">
          {WEEKDAYS.map((day) => {
            const h = values.hours[day];
            return (
              <li
                key={day}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3"
              >
                <span className="w-36">
                  <CheckboxRow
                    checked={h.on}
                    onChange={(on) => setHours(day, { on })}
                  >
                    {L((m) => m.labels.weekdays[day], undefined, "start")}
                  </CheckboxRow>
                </span>
                {h.on ? (
                  <span className="flex flex-1 items-center gap-2">
                    <input
                      type="time"
                      aria-label={t((m) => m.setup.startTime, (m) => ({ day: m.labels.weekdays[day] }))}
                      value={h.start}
                      onChange={(e) => setHours(day, { start: e.target.value })}
                      className={timeClass}
                    />
                    <span className="text-stone-500">{L((m) => m.setup.to)}</span>
                    <input
                      type="time"
                      aria-label={t((m) => m.setup.endTime, (m) => ({ day: m.labels.weekdays[day] }))}
                      value={h.end}
                      onChange={(e) => setHours(day, { end: e.target.value })}
                      className={timeClass}
                    />
                  </span>
                ) : (
                  <span className="text-[15px] text-stone-500">
                    {L((m) => m.setup.notWorking, undefined, "start")}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </Choices>

      <Choices
        label={L((m) => m.setup.timeOff, undefined, "start")}
        optional
        hint={x.timeOffHint}
      >
        <div className="space-y-3">
          {values.timeOff.map((t, i) => (
            <div key={i} className="rounded-2xl p-4 ring-1 ring-stone-200">
              <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <TextInput
                  label={L((m) => m.setup.firstDay, undefined, "start")}
                  type="date"
                  value={t.startsOn}
                  onChange={(startsOn) =>
                    update({
                      timeOff: values.timeOff.map((x, j) =>
                        j === i ? { ...x, startsOn } : x,
                      ),
                    })
                  }
                />
                <TextInput
                  label={L((m) => m.setup.lastDay, undefined, "start")}
                  type="date"
                  value={t.endsOn}
                  onChange={(endsOn) =>
                    update({
                      timeOff: values.timeOff.map((x, j) =>
                        j === i ? { ...x, endsOn } : x,
                      ),
                    })
                  }
                />
                <Button
                  variant="outline"
                  aria-label={x.removePeriod}
                  onClick={() =>
                    update({
                      timeOff: values.timeOff.filter((_, j) => j !== i),
                    })
                  }
                  className="h-13"
                >
                  <Trash2 aria-hidden />
                </Button>
              </div>
              <TextInput
                label={L((m) => m.setup.reason, undefined, "start")}
                optional
                className="mt-3"
                maxLength={200}
                placeholder={x.reasonPlaceholder}
                value={t.reason ?? ""}
                onChange={(reason) =>
                  update({
                    timeOff: values.timeOff.map((x, j) =>
                      j === i ? { ...x, reason } : x,
                    ),
                  })
                }
                error={
                  errors[`timeOff[${i}]`] ?? errors[`timeOff[${i}].endsOn`]
                }
              />
            </div>
          ))}
          {values.timeOff.length < 10 && (
            <Button
              variant="outline"
              onClick={() =>
                update({
                  timeOff: [
                    ...values.timeOff,
                    { startsOn: "", endsOn: "", reason: "" },
                  ],
                })
              }
            >
              <Plus aria-hidden />
              {L((m) => m.setup.addTimeOff)}
            </Button>
          )}
        </div>
      </Choices>
    </>
  );
}

function AboutStep({ values, errors, update }: StepProps) {
  const { m, L, t } = useI18n();
  const length = values.description.trim().length;
  return (
    <>
      <TextArea
        label={L((m) => m.setup.about, undefined, "start")}
        rows={8}
        maxLength={DESCRIPTION_MAX}
        hint={t((m) => m.setup.aboutHint, { min: DESCRIPTION_MIN })}
        placeholder={m.setup.aboutPlaceholder}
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
