"use client";

import Link from "@/i18n/navigation";
import { useRouter } from "@/i18n/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleAlert, LoaderCircle } from "lucide-react";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
  Field,
  describedBy,
  inputBase,
  inputState,
} from "@/components/ui/form-field";
import { ROUTES } from "@/constants/routes";
import { useI18n } from "@/i18n/client";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/cn";
import { EMAIL_PATTERN } from "@/lib/email";
import { logIn } from "@/services/auth";

type FieldName = "email" | "password";
type Errors = Partial<Record<FieldName, string>>;
/** Why logging in failed: a key of the messages under auth.login. */
type Failure = "incorrect" | "suspended" | "tooMany" | "failed";

function failureOf(error: unknown): Failure {
  if (error instanceof ApiError) {
    if (error.status === 401) return "incorrect";
    if (error.status === 403) return "suspended";
    if (error.status === 429) return "tooMany";
  }
  return "failed";
}

export function LoginForm() {
  const { m, L, r } = useI18n();
  const id = useId();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [failure, setFailure] = useState<Failure | null>(null);

  const fieldId = (name: FieldName) => `${id}-${name}`;
  const errorId = (name: FieldName) => `${id}-${name}-error`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");

    const nextErrors: Errors = {};
    if (!email) nextErrors.email = m.register.errors.emailRequired;
    else if (!EMAIL_PATTERN.test(email))
      nextErrors.email = m.register.errors.emailInvalid;
    if (!password) nextErrors.password = m.register.errors.passwordRequired;

    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setFailure(null);
    setStatus("sending");
    try {
      await logIn({ email, password });
      router.push(ROUTES.profile);
    } catch (error) {
      setFailure(failureOf(error));
      setStatus("idle");
    }
  }

  function clearErrorFor(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as FieldName;
    if (errors[name])
      setErrors((current) => ({ ...current, [name]: undefined }));
  }

  const sending = status === "sending";

  return (
    <Form
      ref={formRef}
      onSubmit={handleSubmit}
      onInput={clearErrorFor}
      noValidate
      aria-busy={sending}
      className="mx-auto w-full max-w-md"
    >
      <h1
        data-fit="login.title"
        className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
      >
        {m.auth.login.title}
      </h1>
      <p data-fit="login.intro" className="mt-2 text-lg text-stone-600">
        {m.auth.login.intro}
      </p>

      <div className="mt-8 space-y-5">
        <Field
          label={L((m) => m.auth.login.email, undefined, "start")}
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
            placeholder={m.auth.emailPlaceholder}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy(errors.email && errorId("email"))}
            className={cn(inputBase, "h-13", inputState(!!errors.email))}
          />
        </Field>

        <Field
          label={L((m) => m.auth.login.password, undefined, "start")}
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
        <p className="flex justify-end">
          <Link
            href={ROUTES.forgotPassword}
            className="inline-flex rounded-sm text-[15px] font-semibold text-brand-700 hover:underline"
          >
            {L((m) => m.auth.login.forgot)}
          </Link>
        </p>
      </div>

      {failure && (
        <p
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-[15px] text-red-800 ring-1 ring-red-200"
        >
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
          {m.auth.login[failure]}
        </p>
      )}

      <Button type="submit" size="lg" disabled={sending} className="mt-8 w-full">
        {sending ? (
          <>
            <LoaderCircle className="motion-safe:animate-spin" aria-hidden />
            {L((m) => m.auth.login.sending)}
          </>
        ) : (
          <>
            {L((m) => m.auth.login.submit)}
            <ArrowRight aria-hidden />
          </>
        )}
      </Button>

      <p
        data-fit="login.newHere"
        className="mt-8 rounded-2xl bg-stone-50 p-4 text-center text-stone-600 ring-1 ring-stone-200"
      >
        {r((m) => m.auth.login.newHere, {
          link: (
            <Link
              href={ROUTES.register}
              className="rounded-sm font-semibold text-brand-700 hover:underline"
            >
              {m.auth.login.createAccount}
            </Link>
          ),
        })}
      </p>
    </Form>
  );
}
