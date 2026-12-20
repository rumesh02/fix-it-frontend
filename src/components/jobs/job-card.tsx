import Image from "next/image";
import Link from "@/i18n/navigation";
import {
  CalendarDays,
  FileText,
  Images,
  MapPin,
  MessageSquareQuote,
  Mic,
  Send,
  Wallet,
} from "lucide-react";
import { workFieldName } from "@/components/profile/labels";
import { WORK_FIELDS } from "@/constants/work-fields";
import { jobHref } from "@/constants/routes";
import { useI18n } from "@/i18n/client";
import { districtName } from "@/i18n/places";
import { cn } from "@/lib/cn";
import type { JobStatus, JobSummary } from "@/types/job";
import { formatBudget, postedAgo } from "./labels";

const STATUS_STYLE: Partial<Record<JobStatus, string>> = {
  open: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  applications_received: "bg-brand-50 text-brand-800 ring-brand-200",
  assigned: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  scheduled: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  in_progress: "bg-brand-50 text-brand-800 ring-brand-200",
  cancelled: "bg-stone-100 text-stone-600 ring-stone-200",
  completed: "bg-stone-100 text-stone-700 ring-stone-200",
  disputed: "bg-red-50 text-red-800 ring-red-200",
};

export function JobStatusBadge({ status }: { status: JobStatus }) {
  const { L } = useI18n();
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ring-1",
        STATUS_STYLE[status] ?? "bg-amber-50 text-amber-800 ring-amber-200",
      )}
    >
      {L((m) => m.labels.status[status])}
    </span>
  );
}

/** A job in a list: the whole card links to the job. */
export function JobCard({
  job,
  showStatus = false,
}: {
  job: JobSummary;
  showStatus?: boolean;
}) {
  const i18n = useI18n();
  const { m, L, t, p, f } = i18n;
  const Icon = WORK_FIELDS.find((w) => w.slug === job.category)?.icon;
  return (
    <li>
      <Link
        href={jobHref(job.id)}
        className="group flex gap-4 rounded-3xl bg-white p-4 ring-1 ring-stone-200 transition hover:ring-brand-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:gap-5 sm:p-5"
      >
        <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-brand-50 sm:size-28">
          {job.coverPhotoUrl ? (
            <Image
              src={job.coverPhotoUrl}
              alt=""
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            Icon && (
              <Icon
                className="absolute inset-0 m-auto size-8 text-brand-600"
                aria-hidden
              />
            )
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <p className="text-sm font-semibold text-brand-700">
              {workFieldName(m, job.category)}
              {job.subcategory && (
                <span className="font-normal text-stone-500">
                  {" "}
                  · {job.subcategory}
                </span>
              )}
            </p>
            {showStatus && <JobStatusBadge status={job.status} />}
            {job.myQuotation && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-800 ring-1 ring-brand-200">
                <Send className="size-3.5" aria-hidden />
                {L((m) => m.jobs.card.youQuoted)}
              </span>
            )}
          </div>
          <h3 className="mt-1 text-lg font-bold tracking-tight text-stone-900 group-hover:text-brand-700">
            {job.title}
          </h3>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-600">
            <li className="flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden />
              {t((m) => m.jobs.card.place, (m) => ({
                city: job.city,
                district: districtName(m, job.district),
              }))}
            </li>
            <li className="flex items-center gap-1.5">
              <CalendarDays className="size-4" aria-hidden />
              {t((m) => m.jobs.card.from, { date: f.date(job.preferredStartDate) })}
            </li>
            <li className="flex items-center gap-1.5">
              <Wallet className="size-4" aria-hidden />
              {formatBudget(job.budget, i18n)}
            </li>
          </ul>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-500">
            <span>{t((m) => m.jobs.card.posted, { when: postedAgo(job.postedAt, i18n) })}</span>
            {!!job.quotationCount && (
              <span className="flex items-center gap-1 font-semibold text-brand-700">
                <MessageSquareQuote className="size-4" aria-hidden />
                {p((m) => m.jobs.card.quotations, job.quotationCount)}
              </span>
            )}
            {job.photoCount > 0 && (
              <span className="flex items-center gap-1">
                <Images className="size-4" aria-hidden />
                {p((m) => m.jobs.card.photos, job.photoCount)}
              </span>
            )}
            {job.documentCount > 0 && (
              <span className="flex items-center gap-1">
                <FileText className="size-4" aria-hidden />
                {p((m) => m.jobs.card.pdfs, job.documentCount)}
              </span>
            )}
            {job.hasVoiceNote && (
              <span className="flex items-center gap-1">
                <Mic className="size-4" aria-hidden />
                {m.jobs.card.voiceNote}
              </span>
            )}
          </p>
        </div>
      </Link>
    </li>
  );
}
