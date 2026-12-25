"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const TONES = {
  good: "bg-emerald-50 text-emerald-700",
  plain: "bg-brand-50 text-brand-700",
  bad: "bg-red-50 text-red-700",
};

/** What a form on the log in pages turns into when it's done: an icon, a heading, a few words, and what to do next. */
export function AuthMessage({
  icon: Icon,
  tone,
  title,
  children,
  actions,
  fitId,
}: {
  icon: LucideIcon;
  tone: keyof typeof TONES;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
  /** data-fit id prefix: keeps the texts one height in both languages. */
  fitId: string;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  // It replaces what the person was using: move focus here, so screen readers read it out.
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div className="mx-auto w-full max-w-md">
      <span
        className={cn(
          "grid size-14 place-items-center rounded-2xl",
          TONES[tone],
        )}
      >
        <Icon className="size-7" aria-hidden />
      </span>
      <h1
        ref={headingRef}
        tabIndex={-1}
        data-fit={`${fitId}.title`}
        className="mt-6 text-3xl font-bold tracking-tight text-stone-900 outline-none sm:text-4xl"
      >
        {title}
      </h1>
      <div
        data-fit={`${fitId}.text`}
        className="mt-3 space-y-3 text-lg break-words text-stone-600"
      >
        {children}
      </div>
      {actions && <div className="mt-8 flex flex-col gap-3">{actions}</div>}
    </div>
  );
}
