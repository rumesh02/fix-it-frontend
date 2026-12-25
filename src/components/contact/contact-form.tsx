"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CircleAlert, CircleCheckBig, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
  Field,
  FieldError,
  inputBase,
  inputState,
} from "@/components/ui/form-field";
import { useI18n } from "@/i18n/client";
import type { Messages } from "@/i18n/messages";
import { fmt } from "@/i18n/format";
import { cn } from "@/lib/cn";
import {
  CONTACT_TOPICS,
  sendContactMessage,
  type ContactMessage,
  type ContactTopic,
} from "@/services/contact";

const MESSAGE_MIN = 20;
const MESSAGE_MAX = 2000;

type FieldName = "name" | "email" | "phone" | "topic" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

function validate(values: Record<FieldName, string>, m: Messages): Errors {
  const e = m.contact.form.errors;
  const errors: Errors = {};
  if (values.name.length < 2) errors.name = e.name;
  if (!values.email) errors.email = e.email;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = e.emailInvalid;
  if (values.phone && !/^\+?[\d\s-]{9,16}$/.test(values.phone))
    errors.phone = e.phone;
  if (!values.topic) errors.topic = e.topic;
  if (values.message.length < MESSAGE_MIN)
    errors.message = fmt(e.message, { min: MESSAGE_MIN });
  return errors;
}

/** Contact form. Validates in the browser, then sends to the API. */
export function ContactForm() {
  const { m, L, t, r } = useI18n();
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [messageLength, setMessageLength] = useState(0);
  const [sentTo, setSentTo] = useState({ name: "", email: "" });

  const fieldId = (name: FieldName) => `${id}-${name}`;
  const errorId = (name: FieldName) => `${id}-${name}-error`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      topic: String(data.get("topic") ?? ""),
      message: String(data.get("message") ?? "").trim(),
    };

    const nextErrors = validate(values, m);
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstInvalid) {
      // Move focus to the first problem so keyboard and screen reader users find it.
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");
    try {
      const message: ContactMessage = {
        name: values.name,
        email: values.email,
        phone: values.phone || undefined,
        topic: values.topic as ContactTopic,
        message: values.message,
      };
      await sendContactMessage(message);
      setSentTo({ name: values.name, email: values.email });
      setStatus("sent");
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus("failed");
    }
  }

  /** Hide a field's error as soon as the user starts correcting it. */
  function clearErrorFor(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as FieldName;
    if (errors[name])
      setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function startOver() {
    setStatus("idle");
    setErrors({});
    setMessageLength(0);
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center px-2 py-10 text-center sm:py-16">
        <span className="grid size-16 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
          <CircleCheckBig className="size-8" aria-hidden />
        </span>
        <h2
          ref={successRef}
          tabIndex={-1}
          className="mt-6 text-2xl font-bold tracking-tight text-balance text-stone-900 outline-none"
        >
          {t((m) => m.contact.form.thanks, { name: sentTo.name.split(" ")[0] })}
        </h2>
        <p className="mt-3 max-w-md leading-relaxed text-stone-600">
          {r((m) => m.contact.form.replyTo, {
            email: <span className="font-semibold text-stone-900">{sentTo.email}</span>,
          })}
        </p>
        <Button
          variant="outline"
          size="lg"
          className="mt-8"
          onClick={startOver}
        >
          {L((m) => m.contact.form.another)}
        </Button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <Form
      ref={formRef}
      onSubmit={handleSubmit}
      onInput={clearErrorFor}
      noValidate
      aria-busy={sending}
    >
      <h2 data-fit="contact.form.title" className="text-2xl font-bold tracking-tight text-stone-900">
        {m.contact.form.title}
      </h2>
      <p data-fit="contact.form.intro" className="mt-2 mb-8 text-stone-600">
        {m.contact.form.intro}
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label={L((m) => m.contact.form.name, undefined, "start")}
          htmlFor={fieldId("name")}
          error={errors.name}
          errorId={errorId("name")}
        >
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className={cn(inputBase, "h-12", inputState(!!errors.name))}
          />
        </Field>

        <Field
          label={L((m) => m.contact.form.email, undefined, "start")}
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
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className={cn(inputBase, "h-12", inputState(!!errors.email))}
          />
        </Field>

        <Field
          label={L((m) => m.contact.form.phone, undefined, "start")}
          optional
          htmlFor={fieldId("phone")}
          error={errors.phone}
          errorId={errorId("phone")}
          className="sm:col-span-2"
        >
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="077 123 4567"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? errorId("phone") : undefined}
            className={cn(inputBase, "h-12", inputState(!!errors.phone))}
          />
        </Field>
      </div>

      {/* Topic */}
      <fieldset
        className="mt-6"
        aria-describedby={errors.topic ? errorId("topic") : undefined}
      >
        <legend className="text-[15px] font-semibold text-stone-900">
          {L((m) => m.contact.form.topic, undefined, "start")}
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {CONTACT_TOPICS.map((topic) => (
            <label key={topic} className="cursor-pointer">
              <input
                type="radio"
                name="topic"
                value={topic}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-stone-700 ring-1 transition-colors peer-checked:bg-brand-600 peer-checked:text-white peer-checked:ring-brand-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 hover:text-brand-700 hover:ring-brand-300 peer-checked:hover:text-white",
                  errors.topic ? "ring-red-400" : "ring-stone-300",
                )}
              >
                {L((m) => m.contact.form.topics[topic])}
              </span>
            </label>
          ))}
        </div>
        <FieldError id={errorId("topic")} message={errors.topic} />
      </fieldset>

      {/* Message */}
      <Field
        label={L((m) => m.contact.form.message, undefined, "start")}
        htmlFor={fieldId("message")}
        error={errors.message}
        errorId={errorId("message")}
        className="mt-6"
        aside={
          <span
            className={cn(
              "text-xs tabular-nums",
              messageLength >= MESSAGE_MAX ? "text-red-600" : "text-stone-500",
            )}
          >
            {messageLength}/{MESSAGE_MAX}
          </span>
        }
      >
        <textarea
          id={fieldId("message")}
          name="message"
          rows={6}
          maxLength={MESSAGE_MAX}
          placeholder={m.contact.form.messagePlaceholder}
          onChange={(event) => setMessageLength(event.target.value.length)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? errorId("message") : undefined}
          className={cn(
            inputBase,
            "block resize-y py-3 leading-relaxed",
            inputState(!!errors.message),
          )}
        />
      </Field>

      {status === "failed" && (
        <p
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-[15px] text-red-800 ring-1 ring-red-200"
        >
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
          {m.contact.form.failed}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p data-fit="contact.form.privacy" className="text-sm text-stone-500 sm:flex-1">
          {m.contact.form.privacy}
        </p>
        <Button type="submit" size="lg" disabled={sending} fullWidthOnMobile>
          {sending ? (
            <>
              <LoaderCircle className="motion-safe:animate-spin" aria-hidden />
              {L((m) => m.contact.form.sending)}
            </>
          ) : (
            <>
              {L((m) => m.contact.form.send)}
              <Send aria-hidden />
            </>
          )}
        </Button>
      </div>
    </Form>
  );
}

