import type { ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { useI18n } from "@/i18n/client";

export const inputBase =
  "w-full rounded-xl border bg-white px-4 text-base text-stone-900 shadow-sm shadow-stone-900/5 transition-colors outline-none placeholder:text-stone-400 focus:ring-4";

export const inputState = (invalid: boolean) =>
  invalid
    ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
    : "border-stone-300 hover:border-stone-400 focus:border-brand-500 focus:ring-brand-500/15";

/** Joins ids for aria-describedby, skipping empty ones. */
export function describedBy(...ids: Array<string | false | undefined>) {
  return ids.filter(Boolean).join(" ") || undefined;
}

/** Label, optional hint, the input itself and its error message. */
export function Field({
  label,
  htmlFor,
  optional,
  hint,
  hintId,
  error,
  errorId,
  aside,
  fitId,
  className,
  children,
}: {
  /** Pass a StableLabel (L) so the label keeps its size in both languages. */
  label: ReactNode;
  htmlFor: string;
  optional?: boolean;
  /** Short help shown under the label. Pass the same hintId to the input's aria-describedby. */
  hint?: ReactNode;
  hintId?: string;
  error?: string;
  errorId: string;
  aside?: ReactNode;
  /** data-fit id prefix: keeps the hint one height in both languages. */
  fitId?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label
          htmlFor={htmlFor}
          // The same line height as a StableLabel, so the row's baseline (and the aside on it)
          // sits at the same place in both languages.
          className="text-[15px] leading-[1.65] font-semibold text-stone-900"
        >
          {label}
          {optional && <OptionalMark />}
        </label>
        {aside}
      </div>
      {hint && (
        <p
          id={hintId}
          data-fit={fitId && `${fitId}.hint`}
          className="-mt-1 mb-2 text-sm text-stone-500"
        >
          {hint}
        </p>
      )}
      {children}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

/** "(optional)" after a label, in both languages' size. */
export function OptionalMark() {
  const { L } = useI18n();
  return (
    <span className="ml-1.5 inline-block align-top font-normal text-stone-500">
      {L((m) => m.common.optional, undefined, "start")}
    </span>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-red-700">
      <CircleAlert className="size-4 shrink-0" aria-hidden />
      {message}
    </p>
  );
}
