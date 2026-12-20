import Link from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Text link with a trailing arrow, e.g. "Explore all services →". */
export function ArrowLink({
  className,
  children,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group inline-flex items-center gap-2 rounded-md font-semibold text-brand-700 underline-offset-4 hover:text-brand-800 hover:underline",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRight
        className="size-[1.1em] transition-transform group-hover:translate-x-1"
        aria-hidden
      />
    </Link>
  );
}
