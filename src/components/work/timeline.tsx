"use client";

import Image from "next/image";
import {
  CalendarClock,
  CalendarDays,
  CheckCheck,
  CircleX,
  FileText,
  Gavel,
  Handshake,
  Hammer,
  MessageSquareText,
  PackageCheck,
  RotateCcw,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import { formatSize } from "@/components/profile/labels";
import { dayLabel, clockTime } from "@/components/notifications/time";
import { useI18n } from "@/i18n/client";
import type { I18n } from "@/i18n/core";
import { fmt, type Formatters } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import { cn } from "@/lib/cn";
import type { JobAttachment } from "@/types/job";
import type { ActivityType, DisputeOutcome, TimelineEntry } from "@/types/work";

const ICONS: Record<ActivityType, LucideIcon> = {
  booked: Handshake,
  visit_scheduled: CalendarDays,
  visit_rescheduled: CalendarClock,
  work_started: Hammer,
  update: MessageSquareText,
  work_submitted: PackageCheck,
  revision_requested: RotateCcw,
  work_approved: CheckCheck,
  marked_complete: CheckCheck,
  dispute_opened: ShieldAlert,
  dispute_statement: ShieldAlert,
  dispute_decided: Gavel,
  cancelled_by_admin: CircleX,
};

/** "The job is complete" / "වැඩය නිම කර ඇත": how an admin settled a dispute. */
export const outcomeLabel = (m: Messages, outcome: DisputeOutcome) =>
  m.work.outcomes[outcome];

/** "Thu 21 Dec at 9:00 AM". */
export function formatVisit(
  date: string,
  time: string,
  { m, f }: { m: Messages; f: Formatters },
) {
  return fmt(m.work.visitAt, { day: f.weekdayDate(date), time: f.timeOfDay(time) });
}

/** What one timeline entry says happened. */
function headline(e: TimelineEntry, { m, f, t }: Pick<I18n, "m" | "f" | "t">) {
  const who = e.actor.role === "admin" ? m.profile.roles.admin : e.actor.name;
  const visit =
    e.visitDate && e.visitTime ? formatVisit(e.visitDate, e.visitTime, { m, f }) : "";
  const type = e.type === "work_started" && e.note ? "work_restarted" : e.type;
  return t((m) => m.work.timeline[type], { who, visit });
}

/** Everything that happened on the job since it was booked, oldest first. */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const i18n = useI18n();
  const { m, f } = i18n;
  if (entries.length === 0) {
    return <p className="text-[15px] text-stone-600">{m.work.timeline.empty}</p>;
  }
  return (
    <ol className="relative space-y-6">
      {entries.map((e, i) => {
        const Icon = ICONS[e.type];
        const dispute =
          e.type.startsWith("dispute_") || e.type === "cancelled_by_admin";
        // A visit's note is shown with the visit; a restart's note is in its headline.
        const note = e.type === "work_started" ? null : e.note;
        return (
          <li key={e.id} className="relative flex gap-4">
            {i < entries.length - 1 && (
              <span
                className="absolute top-11 bottom-[-1.5rem] left-[1.3rem] w-px bg-stone-200"
                aria-hidden
              />
            )}
            <span
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-full ring-1",
                dispute
                  ? "bg-red-50 text-red-700 ring-red-200"
                  : e.type === "work_approved" || e.type === "marked_complete"
                    ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                    : "bg-brand-50 text-brand-700 ring-brand-100",
              )}
            >
              <Icon className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1 pt-1">
              <p className="font-semibold text-stone-900">{headline(e, i18n)}</p>
              <p className="text-sm text-stone-500">
                <time dateTime={e.at}>
                  {fmt(m.time.dayAtTime, {
                    day: dayLabel(e.at, { m, f }),
                    time: clockTime(e.at, { f }),
                  })}
                </time>
              </p>
              {note && (
                <p
                  className={cn(
                    "mt-2 rounded-2xl px-4 py-3 text-[15px] break-words whitespace-pre-line",
                    dispute
                      ? "bg-red-50/60 text-stone-800 ring-1 ring-red-100"
                      : "bg-stone-50 text-stone-800 ring-1 ring-stone-200",
                  )}
                >
                  {note}
                </p>
              )}
              <Attachments files={e.attachments} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Photos as thumbnails, PDFs as links. Links work for an hour; reloading the page renews them. */
export function Attachments({ files }: { files: JobAttachment[] }) {
  const { m } = useI18n();
  if (files.length === 0) return null;
  const photos = files.filter((a) => a.kind === "photo");
  const documents = files.filter((a) => a.kind !== "photo");
  return (
    <div className="mt-3 space-y-2">
      {photos.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {photos.map((a) => (
            <a
              key={a.id}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block size-28 overflow-hidden rounded-xl bg-stone-200 ring-1 ring-stone-200 sm:size-32"
            >
              <Image
                src={a.url}
                alt={a.filename ?? m.quotes.photo}
                fill
                unoptimized
                className="object-cover"
              />
            </a>
          ))}
        </div>
      )}
      {documents.map((a) => (
        <a
          key={a.id}
          href={a.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 max-w-md items-center gap-2 rounded-xl bg-stone-100 px-3 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-200"
        >
          <FileText className="size-4 shrink-0" aria-hidden />
          <span className="truncate">{a.filename ?? m.quotes.document}</span>
          <span className="shrink-0 font-normal text-stone-500">
            {formatSize(a.sizeBytes, m)}
          </span>
        </a>
      ))}
    </div>
  );
}
