"use client";

import Image from "next/image";
import { Download, FileText, X } from "lucide-react";
import { formatSize } from "@/components/profile/labels";
import { DetailList } from "@/components/profile/parts";
import { useI18n } from "@/i18n/client";
import type { I18n } from "@/i18n/core";
import { cn } from "@/lib/cn";
import type { JobAttachment } from "@/types/job";
import type {
  DurationUnit,
  Quotation,
  QuotationStatus,
} from "@/types/quotation";

/** 3, "days" → "3 days" / "දින 3". Names of the units are in m.quotes.unitNames. */
export const formatDuration = (value: number, unit: DurationUnit, p: I18n["p"]) =>
  p((m) => m.quotes.units[unit], value);

/** How each status looks; how it reads to each side is in m.quotes.status.worker / .customer. */
const STATUS: Record<QuotationStatus, string> = {
  pending: "bg-amber-50 text-amber-800 ring-amber-200",
  selected: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  accepted: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  declined: "bg-stone-100 text-stone-600 ring-stone-200",
  worker_declined: "bg-stone-100 text-stone-600 ring-stone-200",
  withdrawn: "bg-stone-100 text-stone-600 ring-stone-200",
  closed: "bg-stone-100 text-stone-600 ring-stone-200",
};

export function QuotationStatusBadge({
  status,
  viewer,
}: {
  status: QuotationStatus;
  viewer: "worker" | "customer";
}) {
  const { L } = useI18n();
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ring-1",
        STATUS[status],
      )}
    >
      {L((m) => m.quotes.status[viewer][status])}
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
  const { m, p, f } = useI18n();
  const x = m.quotes.terms;
  return (
    <DetailList
      rows={[
        { label: x.price, value: f.lkr(quotation.price) },
        {
          label: x.time,
          value: formatDuration(quotation.durationValue, quotation.durationUnit, p),
        },
        { label: x.canStart, value: f.date(quotation.proposedStartDate) },
        { label: x.included, value: quotation.includedServices },
        { label: x.notIncluded, value: quotation.excludedServices },
        { label: x.needs, value: quotation.additionalRequirements },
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
  const { m, t } = useI18n();
  if (attachments.length === 0) return null;
  const photos = attachments.filter((a) => a.kind === "photo");
  const documents = attachments.filter((a) => a.kind !== "photo");
  const remove = (a: JobAttachment, light: boolean) =>
    onRemove && (
      <button
        type="button"
        onClick={() => onRemove(a)}
        disabled={removing === a.id}
        aria-label={t((m) => m.common.removeFile, { name: a.filename ?? a.kind })}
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
                  alt={photo.filename ?? m.quotes.photo}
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
                {doc.filename ?? m.quotes.document}
              </a>
              <span className="text-sm text-stone-500">
                {formatSize(doc.sizeBytes, m)}
              </span>
              <Download className="size-4 text-stone-500" aria-hidden />
              {remove(doc, false)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
