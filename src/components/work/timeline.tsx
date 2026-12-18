import Image from "next/image";
import {
  CalendarClock,
  CalendarDays,
  CheckCheck,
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
import { formatSize, formatTime } from "@/components/profile/labels";
import { dayLabel, clockTime } from "@/components/notifications/time";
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
};

export const OUTCOME_LABELS: Record<DisputeOutcome, string> = {
  complete: "The job is complete",
  revise: "Sent back for more work",
  cancel: "The job is cancelled",
};

/** "Thu 21 Dec at 9:00 AM". */
export function formatVisit(date: string, time: string) {
  const day = new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  return `${day} at ${formatTime(time)}`;
}

/** What one timeline entry says happened. */
function headline(e: TimelineEntry) {
  const who = e.actor.name;
  const visit =
    e.visitDate && e.visitTime ? formatVisit(e.visitDate, e.visitTime) : "";
  switch (e.type) {
    case "booked":
      return "Booked: both sides confirmed";
    case "visit_scheduled":
      return `${who} set the visit for ${visit}`;
    case "visit_rescheduled":
      return `${who} changed the visit to ${visit}`;
    case "work_started":
      return e.note ? `${who} started on the changes` : `${who} started work`;
    case "update":
      return `${who} posted an update`;
    case "work_submitted":
      return `${who} submitted the finished work`;
    case "revision_requested":
      return `${who} asked for changes`;
    case "work_approved":
      return `${who} approved the work`;
    case "marked_complete":
      return `${who} marked the job complete`;
    case "dispute_opened":
      return `${who} opened a dispute`;
    case "dispute_statement":
      return `${who} added to the dispute`;
    case "dispute_decided":
      return `${who} settled the dispute`;
  }
}

/** Everything that happened on the job since it was booked, oldest first. */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  if (entries.length === 0) {
    return <p className="text-[15px] text-stone-600">Nothing yet.</p>;
  }
  return (
    <ol className="relative space-y-6">
      {entries.map((e, i) => {
        const Icon = ICONS[e.type];
        const dispute = e.type.startsWith("dispute_");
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
              <p className="font-semibold text-stone-900">{headline(e)}</p>
              <p className="text-sm text-stone-500">
                <time dateTime={e.at}>
                  {dayLabel(e.at)}, {clockTime(e.at)}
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
                alt={a.filename ?? "Photo"}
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
          <span className="truncate">{a.filename ?? "Document"}</span>
          <span className="shrink-0 font-normal text-stone-500">
            {formatSize(a.sizeBytes)}
          </span>
        </a>
      ))}
    </div>
  );
}
