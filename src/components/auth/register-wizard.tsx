"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentType,
  type FormEvent,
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
  STEP_LABELS,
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
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/cn";
import { signUp } from "@/services/auth";
import type { UserRole } from "@/types/auth";

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

const STEP_SCREENS: Record<
  Exclude<Step, "role">,
  {
    title: string;
    description: string;
    Fields: ComponentType<{ form: RegisterForm }>;
  }
> = {
  customerDetails: {
    title: "Tell us about yourself",
    description: "Just a few details, then your location.",
    Fields: CustomerDetailsStep,
  },
  customerLocation: {
    title: "Where are you?",
    description: "This helps us find professionals near you.",
    Fields: CustomerLocationStep,
  },
  providerDetails: {
    title: "Tell us about yourself",
    description: "Let's start with the basics.",
    Fields: ProviderDetailsStep,
  },
  providerLocation: {
    title: "Where do you work?",
    description: "We'll show you jobs in the districts you choose.",
    Fields: ProviderLocationStep,
  },
  providerWork: {
    title: "What work do you do?",
    description: "This helps us show you the right jobs.",
    Fields: ProviderWorkStep,
  },
  providerDocuments: {
    title: "Add your documents",
    description:
      "We check every professional, so customers can hire you with confidence.",
    Fields: ProviderDocumentsStep,
  },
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

/* ------------------------------------------------------------------ */
/* Wizard                                                             */
/* ------------------------------------------------------------------ */

/**
 * Sign up, one short step at a time. Both roles start by choosing how they'll
 * use FixIT; the steps after that are listed in STEPS. This component runs the
 * steps, and the fields themselves live in ./register.
 */
export function RegisterWizard() {
  const id = useId();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const signedUp = useRef(false);

  const [role, setRole] = useState<UserRole | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [values, setValues] = useState<Values>(EMPTY_VALUES);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");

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
      setRole(null);
      setStepIndex(0);
      setValues(EMPTY_VALUES);
      setStatus("idle");
    };
  }, []);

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

    const nextErrors = validateStep(step, values);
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
      await signUp(toSignUpInput(role, values));
      if (values.photo) URL.revokeObjectURL(values.photo.previewUrl);
      signedUp.current = true;
      router.push(ROUTES.profile);
    } catch {
      setStatus("failed");
    }
  }

  const screen = step === "role" ? null : STEP_SCREENS[step];
  const aside = ASIDES[role ?? "start"];

  return (
    <AuthShell aside={<AuthAside {...aside} />}>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-busy={sending}
      >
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

        {screen && (
          <>
            <StepProgress
              current={stepIndex}
              total={steps.length}
              label={STEP_LABELS[step]}
            />
            <StepHeading
              ref={headingRef}
              title={screen.title}
              description={screen.description}
            />
            <screen.Fields form={form} />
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
