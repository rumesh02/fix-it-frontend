"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent, type Ref } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  CircleAlert,
  HardHat,
  House,
  Lightbulb,
  LoaderCircle,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { AuthAside, AuthShell } from "@/components/auth/auth-shell";
import {
  NicPhotoInput,
  type PhotoUpload,
} from "@/components/auth/nic-photo-input";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  describedBy,
  inputBase,
  inputState,
} from "@/components/ui/form-field";
import { SRI_LANKA_DISTRICTS } from "@/constants/districts";
import { ROUTES } from "@/constants/routes";
import { SERVICE_CATEGORIES } from "@/constants/services";
import { cn } from "@/lib/cn";
import { signUp, type SignUpInput } from "@/services/auth";
import type { UserRole } from "@/types/auth";

/* ------------------------------------------------------------------ */
/* Steps                                                              */
/* ------------------------------------------------------------------ */

type Step = "role" | "details" | "work" | "identity";

const STEPS: Record<UserRole, Step[]> = {
  customer: ["role", "details"],
  provider: ["role", "details", "work", "identity"],
};

const STEP_LABELS: Record<Step, string> = {
  role: "Account type",
  details: "Your details",
  work: "Your work",
  identity: "ID check",
};

type RoleOption = {
  role: UserRole;
  icon: LucideIcon;
  tag: string;
  title: string;
  description: string;
  cta: string;
};

const ROLE_OPTIONS: RoleOption[] = [
  {
    role: "customer",
    icon: House,
    tag: "I'm a customer",
    title: "I need a job done",
    description: "Post a job and get quotes from trusted professionals.",
    cta: "Continue as customer",
  },
  {
    role: "provider",
    icon: HardHat,
    tag: "I'm a professional",
    title: "I want to find work",
    description: "Show your skills and get jobs from customers near you.",
    cta: "Continue as professional",
  },
];

const ASIDES = {
  start: {
    image: "/images/hero.jpg",
    eyebrow: "Free to join",
    title: "One place for every fix, big or small.",
    points: [
      "For customers and professionals",
      "Set up in a few minutes",
      "Trusted, verified professionals",
    ],
  },
  customer: {
    image: "/images/service-plumbing.jpeg",
    eyebrow: "For customers",
    title: "Get it fixed, without the guesswork.",
    points: [
      "Explain what you need, in your own words",
      "Compare quotations side by side",
      "Choose the professional you trust",
    ],
  },
  provider: {
    image: "/images/service-carpentry.jpg",
    eyebrow: "For professionals",
    title: "More work, closer to home.",
    points: [
      "Find jobs near you",
      "Quote on your own terms",
      "Build a reputation with every job",
    ],
  },
} satisfies Record<string, Parameters<typeof AuthAside>[0]>;

const EXPERIENCE_OPTIONS = [
  "Less than 1 year",
  "1–3 years",
  "3–5 years",
  "5–10 years",
  "Over 10 years",
];

/* ------------------------------------------------------------------ */
/* Form values and validation                                         */
/* ------------------------------------------------------------------ */

type TextField =
  | "fullName"
  | "phone"
  | "email"
  | "password"
  | "district"
  | "experience"
  | "nicNumber";
type PhotoField = "nicFront" | "nicBack";
type FieldName = TextField | PhotoField | "services";

type Values = Record<TextField, string> & { services: string[] };
type Photos = Record<PhotoField, PhotoUpload | null>;
type Errors = Partial<Record<FieldName, string>>;

