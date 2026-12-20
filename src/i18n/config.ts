/** The site's languages. The URL starts with one: /en/... or /si/... */
export const LOCALES = ["en", "si"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** Remembers the last language chosen, for links that come without one. */
export const LOCALE_COOKIE = "fixit-locale";

/** For Intl: dates, numbers and rupees as Sri Lankans write them. */
export const INTL_LOCALE: Record<Locale, string> = {
  en: "en-LK",
  si: "si-LK",
};

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (LOCALES as readonly string[]).includes(value);

/** "/jobs/3" → "/si/jobs/3". Leaves other sites, anchors and already-prefixed paths alone. */
export function localizeHref(locale: Locale, href: string) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const first = href.split(/[/?#]/)[1];
  if (isLocale(first)) return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

/** "/si/jobs/3" → "/jobs/3": the path as the rest of the app knows it. */
export function stripLocale(pathname: string) {
  const first = pathname.split("/")[1];
  if (!isLocale(first)) return pathname;
  const rest = pathname.slice(first.length + 1);
  return rest === "" ? "/" : rest;
}
