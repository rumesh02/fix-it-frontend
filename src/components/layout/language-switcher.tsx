"use client";

import { LOCALES, LOCALE_COOKIE, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

/** The same page in another language: /en/jobs/5 → /si/jobs/5. */
function inLanguage(pathname: string, target: Locale) {
  const parts = pathname.split("/");
  parts[1] = target;
  return parts.join("/");
}

/**
 * EN | සිං. Fixed width, so it doesn't move when the language changes. Keeps the current page
 * (and its query and anchor) and remembers the choice for links that come without a language.
 * `pathname` is the header's: null while it is unknown (the header's Suspense fallback), when the
 * links point at each language's home page until a click reads the address itself.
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
  const hrefFor = (target: Locale) =>
    pathname === null ? `/${target}` : inLanguage(pathname, target);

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
            href={hrefFor(target)}
            lang={target}
            hrefLang={target}
            aria-current={active ? "true" : undefined}
            title={target === "en" ? m.language.enName : m.language.siName}
            onClick={(event) => {
              document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
              if (active) return;
              event.preventDefault();
              window.location.assign(
                inLanguage(window.location.pathname, target) +
                  window.location.search +
                  window.location.hash,
              );
            }}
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
