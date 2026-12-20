import type { ComponentProps, ReactNode } from "react";
import { Check, ChevronDown, type LucideIcon } from "lucide-react";
import {
  Field,
  FieldError,
  OptionalMark,
  describedBy,
  inputBase,
  inputState,
} from "@/components/ui/form-field";
import { cn } from "@/lib/cn";
import type { FieldName, FieldsOf, RegisterForm } from "./form";

/*
 * The wizard's form controls. Each one takes the form and a field name, and
 * looks after its own value, error, hint and aria wiring.
 */

type ControlProps<Name extends FieldName> = {
  form: RegisterForm;
  name: Name;
  /** A StableLabel (L), so the label keeps its size in both languages. */
  label: ReactNode;
  hint?: ReactNode;
  optional?: boolean;
  className?: string;
};

/** The ids and aria props that tie a control to its hint and error. */
export function controlProps(
  form: RegisterForm,
  name: FieldName,
  hasHint: boolean,
) {
  const id = form.fieldId(name);
  const error = form.errors[name];
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  return {
    id,
    error,
    hintId,
    errorId,
    describedBy: describedBy(hasHint && hintId, error && errorId),
  };
}

type TextFieldProps = ControlProps<FieldsOf<string>> &
  Pick<
    ComponentProps<"input">,
    | "type"
    | "autoComplete"
    | "autoCapitalize"
    | "inputMode"
    | "placeholder"
    | "maxLength"
    | "spellCheck"
  > & { inputClassName?: string };

export function TextField({
  form,
  name,
  label,
  hint,
  optional,
  className,
  inputClassName,
  type = "text",
  ...inputProps
}: TextFieldProps) {
  const control = controlProps(form, name, !!hint);
  return (
    <Field
      label={label}
      htmlFor={control.id}
      optional={optional}
      hint={hint}
      hintId={control.hintId}
      error={control.error}
      errorId={control.errorId}
      fitId={`register.${name}`}
      className={className}
    >
      <input
        {...inputProps}
        id={control.id}
        name={name}
        type={type}
        value={form.values[name]}
        onChange={(e) => form.update({ [name]: e.target.value })}
        aria-required={!optional}
        aria-invalid={!!control.error}
        aria-describedby={control.describedBy}
        className={cn(
          inputBase,
          "h-13",
          inputState(!!control.error),
          inputClassName,
        )}
      />
    </Field>
  );
}

export function TextAreaField({
  form,
  name,
  label,
  hint,
  optional,
  className,
  ...textareaProps
}: ControlProps<FieldsOf<string>> &
  Pick<ComponentProps<"textarea">, "autoComplete" | "placeholder">) {
  const control = controlProps(form, name, !!hint);
  return (
    <Field
      label={label}
      htmlFor={control.id}
      optional={optional}
      hint={hint}
      hintId={control.hintId}
      error={control.error}
      errorId={control.errorId}
      fitId={`register.${name}`}
      className={className}
    >
      <textarea
        {...textareaProps}
        id={control.id}
        name={name}
        rows={2}
        value={form.values[name]}
        onChange={(e) => form.update({ [name]: e.target.value })}
        aria-required={!optional}
        aria-invalid={!!control.error}
        aria-describedby={control.describedBy}
        className={cn(
          inputBase,
          "block min-h-20 resize-y py-3",
          inputState(!!control.error),
        )}
      />
    </Field>
  );
}

export function SelectField({
  form,
  name,
  label,
  hint,
  optional,
  className,
  placeholder,
  options,
  optionLabel = (option) => option,
  disabled,
  onChange,
}: ControlProps<FieldsOf<string>> & {
  placeholder: string;
  options: string[];
  /** The words shown for a value (values are sent in English). */
  optionLabel?: (option: string) => string;
  disabled?: boolean;
  /** Replaces the default update, for fields that also change others. */
  onChange?: (value: string) => void;
}) {
  const control = controlProps(form, name, !!hint);
  const value = form.values[name];
  return (
    <Field
      label={label}
      htmlFor={control.id}
      optional={optional}
      hint={hint}
      hintId={control.hintId}
      error={control.error}
      errorId={control.errorId}
      fitId={`register.${name}`}
      className={className}
    >
      <div className="relative">
        <select
          id={control.id}
          name={name}
          value={value}
          disabled={disabled}
          onChange={(e) =>
            onChange
              ? onChange(e.target.value)
              : form.update({ [name]: e.target.value })
          }
          aria-required={!optional}
          aria-invalid={!!control.error}
          aria-describedby={control.describedBy}
          className={cn(
            inputBase,
            "h-13 cursor-pointer appearance-none pr-12 disabled:cursor-not-allowed disabled:bg-stone-100",
            inputState(!!control.error),
            !value && "text-stone-500",
          )}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-stone-900">
              {optionLabel(option)}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-stone-500"
          aria-hidden
        />
      </div>
    </Field>
  );
}

