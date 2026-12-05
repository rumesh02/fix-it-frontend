"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleAlert, LoaderCircle } from "lucide-react";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import {
  Field,
  describedBy,
  inputBase,
  inputState,
} from "@/components/ui/form-field";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/cn";
import { logIn } from "@/services/auth";

type FieldName = "email" | "password";
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginForm() {
  const id = useId();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");

  const fieldId = (name: FieldName) => `${id}-${name}`;
  const errorId = (name: FieldName) => `${id}-${name}-error`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");

    const nextErrors: Errors = {};
    if (!email) nextErrors.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(email))
      nextErrors.email = "Please check your email, like name@example.com.";
    if (!password) nextErrors.password = "Please enter your password.";

    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");
    try {
      await logIn({ email, password });
      router.push(ROUTES.profile);
    } catch {
      setStatus("failed");
    }
  }

  function clearErrorFor(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as FieldName;
    if (errors[name])
      setErrors((current) => ({ ...current, [name]: undefined }));
  }

  const sending = status === "sending";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onInput={clearErrorFor}
      noValidate
      aria-busy={sending}
      className="mx-auto w-full max-w-md"
    >
      <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
        Welcome back
      </h1>
      <p className="mt-2 text-lg text-stone-600">
        Log in to see your jobs and messages.
      </p>

      <div className="mt-8 space-y-5">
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
            aria-invalid={!!errors.email}
            aria-describedby={describedBy(errors.email && errorId("email"))}
            className={cn(inputBase, "h-13", inputState(!!errors.email))}
          />
        </Field>

        <Field
          label="Password"
          htmlFor={fieldId("password")}
          error={errors.password}
          errorId={errorId("password")}
        >
          <PasswordInput
            id={fieldId("password")}
            name="password"
            autoComplete="current-password"
            invalid={!!errors.password}
            aria-describedby={describedBy(
              errors.password && errorId("password"),
            )}
          />
        </Field>
      </div>

      {status === "failed" && (
        <p
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-[15px] text-red-800 ring-1 ring-red-200"
        >
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
          We couldn&apos;t log you in just now. Please check your connection
          and try again.
        </p>
      )}

      <Button type="submit" size="lg" disabled={sending} className="mt-8 w-full">
        {sending ? (
          <>
            <LoaderCircle className="motion-safe:animate-spin" aria-hidden />
            Logging in…
          </>
        ) : (
          <>
            Log in
            <ArrowRight aria-hidden />
          </>
        )}
      </Button>

      <p className="mt-8 rounded-2xl bg-stone-50 p-4 text-center text-stone-600 ring-1 ring-stone-200">
        New to FixIT?{" "}
        <Link
          href={ROUTES.register}
          className="rounded-sm font-semibold text-brand-700 hover:underline"
        >
          Create a free account
        </Link>
      </p>
    </form>
  );
}