const EMPTY_VALUES: Values = {
  fullName: "",
  phone: "",
  email: "",
  password: "",
  district: "",
  experience: "",
  nicNumber: "",
  services: [],
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Sri Lankan mobile numbers: 07X XXX XXXX, or +947X XXX XXXX. */
const PHONE_PATTERN = /^(?:\+94|0)7\d{8}$/;
/** Old NIC: 9 digits and V or X. New NIC: 12 digits. */
const NIC_PATTERN = /^(?:\d{9}[VX]|\d{12})$/;
const PASSWORD_MIN = 8;
const PHOTO_MAX_MB = 10;

const normalisePhone = (phone: string) => phone.replace(/[\s-]/g, "");
const normaliseNic = (nic: string) => nic.replace(/\s/g, "").toUpperCase();

/** Errors for one step, in on-screen order (the first one gets focus). */
function validateStep(step: Step, values: Values, photos: Photos): Errors {
  const errors: Errors = {};

  if (step === "details") {
    if (values.fullName.trim().length < 2)
      errors.fullName = "Please enter your full name.";
    const phone = normalisePhone(values.phone);
    if (!phone) errors.phone = "Please enter your mobile number.";
    else if (!PHONE_PATTERN.test(phone))
      errors.phone = "Please check your mobile number, like 077 123 4567.";
    const email = values.email.trim();
    if (!email) errors.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(email))
      errors.email = "Please check your email, like name@example.com.";
    if (values.password.length < PASSWORD_MIN)
      errors.password = `Your password needs at least ${PASSWORD_MIN} letters or numbers.`;
  }

  if (step === "work") {
    if (values.services.length === 0)
      errors.services = "Please choose at least one type of work.";
    if (!values.district)
      errors.district = "Please choose the district you work in.";
    if (!values.experience)
      errors.experience = "Please choose how long you have done this work.";
  }

  if (step === "identity") {
    const nic = normaliseNic(values.nicNumber);
    if (!nic) errors.nicNumber = "Please enter your NIC number.";
    else if (!NIC_PATTERN.test(nic))
      errors.nicNumber =
        "Please check your NIC number. It has 12 numbers, or 9 numbers and a V.";
    if (!photos.nicFront)
      errors.nicFront = "Please add a photo of the front of your NIC.";
    if (!photos.nicBack)
      errors.nicBack = "Please add a photo of the back of your NIC.";
  }

  return errors;
}

/* ------------------------------------------------------------------ */
/* Wizard                                                             */
/* ------------------------------------------------------------------ */

/**
 * Sign up, one short step at a time. Customers answer one step after
 * choosing their role; professionals also add their work and NIC.
 */
