"use client";

import Image from "next/image";
import { Download, FileText, X } from "lucide-react";
import { formatDate, formatSize } from "@/components/profile/labels";
import { DetailList } from "@/components/profile/parts";
import { formatLkr } from "@/components/jobs/labels";
import { cn } from "@/lib/cn";
import type { JobAttachment } from "@/types/job";
import type {
  DurationUnit,
  Quotation,
  QuotationStatus,
} from "@/types/quotation";

const UNIT: Record<DurationUnit, [string, string]> = {
  hours: ["hour", "hours"],
  days: ["day", "days"],
  weeks: ["week", "weeks"],
};

export const DURATION_UNIT_LABELS: Record<DurationUnit, string> = {
  hours: "Hours",
  days: "Days",
  weeks: "Weeks",
};

/** 3, "days" → "3 days". */
export const formatDuration = (value: number, unit: DurationUnit) =>
  `${value} ${UNIT[unit][value === 1 ? 0 : 1]}`;

/** How each status reads to the worker who sent it and to the customer who got it. */
const STATUS: Record<
  QuotationStatus,
  { worker: string; customer: string; className: string }
> = {
  pending: {
    worker: "Waiting for the customer",
    customer: "New",
    className: "bg-amber-50 text-amber-800 ring-amber-200",
  },
  selected: {
    worker: "You were selected",
    customer: "Selected",
    className: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  },
  accepted: {
    worker: "The job is yours",
    customer: "Booked",
    className: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  },
  declined: {
    worker: "Not chosen",
    customer: "Declined",
    className: "bg-stone-100 text-stone-600 ring-stone-200",
  },
  worker_declined: {
    worker: "You turned it down",
    customer: "Turned down",
    className: "bg-stone-100 text-stone-600 ring-stone-200",
  },
  withdrawn: {
    worker: "Withdrawn",
    customer: "Withdrawn",
    className: "bg-stone-100 text-stone-600 ring-stone-200",
  },
  closed: {
    worker: "Job closed",
    customer: "Closed",
    className: "bg-stone-100 text-stone-600 ring-stone-200",
  },
};

export function QuotationStatusBadge({
  status,
  viewer,
}: {
  status: QuotationStatus;
  viewer: "worker" | "customer";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ring-1",
        STATUS[status].className,
      )}
    >
      {STATUS[status][viewer]}
    </span>
  );
}

/** The parts of a quotation both sides agree to. */
export type Terms = Pick<
  Quotation,
  | "price"
  | "durationValue"
  | "durationUnit"
  | "proposedStartDate"
  | "includedServices"
  | "excludedServices"
  | "additionalRequirements"
>;

/** Price, time, start date and the scope of a quotation. */
export function QuotationTerms({ quotation }: { quotation: Terms }) {
  return (
    <DetailList
      rows={[
        { label: "Price", value: formatLkr(quotation.price) },
        {
          label: "Time to finish",
          value: formatDuration(
            quotation.durationValue,
            quotation.durationUnit,
          ),
        },
        { label: "Can start", value: formatDate(quotation.proposedStartDate) },
        { label: "Included", value: quotation.includedServices },
        { label: "Not included", value: quotation.excludedServices },
        {
          label: "Needs from the customer",
          value: quotation.additionalRequirements,
        },
      ]}
    />
  );
}

/** A quotation's photos and PDFs, through their private links. */
export function QuotationFiles({
  attachments,
  onRemove,
  removing,
}: {
  attachments: JobAttachment[];
  /** Shows a remove button on each file. */
  onRemove?: (attachment: JobAttachment) => void;
  removing?: number | null;
}) {
  if (attachments.length === 0) return null;
  const photos = attachments.filter((a) => a.kind === "photo");
  const documents = attachments.filter((a) => a.kind !== "photo");
  const remove = (a: JobAttachment, light: boolean) =>
    onRemove && (
      <button
        type="button"
        onClick={() => onRemove(a)}
        disabled={removing === a.id}
        aria-label={`Remove ${a.filename ?? a.kind}`}
        className={
          light
            ? "absolute top-1.5 right-1.5 grid size-8 place-items-center rounded-full bg-stone-900/70 text-white hover:bg-stone-900 disabled:opacity-50"
            : "grid size-9 place-items-center rounded-full text-stone-500 hover:bg-stone-200 hover:text-stone-900 disabled:opacity-50"
        }
      >
        <X className="size-4" aria-hidden />
      </button>
    );
  return (
    <div className="space-y-3">
      {photos.length > 0 && (
        <ul className="grid grid-cols-3 gap-3">
          {photos.map((photo) => (
            <li
              key={photo.id}
              className="relative aspect-square overflow-hidden rounded-xl bg-stone-100"
            >
              <a
                href={photo.url}
                target="_blank"
                rel="noreferrer"
                className="block size-full"
              >
                <Image
                  src={photo.url}
                  alt={photo.filename ?? "Photo"}
                  fill
                  unoptimized
                  className="object-cover transition hover:scale-105"
                />
              </a>
              {remove(photo, true)}
            </li>
          ))}
        </ul>
      )}
      {documents.length > 0 && (
        <ul className="space-y-2">
          {documents.map((doc) => (
            <li
              key={doc.id}
              className="flex items-center gap-3 rounded-xl bg-stone-50 px-3 py-2 ring-1 ring-stone-200"
            >
              <FileText
                className="size-5 shrink-0 text-stone-500"
                aria-hidden
              />
              <a
                href={doc.url}
                className="min-w-0 flex-1 truncate text-[15px] font-medium text-stone-900 hover:text-brand-700 hover:underline"
              >
                {doc.filename ?? "Document"}
              </a>
              <span className="text-sm text-stone-500">
                {formatSize(doc.sizeBytes)}
              </span>
              <Download className="size-4 text-stone-400" aria-hidden />
              {remove(doc, false)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
