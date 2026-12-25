"use client";

import Link from "@/i18n/navigation";
import { useRouter } from "@/i18n/navigation";
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentType,
  type FormEvent,
  type ReactNode,
  type Ref,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  HardHat,
  House,
  LoaderCircle,
  type LucideIcon,
} from "lucide-react";
import { AuthAside, AuthShell } from "@/components/auth/auth-shell";
import {
  CustomerDetailsStep,
  CustomerLocationStep,
} from "@/components/auth/register/customer-steps";
import {
  EMPTY_VALUES,
  STEPS,
  toSignUpInput,
  validateStep,
  type Errors,
  type FieldName,
  type RegisterForm,
  type Step,
  type Values,
} from "@/components/auth/register/form";
import {
  ProviderDetailsStep,
  ProviderDocumentsStep,
  ProviderLocationStep,
  ProviderWorkStep,
} from "@/components/auth/register/provider-steps";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { ROUTES } from "@/constants/routes";
import { useI18n } from "@/i18n/client";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/cn";
import { signUp } from "@/services/auth";
import type { UserRole } from "@/types/auth";

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

/* Each screen's title and description are in m.register.screens[step]. */
const STEP_FIELDS: Record<
  Exclude<Step, "role">,
  ComponentType<{ form: RegisterForm }>
> = {
  customerDetails: CustomerDetailsStep,
  customerLocation: CustomerLocationStep,
  providerDetails: ProviderDetailsStep,
  providerLocation: ProviderLocationStep,
  providerWork: ProviderWorkStep,
  providerDocuments: ProviderDocumentsStep,
};

/* Each role card's texts are in m.register.roles[role]. */
const ROLE_OPTIONS: { role: UserRole; icon: LucideIcon }[] = [
  { role: "customer", icon: House },
  { role: "provider", icon: HardHat },
];

/* The photo panel's texts are in m.register.asides[key]. */
const ASIDE_IMAGES = {
  start: "/images/hero.jpg",
  customer: "/images/service-plumbing.jpeg",
  provider: "/images/service-carpentry.jpg",
};

/* ------------------------------------------------------------------ */
/* Wizard                                                             */
/* ------------------------------------------------------------------ */

/**
 * Sign up, one short step at a time. Both roles start by choosing how they'll
 * use FixIT; the steps after that are listed in STEPS. This component runs the
 * steps, and the fields themselves live in ./register.
 */
