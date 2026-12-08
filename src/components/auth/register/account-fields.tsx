import { PasswordInput } from "@/components/auth/password-input";
import { Field } from "@/components/ui/form-field";
import { TextField, controlProps } from "./fields";
import { PASSWORD_MIN, type RegisterForm } from "./form";

/** First and last name, side by side. */
export function NameFields({ form }: { form: RegisterForm }) {
  return (
    <>
      <TextField
        form={form}
        name="firstName"
        label="First name"
        autoComplete="given-name"
      />
      <TextField
        form={form}
        name="lastName"
        label="Last name"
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
  const password = controlProps(form, "password", true);
  return (
    <>
      <TextField
        form={form}
        name="phone"
        label={isCompany ? "Phone number" : "Mobile number"}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder={isCompany ? "011 234 5678" : "077 123 4567"}
      />
      <TextField
        form={form}
        name="email"
        label="Email address"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="name@example.com"
      />
      <Field
        label="Create a password"
        htmlFor={password.id}
        hint={`At least ${PASSWORD_MIN} characters. You'll use it with your email to log in.`}
        hintId={password.hintId}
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
