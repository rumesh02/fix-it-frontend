"use client";

import { useId, useState, type FormEvent } from "react";
import { CircleCheckBig, Mail } from "lucide-react";
import { PasswordInput } from "@/components/auth/password-input";
import { Busy, FormAlert } from "@/components/forms/controls";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
  Field,
  describedBy,
  inputBase,
  inputState,
} from "@/components/ui/form-field";
import { useI18n } from "@/i18n/client";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/cn";
import { EMAIL_PATTERN } from "@/lib/email";
import { refreshSession } from "@/lib/session";
import { changeEmail, sendConfirmation } from "@/services/account-email";
import type { Me } from "@/types/auth";

/**
 * Asks a customer to open the link that confirms their email address, sends it again, and lets them correct a
 * mistyped address. `onChange` gets their account after a correction.
 */
export function ConfirmEmailCard({
  me,
  onChange,
  title,
}: {
  me: Me;
  onChange: (me: Me) => void;
  title?: string;
}) {
  const { m, L, t, locale } = useI18n();
  const x = m.auth.confirmCard;
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [changing, setChanging] = useState(false);

  async function resend() {
    setBusy(true);
    setFailure(null);
    setSentTo(null);
    try {
      await sendConfirmation(locale);
      setSentTo(me.email);
    } catch (error) {
      // 409: they confirmed it a moment ago, somewhere else.
      if (error instanceof ApiError && error.status === 409)
        onChange({ ...me, emailVerified: true });
      else
        setFailure(
          error instanceof ApiError && error.status === 429 ? x.tooMany : x.failed,
        );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-3xl bg-white p-6 ring-1 ring-brand-200 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
          <Mail className="size-6" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold tracking-tight text-stone-900">
            {title ?? x.title}
          </h2>
          <p className="mt-2 break-words text-stone-700">
            {t((m) => m.auth.confirmCard.text, { email: me.email })}
          </p>
          <p className="mt-1 text-[15px] text-stone-500">{x.hint}</p>

          {sentTo && (
            <p
              role="status"
              className="mt-4 flex items-start gap-3 rounded-xl bg-emerald-50 p-4 text-[15px] text-emerald-800 ring-1 ring-emerald-200"
            >
              <CircleCheckBig className="mt-0.5 size-5 shrink-0" aria-hidden />
              <span className="min-w-0 break-words">
                {t((m) => m.auth.confirmCard.sent, { email: sentTo })}
              </span>
            </p>
          )}
          {failure && (
            <div className="mt-4">
              <FormAlert>{failure}</FormAlert>
            </div>
          )}

          {changing ? (
            <ChangeEmailForm
              current={me.email}
              onCancel={() => setChanging(false)}
              onDone={(changed) => {
                setChanging(false);
                setFailure(null);
                setSentTo(changed.email);
                onChange(changed);
              }}
            />
          ) : (
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button onClick={resend} disabled={busy}>
                {busy ? (
                  <Busy>{L((m) => m.auth.forgot.sending)}</Busy>
                ) : (
                  L((m) => m.auth.confirmCard.resend)
                )}
              </Button>
              <button
                type="button"
                onClick={() => setChanging(true)}
                className="rounded-sm font-semibold text-brand-700 hover:underline"
              >
                {L((m) => m.auth.confirmCard.wrong)}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

type FieldName = "email" | "password";

function ChangeEmailForm({
  current,
  onCancel,
  onDone,
}: {
  current: string;
  onCancel: () => void;
  onDone: (me: Me) => void;
}) {
  const { m, L, locale } = useI18n();
  const x = m.auth.confirmCard;
  const id = useId();
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    const next: typeof errors = {};
    if (!email) next.email = m.register.errors.emailRequired;
    else if (!EMAIL_PATTERN.test(email))
      next.email = m.register.errors.emailInvalid;
    if (!password) next.password = m.register.errors.passwordRequired;
    setErrors(next);
    setFailure(null);
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setBusy(true);
    try {
      const me = await changeEmail({ email, password, language: locale });
      // The header and profile show the address from the session.
      void refreshSession();
      onDone(me);
    } catch (error) {
      if (error instanceof ApiError && error.fieldErrors.password)
        setErrors({ password: x.wrongPassword });
      else if (error instanceof ApiError && error.fieldErrors.email)
        setErrors({ email: error.status === 409 ? x.taken : m.register.errors.emailInvalid });
      else
        setFailure(
          error instanceof ApiError && error.status === 429 ? x.tooMany : x.failed,
        );
      setBusy(false);
    }
  }

  const clear = (name: FieldName) => () =>
    setErrors((e) => ({ ...e, [name]: undefined }));

  return (
    <Form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={busy}
      className="mt-6 max-w-md space-y-4 border-t border-stone-100 pt-6"
    >
      <h3 className="font-bold text-stone-900">{x.changeTitle}</h3>
      <Field
        label={L((m) => m.auth.confirmCard.newEmail, undefined, "start")}
        htmlFor={`${id}-email`}
        error={errors.email}
        errorId={`${id}-email-error`}
      >
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          defaultValue={current}
          onInput={clear("email")}
          aria-invalid={!!errors.email}
          aria-describedby={describedBy(errors.email && `${id}-email-error`)}
          className={cn(inputBase, "h-13", inputState(!!errors.email))}
        />
      </Field>
      <Field
        label={L((m) => m.auth.confirmCard.password, undefined, "start")}
        htmlFor={`${id}-password`}
        error={errors.password}
        errorId={`${id}-password-error`}
      >
        <PasswordInput
          id={`${id}-password`}
          name="password"
          autoComplete="current-password"
          invalid={!!errors.password}
          onInput={clear("password")}
          aria-describedby={describedBy(
            errors.password && `${id}-password-error`,
          )}
        />
      </Field>
      {failure && <FormAlert>{failure}</FormAlert>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={busy}>
          {busy ? (
            <Busy>{L((m) => m.common.saving)}</Busy>
          ) : (
            L((m) => m.auth.confirmCard.save)
          )}
        </Button>
        <Button variant="outline" onClick={onCancel} disabled={busy}>
          {L((m) => m.common.cancel)}
        </Button>
      </div>
    </Form>
  );
}
