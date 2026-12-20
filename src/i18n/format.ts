import { INTL_LOCALE, type Locale } from "./config";

type Vars = Record<string, string | number>;

/** "Hello {name}" + { name: "Kamal" } → "Hello Kamal". */
export function fmt(template: string, vars?: Vars) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in vars ? String(vars[name]) : whole,
  );
}

/** Picks `one` or `other` by the language's plural rules, then fills in {count}. */
export function plural(
  locale: Locale,
  forms: { one: string; other: string },
  count: number,
  vars?: Vars,
) {
  const rule = new Intl.PluralRules(INTL_LOCALE[locale]).select(count);
  return fmt(rule === "one" ? forms.one : forms.other, { count, ...vars });
}

const asDate = (value: string | Date) =>
  value instanceof Date
    ? value
    : new Date(value.length === 10 ? `${value}T00:00:00` : value);

/** Numbers, dates and rupees in the page's language. */
export function formatters(locale: Locale) {
  const tag = INTL_LOCALE[locale];
  return {
    number: (n: number) => new Intl.NumberFormat(tag).format(n),
    /** "LKR 6,500" / "රු. 6,500": whole rupees. */
    lkr: (n: number) =>
      new Intl.NumberFormat(tag, {
        style: "currency",
        currency: "LKR",
        maximumFractionDigits: 0,
      }).format(n),
    /** "24 Dec 2026". */
    date: (value: string | Date) =>
      asDate(value).toLocaleDateString(tag, {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    /** "Thu 24 Dec". */
    weekdayDate: (value: string | Date) =>
      asDate(value).toLocaleDateString(tag, {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
    /** "24 Dec". */
    shortDate: (value: string | Date) =>
      asDate(value).toLocaleDateString(tag, { day: "numeric", month: "short" }),
    /** "08:00:00" → "8:00 AM". */
    timeOfDay: (time: string) => {
      const [h, m] = time.split(":").map(Number);
      return new Date(2000, 0, 1, h, m).toLocaleTimeString(tag, {
        hour: "numeric",
        minute: "2-digit",
      });
    },
    /** An instant's clock time, "14:05". */
    clock: (value: string | Date) =>
      asDate(value).toLocaleTimeString(tag, {
        hour: "2-digit",
        minute: "2-digit",
      }),
    /** "3 days ago" style, via Intl.RelativeTimeFormat. */
    relative: (amount: number, unit: Intl.RelativeTimeFormatUnit) =>
      new Intl.RelativeTimeFormat(tag, { numeric: "auto" }).format(amount, unit),
  };
}

export type Formatters = ReturnType<typeof formatters>;
