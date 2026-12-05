import type { ReactNode } from "react";
import { CircleAlert } from "lucide-react";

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
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  /** Short help shown under the label. Pass the same hintId to the input's aria-describedby. */
  hint?: ReactNode;
  hintId?: string;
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
      {hint && (
        <p id={hintId} className="-mt-1 mb-2 text-sm text-stone-500">
          {hint}
        </p>
      )}
      {children}
      <FieldError id={errorId} message={error} />
    </div>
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
