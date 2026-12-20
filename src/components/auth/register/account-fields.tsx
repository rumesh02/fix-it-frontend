import { PasswordInput } from "@/components/auth/password-input";
import { Field } from "@/components/ui/form-field";
import { useI18n } from "@/i18n/client";
import { TextField, controlProps } from "./fields";
import { PASSWORD_MIN, type RegisterForm } from "./form";

/** First and last name, side by side. */
export function NameFields({ form }: { form: RegisterForm }) {
  const { L } = useI18n();
  return (
    <>
      <TextField
        form={form}
        name="firstName"
        label={L((m) => m.register.fields.firstName, undefined, "start")}
        autoComplete="given-name"
      />
      <TextField
        form={form}
        name="lastName"
        label={L((m) => m.register.fields.lastName, undefined, "start")}
        autoComplete="family-name"
      />
    </>
  );
}

/** Phone, email and password: the fields every account has. */
export function AccountFields({
  form,
  isCompany = false,
}: {
  form: RegisterForm;
  isCompany?: boolean;
}) {
  const { m, L, t } = useI18n();
  const password = controlProps(form, "password", true);
  return (
    <>
      <TextField
        form={form}
        name="phone"
        label={L(
          (m) => (isCompany ? m.register.fields.phone : m.register.fields.mobile),
          undefined,
          "start",
        )}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder={isCompany ? "011 234 5678" : "077 123 4567"}
      />
      <TextField
        form={form}
        name="email"
        label={L((m) => m.register.fields.email, undefined, "start")}
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder={m.auth.emailPlaceholder}
      />
      <Field
        label={L((m) => m.register.fields.password, undefined, "start")}
        htmlFor={password.id}
        hint={t((m) => m.register.fields.passwordHint, { min: PASSWORD_MIN })}
        hintId={password.hintId}
        fitId="register.password"
        error={password.error}
        errorId={password.errorId}
        className="sm:col-span-2"
      >
        <PasswordInput
          id={password.id}
          name="password"
          autoComplete="new-password"
          value={form.values.password}
          onChange={(e) => form.update({ password: e.target.value })}
          invalid={!!password.error}
          aria-required
          aria-describedby={password.describedBy}
        />
      </Field>
    </>
  );
}