export function RegisterWizard({
  initialRole = null,
}: {
  /** Starts on this role's first step; "Back" still leads to choosing the role. */
  initialRole?: UserRole | null;
}) {
  const { m, L, r, locale } = useI18n();
  const id = useId();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const signedUp = useRef(false);

  const [role, setRole] = useState<UserRole | null>(initialRole);
  const [stepIndex, setStepIndex] = useState(initialRole ? 1 : 0);
  const [values, setValues] = useState<Values>(EMPTY_VALUES);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "failed" | "tooMany"
  >("idle");

  const steps = role ? STEPS[role] : (["role"] as Step[]);
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;
  const sending = status === "sending";

  // Next.js hides this page after navigating away instead of unmounting it.
  // That keeps a half-finished form, but once the account exists the password
  // and documents must not stay behind.
  useLayoutEffect(() => {
    return () => {
      if (!signedUp.current) return;
      signedUp.current = false;
      setRole(initialRole);
      setStepIndex(initialRole ? 1 : 0);
      setValues(EMPTY_VALUES);
      setStatus("idle");
    };
  }, [initialRole]);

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

  const form: RegisterForm = {
    values,
    errors,
    update(changes) {
      setValues((current) => ({ ...current, ...changes }));
      setErrors((current) => {
        // Messages are worded for a person or a company, so start afresh.
        if ("providerType" in changes) return {};
        const next = { ...current };
        for (const name of Object.keys(changes)) delete next[name as FieldName];
        return next;
      });
    },
    setError(name, message) {
      setErrors((current) => ({ ...current, [name]: message }));
    },
    fieldId: (name) => `${id}-${name}`,
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!role || step === "role") return;

    const nextErrors = validateStep(step, values, m);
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

    setStatus("sending");
    try {
      await signUp(toSignUpInput(role, values), locale);
      if (values.photo) URL.revokeObjectURL(values.photo.previewUrl);
      signedUp.current = true;
      router.push(ROUTES.profile);
    } catch (error) {
      if (error instanceof ApiError && error.fieldErrors.email) {
        // Back to the step with the email address, which is each role's first.
        goToStep(1);
        setErrors({
          email:
            error.status === 409
              ? m.register.errors.emailTaken
              : m.register.errors.emailInvalid,
        });
        return;
      }
      setStatus(
        error instanceof ApiError && error.status === 429 ? "tooMany" : "failed",
      );
    }
  }

  const asideKey = role ?? "start";
  const aside = m.register.asides[asideKey];
  const Fields = step === "role" ? null : STEP_FIELDS[step];

  return (
    <AuthShell
      aside={
        <AuthAside
          image={ASIDE_IMAGES[asideKey]}
          fitId={`register.aside.${asideKey}`}
          eyebrow={aside.eyebrow}
          title={aside.title}
          points={aside.points}
        />
      }
    >
      <Form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-busy={sending}
      >
        {step === "role" && (
          <>
            <StepHeading
              ref={headingRef}
              fitId="register.join"
              title={m.register.joinTitle}
              description={m.register.joinText}
            />
            <div className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2">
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

        {Fields && step !== "role" && (
          <>
            <StepProgress
              current={stepIndex}
              total={steps.length}
              label={L((m) => m.register.steps[step], undefined, "end")}
            />
            <StepHeading
              ref={headingRef}
              fitId={`register.${step}`}
              title={m.register.screens[step].title}
              description={m.register.screens[step].description}
            />
            <Fields form={form} />
          </>
        )}

        {(status === "failed" || status === "tooMany") && (
          <p
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-[15px] text-red-800 ring-1 ring-red-200"
          >
            <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
            {m.register[status]}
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
                {L((m) => m.common.back)}
              </Button>
              <Button type="submit" size="lg" fullWidthOnMobile disabled={sending}>
                {sending ? (
                  <>
                    <LoaderCircle
                      className="motion-safe:animate-spin"
                      aria-hidden
                    />
                    {L((m) => m.register.creating)}
                  </>
                ) : isLastStep ? (
                  <>
                    {L((m) => m.register.create)}
                    <Check aria-hidden />
                  </>
                ) : (
                  <>
                    {L((m) => m.register.continue)}
                    <ArrowRight aria-hidden />
                  </>
                )}
              </Button>
            </div>
            {isLastStep && (
              <p data-fit="register.agree" className="mt-6 text-sm text-stone-500 sm:text-right">
                {r((m) => m.register.agree, {
                  terms: (
                    <Link href={ROUTES.terms} className="underline hover:text-stone-800">
                      {m.register.terms}
                    </Link>
                  ),
                  privacy: (
                    <Link href={ROUTES.privacy} className="underline hover:text-stone-800">
                      {m.register.privacy}
                    </Link>
                  ),
                })}
              </p>
            )}
          </>
        )}
      </Form>
    </AuthShell>
  );
}

/* ------------------------------------------------------------------ */
/* Pieces                                                             */
/* ------------------------------------------------------------------ */

function StepHeading({
  ref,
  fitId,
  title,
  description,
}: {
  ref: Ref<HTMLHeadingElement>;
  fitId: string;
  title: string;
  description: string;
}) {
  return (
    <>
      <h1
        ref={ref}
        tabIndex={-1}
        data-fit={`${fitId}.title`}
        className="scroll-mt-28 text-3xl font-bold tracking-tight text-balance text-stone-900 outline-none sm:text-4xl"
      >
        {title}
      </h1>
      <p data-fit={`${fitId}.text`} className="mt-2 text-lg text-stone-600">
        {description}
      </p>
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
  label: ReactNode;
}) {
  const { L } = useI18n();
  return (
    <div className="mb-8">
      <p className="flex items-center justify-between gap-4 text-sm">
        <span className="font-semibold text-brand-700">
          {L((m) => m.register.stepOf, { current: current + 1, total }, "start")}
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
  option: (typeof ROLE_OPTIONS)[number];
  selected: boolean;
  onChoose: () => void;
}) {
  const { m, L } = useI18n();
  const { icon: Icon, role } = option;
  const { title, description } = m.register.roles[role];
  const dark = role === "provider";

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
        {L((m) => m.register.roles[role].tag, undefined, "start")}
      </span>
      <span
        data-fit="register.role.title"
        className="mt-1 self-stretch text-xl font-bold tracking-tight sm:text-2xl"
      >
        {title}
      </span>
      <span
        data-fit="register.role.text"
        className={cn("mt-2 self-stretch", dark ? "text-white/75" : "text-stone-600")}
      >
        {description}
      </span>
      <span
        className={cn(
          "mt-6 inline-flex items-center gap-2 font-semibold",
          dark ? "text-white" : "text-brand-700",
        )}
      >
        {L((m) => m.register.roles[role].cta, undefined, "start")}
        <ArrowRight
          className="size-5 transition-transform group-hover:translate-x-1"
          aria-hidden
        />
      </span>
    </button>
  );
}

function LoginPrompt() {
  const { m, r } = useI18n();
  return (
    <p
      data-fit="register.haveAccount"
      className="mt-8 rounded-2xl bg-stone-50 p-4 text-center text-stone-600 ring-1 ring-stone-200"
    >
      {r((m) => m.register.haveAccount, {
        link: (
          <Link
            href={ROUTES.login}
            className="rounded-sm font-semibold text-brand-700 hover:underline"
          >
            {m.nav.logIn}
          </Link>
        ),
      })}
    </p>
  );
}
