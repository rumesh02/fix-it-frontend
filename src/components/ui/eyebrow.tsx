import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = ComponentProps<"p"> & {
  icon?: ReactNode;
  /** "dark" for use on images or dark sections, "light" for white sections. */
  tone?: "light" | "dark";
};

/** Small label shown above a section heading. */
export function Eyebrow({
  icon,
  tone = "light",
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold [&_svg]:size-4",
        tone === "dark"
          ? "bg-white/10 text-brand-300 ring-1 ring-white/15 backdrop-blur-sm"
          : "bg-brand-50 text-brand-700 ring-1 ring-brand-100",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </p>
  );
}
