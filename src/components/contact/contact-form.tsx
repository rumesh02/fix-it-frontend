"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CircleAlert, CircleCheckBig, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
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

function validate(values: Record<FieldName, string>): Errors {
  const errors: Errors = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!values.email) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Please enter a valid email address, like name@example.com.";
  if (values.phone && !/^\+?[\d\s-]{9,16}$/.test(values.phone))
    errors.phone = "Please enter a valid phone number, like 077 123 4567.";
  if (!values.topic) errors.topic = "Please choose what your message is about.";
  if (values.message.length < MESSAGE_MIN)
    errors.message = `Please tell us a little more (at least ${MESSAGE_MIN} characters).`;
  return errors;
}

const inputBase =
  "w-full rounded-xl border bg-white px-4 text-base text-stone-900 shadow-sm shadow-stone-900/5 transition-colors outline-none placeholder:text-stone-400 focus:ring-4";
const inputState = (invalid: boolean) =>
  invalid
    ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
    : "border-stone-300 hover:border-stone-400 focus:border-brand-500 focus:ring-brand-500/15";

/** Contact form. Validates in the browser, then sends to the API. */
export function ContactForm() {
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

    const nextErrors = validate(values);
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
          Thanks, {sentTo.name.split(" ")[0]}. Your message is on its way.
        </h2>
        <p className="mt-3 max-w-md leading-relaxed text-stone-600">
          Our team will reply to{" "}
          <span className="font-semibold text-stone-900">{sentTo.email}</span>.
        </p>
        <Button
          variant="outline"
          size="lg"
          className="mt-8"
          onClick={startOver}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onInput={clearErrorFor}
      noValidate
      aria-busy={sending}
    >
      <h2 className="text-2xl font-bold tracking-tight text-stone-900">
        Send us a message
      </h2>
      <p className="mt-2 mb-8 text-stone-600">
        Fields are required unless marked optional.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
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
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className={cn(inputBase, "h-12", inputState(!!errors.email))}
          />
        </Field>

        <Field
          label="Phone number"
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
          What&apos;s this about?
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
                {topic}
              </span>
            </label>
          ))}
        </div>
        <FieldError id={errorId("topic")} message={errors.topic} />
      </fieldset>

      {/* Message */}
      <Field
        label="Your message"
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
          placeholder="How can we help? If it's about a job, tell us what's happening."
          onChange={(event) => setMessageLength(event.target.value.length)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? errorId("message") : undefined}
          className={cn(
            inputBase,
            "resize-y py-3 leading-relaxed",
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
          We couldn&apos;t send your message just now. Please check your
          connection and try again.
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone-500">
          We only use your details to reply to you.
        </p>
        <Button type="submit" size="lg" disabled={sending} fullWidthOnMobile>
          {sending ? (
            <>
              <LoaderCircle className="motion-safe:animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send message
              <Send aria-hidden />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  optional,
  error,
  errorId,
  aside,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  error?: string;
  errorId: string;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label
          htmlFor={htmlFor}
          className="text-[15px] font-semibold text-stone-900"
        >
          {label}
          {optional && (
            <span className="ml-1.5 font-normal text-stone-500">
              (optional)
            </span>
          )}
        </label>
        {aside}
      </div>
      {children}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-red-700">
      <CircleAlert className="size-4 shrink-0" aria-hidden />
      {message}
    </p>
  );
}
