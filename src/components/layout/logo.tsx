"use client";

import Link from "@/i18n/navigation";
import { Wrench } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

type LogoProps = {
  /** "light" for dark backgrounds, "dark" for light backgrounds. */
  tone?: "light" | "dark";
  className?: string;
};

export function Logo({ tone = "dark", className }: LogoProps) {
  const { m } = useI18n();
  return (
    <Link
      href={ROUTES.home}
      aria-label={m.nav.homeLink}
      className={cn("inline-flex items-center gap-2.5 rounded-lg", className)}
    >
      <span className="grid size-10 place-items-center rounded-xl bg-brand-600 text-white shadow-sm">
        <Wrench className="size-5" aria-hidden />
      </span>
      <span
        lang="en"
        className={cn(
          "text-2xl font-extrabold tracking-tight transition-colors",
          tone === "light" ? "text-white" : "text-stone-900",
        )}
      >
        Fix
        <span className={tone === "light" ? "text-brand-400" : "text-brand-600"}>
          IT
        </span>
      </span>
    </Link>
  );
}
