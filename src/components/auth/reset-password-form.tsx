"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CircleCheckBig, Link2Off } from "lucide-react";
import { AuthMessage } from "@/components/auth/auth-message";
import { PasswordInput } from "@/components/auth/password-input";
import { PASSWORD_MIN } from "@/components/auth/register/form";
import { Busy, FormAlert } from "@/components/forms/controls";
import { CardSkeleton } from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Field, describedBy } from "@/components/ui/form-field";
import { ROUTES } from "@/constants/routes";
import { forgetLinkSecret, useLinkSecret } from "@/hooks/use-link-secret";
import { useI18n } from "@/i18n/client";
import { ApiError } from "@/lib/api";
import { refreshSession } from "@/lib/session";
import { resetPassword } from "@/services/account-email";

/** /reset-password#secret: opened from the email, to choose a new password. */
export function ResetPasswordForm() {
  const { m, L, t, locale } = useI18n();
  const x = m.auth.reset;
  const id = useId();
  const secret = useLinkSecret();
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "over">("idle");
  const [error, setError] = useState<string>();
  const [failure, setFailure] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const password = String(new FormData(form).get("password"));
    const problem = !password
      ? m.register.errors.passwordRequired
      : password.length < PASSWORD_MIN
        ? t((m) => m.register.errors.passwordShort, { min: PASSWORD_MIN })
        : undefined;
    setError(problem);
    setFailure(null);
    if (problem || !secret) {
      form.querySelector<HTMLElement>('[name="password"]')?.focus();
      return;
    }
    setStatus("saving");
    try {
      await resetPassword({ token: secret, password, language: locale });
      forgetLinkSecret();
      setStatus("done");
      // Every login of this account has ended: if this browser had one, show that at once.
      void refreshSession();
    } catch (e) {
      if (e instanceof ApiError && e.status === 400 && e.fieldErrors.password) {
        setError(x.tooLong);
        setStatus("idle");
      } else if (e instanceof ApiError && e.status === 400) {
        setStatus("over");
      } else {
        setFailure(e instanceof ApiError && e.status === 429 ? x.tooMany : x.failed);
        setStatus("idle");
      }
    }
  }

  if (status === "done") {
    return (
      <AuthMessage
        icon={CircleCheckBig}
        tone="good"
        title={x.doneTitle}
        fitId="reset.done"
        actions={
          <ButtonLink href={ROUTES.login} size="lg">
            {L((m) => m.auth.login.submit)}
            <ArrowRight aria-hidden />
          </ButtonLink>
        }
      >
        <p>{x.doneText}</p>
      </AuthMessage>
    );
  }
  if (status === "over" || secret === "") {
    return (
      <AuthMessage
        icon={Link2Off}
        tone="bad"
        title={x.overTitle}
        fitId="reset.over"
        actions={
          <ButtonLink href={ROUTES.forgotPassword} size="lg">
            {L((m) => m.auth.reset.newLink)}
            <ArrowRight aria-hidden />
          </ButtonLink>
        }
      >
        <p>{x.overText}</p>
      </AuthMessage>
    );
  }
  // The address is only known once the page runs in the browser.
  if (secret === undefined) return <CardSkeleton className="h-80 w-full" />;

  const saving = status === "saving";
  const tooShort = t((m) => m.auth.reset.hint, { min: PASSWORD_MIN });
  return (
    <Form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={saving}
      className="mx-auto w-full max-w-md"
    >
      <h1
        data-fit="reset.title"
        className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
      >
        {x.title}
      </h1>
      <p data-fit="reset.intro" className="mt-2 text-lg text-stone-600">
        {x.intro}
      </p>
      <Field
        label={L((m) => m.auth.reset.password, undefined, "start")}
        htmlFor={id}
        hint={tooShort}
        hintId={`${id}-hint`}
        error={error}
        errorId={`${id}-error`}
        className="mt-8"
      >
        <PasswordInput
          id={id}
          name="password"
          autoComplete="new-password"
          invalid={!!error}
          onInput={() => setError(undefined)}
          aria-describedby={describedBy(`${id}-hint`, error && `${id}-error`)}
        />
      </Field>
      {failure && (
        <div className="mt-6">
          <FormAlert>{failure}</FormAlert>
        </div>
      )}
      <Button type="submit" size="lg" disabled={saving} className="mt-8 w-full">
        {saving ? (
          <Busy>{L((m) => m.common.saving)}</Busy>
        ) : (
          L((m) => m.auth.reset.submit)
        )}
      </Button>
    </Form>
  );
}
