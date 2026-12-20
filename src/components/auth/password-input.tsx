"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { inputBase, inputState } from "@/components/ui/form-field";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

type PasswordInputProps = Omit<ComponentProps<"input">, "type"> & {
  invalid?: boolean;
};

/** Password field with a labelled Show / Hide button, so people can check what they typed. */
export function PasswordInput({
  invalid = false,
  className,
  ...props
}: PasswordInputProps) {
  const { m, L } = useI18n();
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        type={visible ? "text" : "password"}
        aria-invalid={invalid}
        className={cn(inputBase, "h-13 pr-32", inputState(invalid), className)}
        {...props}
      />
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-pressed={visible}
        aria-label={visible ? m.auth.password.hideLabel : m.auth.password.showLabel}
        className="absolute inset-y-1.5 right-1.5 inline-flex items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
      >
        {visible ? (
          <EyeOff className="size-4" aria-hidden />
        ) : (
          <Eye className="size-4" aria-hidden />
        )}
        {visible ? L((m) => m.auth.password.hide) : L((m) => m.auth.password.show)}
      </button>
    </div>
  );
}
