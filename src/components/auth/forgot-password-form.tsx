"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, MailCheck } from "lucide-react";
import { AuthMessage } from "@/components/auth/auth-message";
import { Busy, FormAlert } from "@/components/forms/controls";
import { Button, ButtonLink } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
  Field,
  describedBy,
  inputBase,
  inputState,
} from "@/components/ui/form-field";
import { ROUTES } from "@/constants/routes";
import { useI18n } from "@/i18n/client";
import Link from "@/i18n/navigation";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/cn";
import { EMAIL_PATTERN } from "@/lib/email";
import { forgotPassword } from "@/services/account-email";

/** /forgot-password: asks for a link to choose a new password. */
export function ForgotPasswordForm() {
  const { m, L, t, locale } = useI18n();
  const x = m.auth.forgot;
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>();
  const [failure, setFailure] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim();
    const problem = !email
      ? m.register.errors.emailRequired
      : !EMAIL_PATTERN.test(email)
        ? m.register.errors.emailInvalid
        : undefined;
    setError(problem);
    setFailure(null);
    if (problem) {
      inputRef.current?.focus();
      return;
    }
    setSending(true);
    try {
      await forgotPassword(email, locale);
      setSentTo(email);
    } catch (e) {
      setFailure(e instanceof ApiError && e.status === 429 ? x.tooMany : x.failed);
    } finally {
      setSending(false);
    }
  }

  if (sentTo) {
    return (
      <AuthMessage
        icon={MailCheck}
        tone="plain"
        title={x.sentTitle}
        fitId="forgot.sent"
        actions={
          <>
            <ButtonLink href={ROUTES.login} size="lg">
              {L((m) => m.auth.back)}
            </ButtonLink>
            <Button variant="outline" size="lg" onClick={() => setSentTo(null)}>
              {L((m) => m.auth.forgot.again)}
            </Button>
          </>
        }
      >
        <p>{t((m) => m.auth.forgot.sentText, { email: sentTo })}</p>
        <p className="text-base">{x.sentHint}</p>
      </AuthMessage>
    );
  }

  return (
    <Form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={sending}
      className="mx-auto w-full max-w-md"
    >
      <h1
        data-fit="forgot.title"
        className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
      >
        {x.title}
      </h1>
      <p data-fit="forgot.intro" className="mt-2 text-lg text-stone-600">
        {x.intro}
      </p>
      <Field
        label={L((m) => m.auth.login.email, undefined, "start")}
        htmlFor={id}
        error={error}
        errorId={`${id}-error`}
        className="mt-8"
      >
        <input
          ref={inputRef}
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={m.auth.emailPlaceholder}
          onInput={() => setError(undefined)}
          aria-invalid={!!error}
          aria-describedby={describedBy(error && `${id}-error`)}
          className={cn(inputBase, "h-13", inputState(!!error))}
        />
      </Field>
      {failure && (
        <div className="mt-6">
          <FormAlert>{failure}</FormAlert>
        </div>
      )}
      <Button type="submit" size="lg" disabled={sending} className="mt-8 w-full">
        {sending ? (
          <Busy>{L((m) => m.auth.forgot.sending)}</Busy>
        ) : (
          <>
            {L((m) => m.auth.forgot.submit)}
            <ArrowRight aria-hidden />
          </>
        )}
      </Button>
      <p className="mt-6 flex justify-center">
        <Link
          href={ROUTES.login}
          className="inline-flex items-center gap-2 rounded-sm font-semibold text-brand-700 hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {L((m) => m.auth.back)}
        </Link>
      </p>
    </Form>
  );
}
