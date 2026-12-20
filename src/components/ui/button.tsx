import Link from "@/i18n/navigation";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "outline" | "outline-light" | "white";
type ButtonSize = "md" | "lg";

type ButtonStyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Stretch to the container width on small screens only. */
  fullWidthOnMobile?: boolean;
};

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.15em] [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white shadow-sm shadow-brand-900/20 hover:bg-brand-700 active:bg-brand-800",
  outline:
    "border border-stone-300 bg-white text-stone-900 hover:border-stone-400 hover:bg-stone-50",
  "outline-light":
    "border border-white/50 text-white hover:border-white hover:bg-white/10 focus-visible:outline-white",
  white:
    "bg-white text-brand-700 shadow-lg shadow-brand-950/20 hover:bg-brand-50 focus-visible:outline-white",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-14 px-7 text-base",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  fullWidthOnMobile = false,
}: ButtonStyleProps = {}) {
  return cn(
    base,
    variants[variant],
    sizes[size],
    fullWidthOnMobile && "w-full sm:w-auto",
  );
}

type ButtonProps = ComponentProps<"button"> & ButtonStyleProps;

export function Button({
  variant,
  size,
  fullWidthOnMobile,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        buttonStyles({ variant, size, fullWidthOnMobile }),
        className,
      )}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & ButtonStyleProps;

/** A link that looks like a button. Use for navigation (e.g. "Post a Job"). */
export function ButtonLink({
  variant,
  size,
  fullWidthOnMobile,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        buttonStyles({ variant, size, fullWidthOnMobile }),
        className,
      )}
      {...props}
    />
  );
}
