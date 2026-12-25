"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { Check, ChevronDown, CircleAlert, LoaderCircle } from "lucide-react";
import {
  Field,
  FieldError,
  describedBy,
  inputBase,
  inputState,
  OptionalMark,
} from "@/components/ui/form-field";
import { buttonStyles } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

/*
 * Form controls for the profile pages. They look like the sign-up form's,
 * but take a value, an onChange and an error directly.
 */

type BaseProps = {
  /** Usually a StableLabel: `L((m) => m.jobs.form.title, undefined, "start")`. */
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  className?: string;
};

function useControlIds(hasHint: boolean, error?: string) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  return {
    id,
    hintId,
    errorId,
    describedBy: describedBy(hasHint && hintId, error && errorId),
  };
}

export function TextInput({
  label,
  hint,
  error,
  optional,
  className,
  value,
  onChange,
  ...inputProps
}: BaseProps & {
  value: string;
  onChange: (value: string) => void;
} & Omit<ComponentProps<"input">, "value" | "onChange" | "className">) {
  const ids = useControlIds(!!hint, error);
  return (
    <Field
      label={label}
      htmlFor={ids.id}
      optional={optional}
      hint={hint}
      hintId={ids.hintId}
      error={error}
      errorId={ids.errorId}
      className={className}
    >
      <input
        type="text"
        {...inputProps}
        id={ids.id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-required={!optional}
        aria-invalid={!!error}
        aria-describedby={ids.describedBy}
        className={cn(inputBase, "h-13", inputState(!!error))}
      />
    </Field>
  );
}

export function TextArea({
  label,
  hint,
  error,
  optional,
  className,
  value,
  onChange,
  rows = 4,
  ...textareaProps
}: BaseProps & {
  value: string;
  onChange: (value: string) => void;
} & Omit<ComponentProps<"textarea">, "value" | "onChange" | "className">) {
  const ids = useControlIds(!!hint, error);
  return (
    <Field
      label={label}
      htmlFor={ids.id}
      optional={optional}
      hint={hint}
      hintId={ids.hintId}
      error={error}
      errorId={ids.errorId}
      className={className}
    >
      <textarea
        {...textareaProps}
        id={ids.id}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-required={!optional}
        aria-invalid={!!error}
        aria-describedby={ids.describedBy}
        className={cn(
          inputBase,
          "block min-h-20 resize-y py-3",
          inputState(!!error),
        )}
      />
    </Field>
  );
}

export type SelectOption = { value: string; label: string };

export function SelectInput({
  label,
  hint,
  error,
  optional,
  className,
  value,
  onChange,
  options,
  placeholder,
}: BaseProps & {
  value: string;
  onChange: (value: string) => void;
  options: (string | SelectOption)[];
  placeholder?: string;
}) {
  const ids = useControlIds(!!hint, error);
  const { m } = useI18n();
  return (
    <Field
      label={label}
      htmlFor={ids.id}
      optional={optional}
      hint={hint}
      hintId={ids.hintId}
      error={error}
      errorId={ids.errorId}
      className={className}
    >
      <div className="relative">
        <select
          id={ids.id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-required={!optional}
          aria-invalid={!!error}
          aria-describedby={ids.describedBy}
          className={cn(
            inputBase,
            "h-13 cursor-pointer appearance-none pr-12",
            value ? "text-stone-900" : "text-stone-500",
            inputState(!!error),
          )}
        >
          <option value="">{placeholder ?? m.common.choose}</option>
          {options.map((option) => {
            const { value: v, label: l } =
              typeof option === "string"
                ? { value: option, label: option }
                : option;
            return (
              <option key={v} value={v} className="text-stone-900">
                {l}
              </option>
            );
          })}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-stone-500"
          aria-hidden
        />
      </div>
    </Field>
  );
}

/** A titled group of choices with a hint and an error, like a Field. */
export function Choices({
  label,
  hint,
  error,
  optional,
  className,
  children,
}: BaseProps & { children: ReactNode }) {
  const ids = useControlIds(!!hint, error);
  return (
    <fieldset
      className={cn("min-w-0", className)}
      aria-describedby={ids.describedBy}
    >
      <legend className="text-[15px] font-semibold text-stone-900">
        {label}
        {optional && <OptionalMark />}
      </legend>
      {hint && (
        <p id={ids.hintId} className="mt-1 text-sm text-stone-500">
          {hint}
        </p>
      )}
      <div className="mt-3">{children}</div>
      <FieldError id={ids.errorId} message={error} />
    </fieldset>
  );
}

/** A pill-shaped radio button or checkbox (same look as the sign-up form's). */
export function ChipToggle({
  type,
  name,
  label,
  value,
  checked,
  invalid,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  /** What the chip shows, usually a StableLabel. */
  label: ReactNode;
  /** The input's value; the label when that is plain text. */
  value?: string;
  checked: boolean;
  invalid?: boolean;
  onChange: () => void;
}) {
  return (
    <label className="relative cursor-pointer">
      <input
        type={type}
        name={name}
        value={value ?? (typeof label === "string" ? label : undefined)}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className={cn(
          "inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white px-4 text-[15px] font-medium text-stone-700 ring-1 transition-colors peer-checked:bg-brand-600 peer-checked:text-white peer-checked:ring-brand-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 hover:text-brand-700 hover:ring-brand-300 peer-checked:hover:text-white",
          invalid ? "ring-red-400" : "ring-stone-300",
        )}
      >
        {type === "checkbox" && checked && (
          <Check className="size-4" strokeWidth={3} aria-hidden />
        )}
        {label}
      </span>
    </label>
  );
}

/** A checkbox with a label beside it. */
export function CheckboxRow({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[15px] text-stone-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-5 shrink-0 cursor-pointer accent-brand-600"
      />
      {children}
    </label>
  );
}

/** A message box for a failed save or load. */
export function FormAlert({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-[15px] text-red-800 ring-1 ring-red-200"
    >
      <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

/** A spinner and text for a button that is busy. */
export function Busy({ children }: { children: ReactNode }) {
  return (
    <>
      <LoaderCircle className="motion-safe:animate-spin" aria-hidden />
      {children}
    </>
  );
}

/** Picks files without showing the browser's own file input. Looks like a Button. */
export function FilePickerButton({
  accept,
  multiple,
  disabled,
  onPick,
  children,
  variant = "outline",
  className,
}: {
  accept: string;
  multiple?: boolean;
  disabled?: boolean;
  onPick: (files: File[]) => void;
  children: ReactNode;
  variant?: "outline" | "outline-light";
  className?: string;
}) {
  return (
    <label
      className={cn(
        buttonStyles({ variant }),
        "cursor-pointer focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          if (files.length) onPick(files);
        }}
      />
      {children}
    </label>
  );
}
