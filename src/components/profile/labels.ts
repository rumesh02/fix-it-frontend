import type { WorkFieldSlug } from "@/constants/work-fields";
import { fmt } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import type { Weekday } from "@/types/profile";

/* Names for these values are in the dictionaries: m.labels.weekdays, weekdaysShort, workType,
   verification and document; dates and times come from the page's formatters (f.date, f.timeOfDay). */

export const WEEKDAYS: Weekday[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

/** "plumbing" → "Plumbing & sanitary works", in the page's language. */
export const workFieldName = (m: Messages, slug: string | null | undefined) =>
  slug && slug in m.workFields ? m.workFields[slug as WorkFieldSlug] : (slug ?? "");

/** 2048 → "2 KB", in the page's language. */
export function formatSize(bytes: number, m: Messages) {
  return bytes < 1024 * 1024
    ? fmt(m.files.kb, { size: Math.max(1, Math.round(bytes / 1024)) })
    : fmt(m.files.mb, { size: (bytes / (1024 * 1024)).toFixed(1) });
}

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

/**
 * The API's field errors as sentences: "is required" → "This field is required.",
 * "choose at least one district" → "Choose at least one district."
 */
export const fieldErrorsFromApi = (errors: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(errors).map(([field, message]) => [
      field,
      /^(is|must|can)\b/.test(message)
        ? `This field ${message}.`
        : `${message.charAt(0).toUpperCase()}${message.slice(1)}.`,
    ]),
  );
