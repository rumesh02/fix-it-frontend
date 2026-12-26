"use client";

import { LOCALES, localizeHref } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

/**
 * EN | සිං. Fixed width, so it doesn't move when the language changes. A click keeps the current page
 * (and its query and anchor) and remembers the choice: LanguageLinksScript does that, for links with
 * data-language-link.
 * `pathname` is the header's, without the language ("/jobs/5"): null while it is unknown (the header's Suspense
 * fallback), when the links point at each language's home page until they are clicked.
 */
export function LanguageSwitcher({
  pathname,
  tone = "dark",
  className,
}: {
  pathname: string | null;
  tone?: "light" | "dark";
  className?: string;
}) {
  const { locale, m } = useI18n();

  return (
    <div
      role="group"
      aria-label={m.language.label}
      className={cn(
        "inline-flex h-10 w-[5.5rem] shrink-0 items-center rounded-full p-1 ring-1",
        tone === "light" ? "ring-white/40" : "ring-stone-300",
        className,
      )}
    >
      {LOCALES.map((target) => {
        const active = target === locale;
        return (
          <a
            key={target}
            href={localizeHref(target, pathname ?? "/")}
            data-language-link
            lang={target}
            hrefLang={target}
            aria-current={active ? "true" : undefined}
            title={target === "en" ? m.language.enName : m.language.siName}
            className={cn(
              "grid h-8 w-10 place-items-center rounded-full text-sm font-semibold transition-colors",
              active
                ? "bg-brand-600 text-white"
                : tone === "light"
                  ? "text-white/90 hover:bg-white/10"
                  : "text-stone-700 hover:bg-stone-100",
            )}
          >
            {target === "en" ? m.language.en : m.language.si}
          </a>
        );
      })}
    </div>
  );
}
