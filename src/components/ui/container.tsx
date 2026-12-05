import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Centres content and applies the site's standard max width and side padding. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}
