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

/*
 * Sinhala dates, times and rupees are written out here instead of through Intl: Chrome has no Sinhala
 * data and silently falls back to English. The texts are the ones Intl gives for si-LK where it has them.
 */
const SI_MONTHS = [
  "ජන",
  "පෙබ",
  "මාර්තු",
  "අප්‍රේල්",
  "මැයි",
  "ජූනි",
  "ජූලි",
  "අගෝ",
  "සැප්",
  "ඔක්",
  "නොවැ",
  "දෙසැ",
];
const SI_WEEKDAYS = [
  "ඉරිදා",
  "සඳුදා",
  "අඟහ",
  "බදාදා",
  "බ්‍රහස්",
  "සිකු",
  "සෙන",
];

const pad = (n: number) => String(n).padStart(2, "0");
const siShortDate = (d: Date) => `${SI_MONTHS[d.getMonth()]} ${d.getDate()}`;

const number = (n: number) =>
  new Intl.NumberFormat(INTL_LOCALE.en).format(n);

/** Numbers, dates and rupees in the page's language. */
export function formatters(locale: Locale) {
  return locale === "si" ? sinhala : english;
}

const english = {
  number,
  /** "LKR 6,500" / "රු. 6,500": whole rupees. */
  lkr: (n: number) =>
    new Intl.NumberFormat(INTL_LOCALE.en, {
      style: "currency",
      currency: "LKR",
      maximumFractionDigits: 0,
    }).format(n),
  /** "Dec 24, 2026" / "2026 දෙසැ 24". */
  date: (value: string | Date) =>
    asDate(value).toLocaleDateString(INTL_LOCALE.en, {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  /** "Thu, Dec 24" / "දෙසැ 24 බ්‍රහස්". */
  weekdayDate: (value: string | Date) =>
    asDate(value).toLocaleDateString(INTL_LOCALE.en, {
      weekday: "short",
      day: "numeric",
      month: "short",
    }),
  /** "Dec 24" / "දෙසැ 24". */
  shortDate: (value: string | Date) =>
    asDate(value).toLocaleDateString(INTL_LOCALE.en, {
      day: "numeric",
      month: "short",
    }),
  /** "Dec 2026" / "2026 දෙසැ". */
  month: (value: string | Date) =>
    asDate(value).toLocaleDateString(INTL_LOCALE.en, {
      month: "short",
      year: "numeric",
    }),
  /** "14:30:00" → "2:30 PM" / "14.30". */
  timeOfDay: (time: string) => {
    const [h, m] = time.split(":").map(Number);
    return new Date(2000, 0, 1, h, m).toLocaleTimeString(INTL_LOCALE.en, {
      hour: "numeric",
      minute: "2-digit",
    });
  },
  /** An instant's clock time, "02:05 PM" / "14.05". */
  clock: (value: string | Date) =>
    asDate(value).toLocaleTimeString(INTL_LOCALE.en, {
      hour: "2-digit",
      minute: "2-digit",
    }),
};

export type Formatters = typeof english;

const sinhala: Formatters = {
  number,
  lkr: (n) => `${n < 0 ? "-" : ""}රු. ${number(Math.abs(Math.round(n)))}`,
  date: (value) => {
    const d = asDate(value);
    return `${d.getFullYear()} ${siShortDate(d)}`;
  },
  weekdayDate: (value) => {
    const d = asDate(value);
    return `${siShortDate(d)} ${SI_WEEKDAYS[d.getDay()]}`;
  },
  shortDate: (value) => siShortDate(asDate(value)),
  month: (value) => {
    const d = asDate(value);
    return `${d.getFullYear()} ${SI_MONTHS[d.getMonth()]}`;
  },
  timeOfDay: (time) => {
    const [h, m] = time.split(":").map(Number);
    return `${h}.${pad(m)}`;
  },
  clock: (value) => {
    const d = asDate(value);
    return `${pad(d.getHours())}.${pad(d.getMinutes())}`;
  },
};
