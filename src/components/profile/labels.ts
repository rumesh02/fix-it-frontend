import { WORK_FIELDS } from "@/constants/work-fields";
import type {
  DocumentType,
  VerificationStatus,
  Weekday,
  WorkType,
} from "@/types/profile";

export const WEEKDAYS: { value: Weekday; label: string; short: string }[] = [
  { value: "monday", label: "Monday", short: "Mon" },
  { value: "tuesday", label: "Tuesday", short: "Tue" },
  { value: "wednesday", label: "Wednesday", short: "Wed" },
  { value: "thursday", label: "Thursday", short: "Thu" },
  { value: "friday", label: "Friday", short: "Fri" },
  { value: "saturday", label: "Saturday", short: "Sat" },
  { value: "sunday", label: "Sunday", short: "Sun" },
];

export const WORK_TYPE_LABELS: Record<WorkType, string> = {
  full_time: "Full-time",
  part_time: "Part-time",
};

export const VERIFICATION_LABELS: Record<VerificationStatus, string> = {
  not_submitted: "Documents needed",
  pending: "Waiting for review",
  verified: "Verified",
  rejected: "Not approved",
  needs_more_info: "More information needed",
};

export const DOCUMENT_LABELS: Record<DocumentType, string> = {
  nic: "NIC copy",
  qualification: "Qualification",
  br: "Business registration",
  company_profile: "Company document",
  experience: "Proof of experience",
};

/** "plumbing" → "Plumbing & sanitary works". */
export const workFieldName = (slug: string | null | undefined) =>
  WORK_FIELDS.find((field) => field.slug === slug)?.name ?? slug ?? "";

/** "08:00:00" → "8:00 AM". */
export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const suffix = h < 12 ? "AM" : "PM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "2026-12-24" → "24 Dec 2026". */
export function formatDate(date: string) {
  const d = new Date(date.length === 10 ? `${date}T00:00:00` : date);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatSize(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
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