/** A titled group of choices, with the same label, hint and error as a Field. */
export function ChoiceGroup({
  form,
  name,
  label,
  hint,
  optional,
  className,
  children,
}: ControlProps<FieldName> & { children: ReactNode }) {
  const control = controlProps(form, name, !!hint);
  return (
    <fieldset
      className={cn("min-w-0", className)}
      aria-describedby={control.describedBy}
    >
      <legend className="text-[15px] font-semibold text-stone-900">
        {label}
        {optional && <OptionalMark />}
      </legend>
      {hint && (
        <p
          id={control.hintId}
          data-fit={`register.${name}.hint`}
          className="mt-1 text-sm text-stone-500"
        >
          {hint}
        </p>
      )}
      <div className="mt-3">{children}</div>
      <FieldError id={control.errorId} message={control.error} />
    </fieldset>
  );
}

/** A pill-shaped radio button or checkbox. */
export function Chip({
  type,
  name,
  value,
  label = value,
  checked,
  invalid,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: FieldName;
  value: string;
  /** What the chip shows, when not the value itself: a StableLabel. */
  label?: ReactNode;
  checked: boolean;
  invalid: boolean;
  onChange: () => void;
}) {
  return (
    <label className="relative cursor-pointer">
      <input
        type={type}
        name={name}
        value={value}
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

/** Pick one from a short list of words. */
export function ChipRadioField({
  options,
  optionLabel,
  ...props
}: ControlProps<FieldsOf<string>> & {
  options: string[];
  /** What each chip shows (a StableLabel); values are sent in English. */
  optionLabel?: (option: string) => ReactNode;
}) {
  const { form, name } = props;
  return (
    <ChoiceGroup {...props}>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Chip
            key={option}
            type="radio"
            name={name}
            value={option}
            label={optionLabel?.(option)}
            checked={form.values[name] === option}
            invalid={!!form.errors[name]}
            onChange={() => form.update({ [name]: option })}
          />
        ))}
      </div>
    </ChoiceGroup>
  );
}

export type CardOption = {
  value: string;
  icon: LucideIcon;
  /** StableLabels (L), so the card keeps its size in both languages. */
  title: ReactNode;
  description?: ReactNode;
};

/** A card-shaped radio button or checkbox with an icon. */
export function ChoiceCard({
  type,
  name,
  option: { value, icon: Icon, title, description },
  checked,
  invalid,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: FieldName;
  option: CardOption;
  checked: boolean;
  invalid: boolean;
  onChange: () => void;
}) {
  return (
    <label className="relative cursor-pointer">
      <input
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className={cn(
          "flex h-full min-h-16 items-center gap-3 rounded-2xl bg-white p-3 ring-1 transition peer-checked:bg-brand-50 peer-checked:ring-2 peer-checked:ring-brand-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500 hover:ring-brand-300",
          invalid ? "ring-red-400" : "ring-stone-200",
        )}
      >
        <span
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-xl transition-colors",
            checked ? "bg-brand-600 text-white" : "bg-stone-100 text-stone-600",
          )}
        >
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1 text-[15px] leading-snug">
          <span className="block font-semibold text-stone-900">{title}</span>
          {description && (
            <span className="mt-0.5 block text-sm text-stone-600">
              {description}
            </span>
          )}
        </span>
        <span
          aria-hidden
          className={cn(
            "grid size-6 shrink-0 place-items-center ring-1 transition-colors",
            type === "radio" ? "rounded-full" : "rounded-md",
            checked
              ? "bg-brand-600 text-white ring-brand-600"
              : "bg-white text-transparent ring-stone-300",
          )}
        >
          <Check className="size-3.5" strokeWidth={3} />
        </span>
      </span>
    </label>
  );
}

/** Pick one from two or three options that need a short explanation. */
export function CardRadioField({
  options,
  ...props
}: ControlProps<FieldsOf<string>> & { options: CardOption[] }) {
  const { form, name } = props;
  return (
    <ChoiceGroup {...props}>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <ChoiceCard
            key={option.value}
            type="radio"
            name={name}
            option={option}
            checked={form.values[name] === option.value}
            invalid={!!form.errors[name]}
            onChange={() => form.update({ [name]: option.value })}
          />
        ))}
      </div>
    </ChoiceGroup>
  );
}