export function RegisterWizard() {
  const id = useId();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const [role, setRole] = useState<UserRole | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [values, setValues] = useState<Values>(EMPTY_VALUES);
  const [photos, setPhotos] = useState<Photos>({ nicFront: null, nicBack: null });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");

  const steps = role ? STEPS[role] : (["role"] as Step[]);
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;
  const sending = status === "sending";

  const fieldId = (name: string) => `${id}-${name}`;
  const errorId = (name: string) => `${id}-${name}-error`;
  const hintId = (name: string) => `${id}-${name}-hint`;

  function goToStep(index: number) {
    setErrors({});
    setStatus("idle");
    setStepIndex(index);
    // Move focus to the new step's heading, so the page scrolls to it and
    // screen readers announce it.
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function chooseRole(nextRole: UserRole) {
    setRole(nextRole);
    goToStep(1);
  }

  function clearError(name: FieldName) {
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function setValue(name: TextField, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    clearError(name);
  }

  function toggleService(slug: string) {
    setValues((current) => ({
      ...current,
      services: current.services.includes(slug)
        ? current.services.filter((s) => s !== slug)
        : [...current.services, slug],
    }));
    clearError("services");
  }

  function selectPhoto(name: PhotoField, file: File) {
    if (!file.type.startsWith("image/")) {
      setErrors((current) => ({
        ...current,
        [name]: "That file isn't a photo. Please choose a photo of your NIC.",
      }));
      return;
    }
    if (file.size > PHOTO_MAX_MB * 1024 * 1024) {
      setErrors((current) => ({
        ...current,
        [name]: `This photo is too large. Please choose one under ${PHOTO_MAX_MB} MB.`,
      }));
      return;
    }
    const previous = photos[name];
    if (previous) URL.revokeObjectURL(previous.previewUrl);
    setPhotos({ ...photos, [name]: { file, previewUrl: URL.createObjectURL(file) } });
    clearError(name);
  }

  function removePhoto(name: PhotoField) {
    const previous = photos[name];
    if (previous) URL.revokeObjectURL(previous.previewUrl);
    setPhotos({ ...photos, [name]: null });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!role || step === "role") return;

    const nextErrors = validateStep(step, values, photos);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    if (!isLastStep) {
      goToStep(stepIndex + 1);
      return;
    }

    const account = {
      fullName: values.fullName.trim(),
      phone: normalisePhone(values.phone),
      email: values.email.trim(),
      password: values.password,
    };
    let input: SignUpInput;
    if (role === "provider") {
      const { nicFront, nicBack } = photos;
      if (!nicFront || !nicBack) return;
      input = {
        ...account,
        role,
        services: values.services,
        district: values.district,
        experience: values.experience,
        nicNumber: normaliseNic(values.nicNumber),
        nicFront: nicFront.file,
        nicBack: nicBack.file,
      };
    } else {
      input = { ...account, role };
    }

    setStatus("sending");
    try {
      await signUp(input);
      router.push(ROUTES.profile);
    } catch {
      setStatus("failed");
    }
  }

  const aside = ASIDES[role ?? "start"];

  return (
    <AuthShell aside={<AuthAside {...aside} />}>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-busy={sending}
      >
        {step !== "role" && (
          <StepProgress
            current={stepIndex}
            total={steps.length}
            label={STEP_LABELS[step]}
          />
        )}

        {step === "role" && (
          <>
            <StepHeading
              ref={headingRef}
              title="Join FixIT"
              description="First, tell us how you'll use FixIT."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ROLE_OPTIONS.map((option) => (
                <RoleCard
                  key={option.role}
                  option={option}
                  selected={role === option.role}
                  onChoose={() => chooseRole(option.role)}
                />
              ))}
            </div>
            <LoginPrompt />
          </>
        )}

        {step === "details" && (
          <>
            <StepHeading
              ref={headingRef}
              title="Tell us about yourself"
              description={
                role === "provider"
                  ? "Let's start with the basics. Next, you'll tell us about your work."
                  : "Just a few details and you're ready to post your first job."
              }
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field
                label="Full name"
                htmlFor={fieldId("fullName")}
                error={errors.fullName}
                errorId={errorId("fullName")}
                className="sm:col-span-2"
              >
                <input
                  id={fieldId("fullName")}
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) => setValue("fullName", e.target.value)}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={describedBy(
                    errors.fullName && errorId("fullName"),
                  )}
                  className={cn(inputBase, "h-13", inputState(!!errors.fullName))}
                />
              </Field>

              <Field
                label="Mobile number"
                htmlFor={fieldId("phone")}
                error={errors.phone}
                errorId={errorId("phone")}
              >
                <input
                  id={fieldId("phone")}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="077 123 4567"
                  value={values.phone}
                  onChange={(e) => setValue("phone", e.target.value)}
                  aria-invalid={!!errors.phone}
                  aria-describedby={describedBy(errors.phone && errorId("phone"))}
                  className={cn(inputBase, "h-13", inputState(!!errors.phone))}
                />
              </Field>

              <Field
                label="Email address"
                htmlFor={fieldId("email")}
                error={errors.email}
                errorId={errorId("email")}
              >
                <input
                  id={fieldId("email")}
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="name@example.com"
                  value={values.email}
                  onChange={(e) => setValue("email", e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={describedBy(errors.email && errorId("email"))}
                  className={cn(inputBase, "h-13", inputState(!!errors.email))}
                />
              </Field>

              <Field
                label="Create a password"
                htmlFor={fieldId("password")}
                hint={`At least ${PASSWORD_MIN} letters or numbers. Tap “Show” to check what you typed.`}
                hintId={hintId("password")}
                error={errors.password}
                errorId={errorId("password")}
                className="sm:col-span-2"
              >
                <PasswordInput
                  id={fieldId("password")}
                  name="password"
                  autoComplete="new-password"
                  value={values.password}
                  onChange={(e) => setValue("password", e.target.value)}
                  invalid={!!errors.password}
                  aria-describedby={describedBy(
                    hintId("password"),
                    errors.password && errorId("password"),
                  )}
                />
              </Field>
            </div>
          </>
        )}

        {step === "work" && (
          <>
            <StepHeading
              ref={headingRef}
              title="What work do you do?"
              description="This helps us show you the right jobs."
            />

            <fieldset
              className="mt-8"
              aria-describedby={describedBy(
                hintId("services"),
                errors.services && errorId("services"),
              )}
            >
              <legend className="text-[15px] font-semibold text-stone-900">
                Your services
              </legend>
              <p id={hintId("services")} className="mt-1 text-sm text-stone-500">
                Tap every type of work you do.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SERVICE_CATEGORIES.map((service) => (
                  <ServiceTile
                    key={service.slug}
                    name={service.name}
                    slug={service.slug}
                    image={service.image}
                    checked={values.services.includes(service.slug)}
                    invalid={!!errors.services}
                    onToggle={() => toggleService(service.slug)}
                  />
                ))}
              </div>
              <FieldError id={errorId("services")} message={errors.services} />
            </fieldset>

            <Field
              label="Which district do you work in?"
              htmlFor={fieldId("district")}
              error={errors.district}
              errorId={errorId("district")}
              className="mt-7"
            >
              <div className="relative">
                <select
                  id={fieldId("district")}
                  name="district"
                  value={values.district}
                  onChange={(e) => setValue("district", e.target.value)}
                  aria-invalid={!!errors.district}
                  aria-describedby={describedBy(
                    errors.district && errorId("district"),
                  )}
                  className={cn(
                    inputBase,
                    "h-13 cursor-pointer appearance-none pr-12",
                    inputState(!!errors.district),
                    !values.district && "text-stone-400",
                  )}
                >
                  <option value="" disabled>
                    Choose your district
                  </option>
                  {SRI_LANKA_DISTRICTS.map((district) => (
                    <option key={district} value={district} className="text-stone-900">
                      {district}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-stone-500"
                  aria-hidden
                />
              </div>
            </Field>

            <fieldset
              className="mt-7"
              aria-describedby={describedBy(
                errors.experience && errorId("experience"),
              )}
            >
              <legend className="text-[15px] font-semibold text-stone-900">
                How long have you done this work?
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {EXPERIENCE_OPTIONS.map((option) => (
                  <label key={option} className="cursor-pointer">
                    <input
                      type="radio"
                      name="experience"
                      value={option}
                      checked={values.experience === option}
                      onChange={() => setValue("experience", option)}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        "inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[15px] font-medium text-stone-700 ring-1 transition-colors peer-checked:bg-brand-600 peer-checked:text-white peer-checked:ring-brand-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 hover:text-brand-700 hover:ring-brand-300 peer-checked:hover:text-white",
                        errors.experience ? "ring-red-400" : "ring-stone-300",
                      )}
                    >
                      {option}
                    </span>
                  </label>
                ))}
              </div>
              <FieldError
                id={errorId("experience")}
                message={errors.experience}
              />
            </fieldset>
          </>
        )}

        {step === "identity" && (
          <>
            <StepHeading
              ref={headingRef}
              title="Confirm who you are"
              description="We check every professional's NIC, so customers can hire you with confidence."
            />

            <p className="mt-6 flex items-start gap-3 rounded-2xl bg-brand-50 p-4 text-[15px] text-brand-900 ring-1 ring-brand-100">
              <ShieldCheck
                className="mt-0.5 size-5 shrink-0 text-brand-600"
                aria-hidden
              />
              Your NIC is kept private. We only use it to check who you are.
            </p>

            <Field
              label="NIC number"
              htmlFor={fieldId("nicNumber")}
              hint="12 numbers (like 198512345678), or 9 numbers and a V (like 851234567V)."
              hintId={hintId("nicNumber")}
              error={errors.nicNumber}
              errorId={errorId("nicNumber")}
              className="mt-7"
            >
              <input
                id={fieldId("nicNumber")}
                name="nicNumber"
                type="text"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={14}
                value={values.nicNumber}
                onChange={(e) => setValue("nicNumber", e.target.value)}
                aria-invalid={!!errors.nicNumber}
                aria-describedby={describedBy(
                  hintId("nicNumber"),
                  errors.nicNumber && errorId("nicNumber"),
                )}
                className={cn(
                  inputBase,
                  "h-13 tracking-wider uppercase",
                  inputState(!!errors.nicNumber),
                )}
              />
            </Field>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <NicPhotoInput
                id={fieldId("nicFront")}
                name="nicFront"
                label="Front of your NIC"
                side="front"
                photo={photos.nicFront}
                onSelect={(file) => selectPhoto("nicFront", file)}
                onRemove={() => removePhoto("nicFront")}
                error={errors.nicFront}
              />
              <NicPhotoInput
                id={fieldId("nicBack")}
                name="nicBack"
                label="Back of your NIC"
                side="back"
                photo={photos.nicBack}
                onSelect={(file) => selectPhoto("nicBack", file)}
                onRemove={() => removePhoto("nicBack")}
                error={errors.nicBack}
              />
            </div>

            <p className="mt-4 flex items-start gap-2.5 text-sm text-stone-600">
              <Lightbulb
                className="mt-0.5 size-4 shrink-0 text-brand-600"
                aria-hidden
              />
              Tip: put your card on a table in good light, and make sure all
              the writing is clear.
            </p>
          </>
        )}

        {status === "failed" && (
          <p
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-[15px] text-red-800 ring-1 ring-red-200"
          >
            <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
            We couldn&apos;t create your account just now. Please check your
            connection and try again.
          </p>
        )}

        {step !== "role" && (
          <>
            <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button
                variant="outline"
                size="lg"
                fullWidthOnMobile
                disabled={sending}
                onClick={() => goToStep(stepIndex - 1)}
              >
                <ArrowLeft aria-hidden />
                Back
              </Button>
              <Button type="submit" size="lg" fullWidthOnMobile disabled={sending}>
                {sending ? (
                  <>
                    <LoaderCircle
                      className="motion-safe:animate-spin"
                      aria-hidden
                    />
                    Creating your account…
                  </>
                ) : isLastStep ? (
                  <>
                    Create my account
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
            {isLastStep && (
              <p className="mt-6 text-sm text-stone-500 sm:text-right">
                By creating an account, you agree to our{" "}
                <Link href={ROUTES.terms} className="underline hover:text-stone-800">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href={ROUTES.privacy} className="underline hover:text-stone-800">
                  Privacy Policy
                </Link>
                .
              </p>
            )}
          </>
        )}
      </form>
    </AuthShell>
  );
}

/* ------------------------------------------------------------------ */
/* Pieces                                                             */
/* ------------------------------------------------------------------ */

function StepHeading({
  ref,
  title,
  description,
}: {
  ref: Ref<HTMLHeadingElement>;
  title: string;
  description: string;
}) {
  return (
    <>
      <h1
        ref={ref}
        tabIndex={-1}
        className="scroll-mt-28 text-3xl font-bold tracking-tight text-balance text-stone-900 outline-none sm:text-4xl"
      >
        {title}
      </h1>
      <p className="mt-2 text-lg text-stone-600">{description}</p>
    </>
  );
}

function StepProgress({
  current,
  total,
  label,
}: {
  current: number;
  total: number;
  label: string;
}) {
  return (
    <div className="mb-8">
      <p className="flex items-center justify-between gap-4 text-sm">
        <span className="font-semibold text-brand-700">
          Step {current + 1} of {total}
        </span>
        <span className="text-stone-500">{label}</span>
      </p>
      <div aria-hidden className="mt-3 flex gap-2">
        {Array.from({ length: total }, (_, index) => (
          <span
            key={index}
            className={cn(
              "h-2 flex-1 rounded-full transition-colors duration-500",
              index <= current ? "bg-brand-600" : "bg-stone-200",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function RoleCard({
  option,
  selected,
  onChoose,
}: {
  option: RoleOption;
  selected: boolean;
  onChoose: () => void;
}) {
  const { icon: Icon, tag, title, description, cta } = option;
  const dark = option.role === "provider";

  return (
    <button
      type="button"
      onClick={onChoose}
      aria-pressed={selected}
      className={cn(
        "group relative isolate flex flex-col items-start overflow-hidden rounded-3xl p-6 text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:p-7",
        dark
          ? "bg-stone-950 text-white hover:shadow-stone-900/25"
          : "bg-stone-50 text-stone-900 hover:shadow-stone-900/10",
        selected
          ? "ring-3 ring-brand-500"
          : dark
            ? "ring-1 ring-stone-950"
            : "ring-1 ring-stone-200 hover:ring-brand-300",
      )}
    >
      <Icon
        aria-hidden
        strokeWidth={1}
        className={cn(
          "absolute -right-8 -bottom-10 -z-10 size-36 transition-transform duration-500 group-hover:scale-110",
          dark ? "text-white/6" : "text-stone-200/60",
        )}
      />
      <span
        className={cn(
          "grid size-14 place-items-center rounded-2xl transition-colors duration-300",
          dark
            ? "bg-brand-600 text-white"
            : "bg-white text-brand-600 ring-1 ring-brand-100 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600",
        )}
      >
        <Icon className="size-7" aria-hidden />
      </span>
      <span
        className={cn(
          "mt-5 text-sm font-semibold tracking-wide uppercase",
          dark ? "text-brand-300" : "text-brand-700",
        )}
      >
        {tag}
      </span>
      <span className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
        {title}
      </span>
      <span className={cn("mt-2", dark ? "text-white/75" : "text-stone-600")}>
        {description}
      </span>
      <span
        className={cn(
          "mt-6 inline-flex items-center gap-2 font-semibold",
          dark ? "text-white" : "text-brand-700",
        )}
      >
        {cta}
        <ArrowRight
          className="size-5 transition-transform group-hover:translate-x-1"
          aria-hidden
        />
      </span>
    </button>
  );
}

function ServiceTile({
  name,
  slug,
  image,
  checked,
  invalid,
  onToggle,
}: {
  name: string;
  slug: string;
  image: string;
  checked: boolean;
  invalid: boolean;
  onToggle: () => void;
}) {
  return (
    <label className="group relative cursor-pointer">
      <input
        type="checkbox"
        name="services"
        value={slug}
        checked={checked}
        onChange={onToggle}
        className="peer sr-only"
      />
      <span
        className={cn(
          "block h-full overflow-hidden rounded-2xl bg-white ring-1 transition peer-checked:bg-brand-50 peer-checked:ring-2 peer-checked:ring-brand-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 hover:ring-brand-300",
          invalid ? "ring-red-400" : "ring-stone-200",
        )}
      >
        <span className="relative block h-20 overflow-hidden bg-stone-200">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 640px) 160px, 45vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </span>
        <span className="block px-3 py-2.5 text-sm leading-snug font-semibold text-stone-900">
          {name}
        </span>
      </span>
      <span
        aria-hidden
        className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-white/90 text-transparent ring-1 ring-stone-300 transition-colors peer-checked:bg-brand-600 peer-checked:text-white peer-checked:ring-brand-600"
      >
        <Check className="size-4" strokeWidth={3} />
      </span>
    </label>
  );
}

function LoginPrompt() {
  return (
    <p className="mt-8 rounded-2xl bg-stone-50 p-4 text-center text-stone-600 ring-1 ring-stone-200">
      Already have an account?{" "}
      <Link
        href={ROUTES.login}
        className="rounded-sm font-semibold text-brand-700 hover:underline"
      >
        Log in
      </Link>
    </p>
  );
}
