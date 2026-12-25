"use client";

import Link from "@/i18n/navigation";
import { useState } from "react";
import { CalendarDays, MapPin, Paperclip, Search } from "lucide-react";
import { JobsFrame, Notice, RoleGate } from "@/components/jobs/role-gate";
import { workFieldName } from "@/components/profile/labels";
import { CardSkeleton, LoadFailed } from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES, jobHref } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { districtName } from "@/i18n/places";
import { cn } from "@/lib/cn";
import { listMyQuotations } from "@/services/quotations";
import type { QuotationSummary } from "@/types/quotation";
import { QuotationStatusBadge, formatDuration } from "./parts";

const PAGE_SIZE = 10;
type Show = "active" | "past";

/** One of the worker's quotations in a list: the whole card links to the job. */
export function QuotationRow({
  quotation: q,
}: {
  quotation: QuotationSummary;
}) {
  const { m, t, p, f } = useI18n();
  return (
    <li>
      <Link
        href={jobHref(q.job.id)}
        className="group flex flex-col gap-3 rounded-3xl bg-white p-5 ring-1 ring-stone-200 transition hover:ring-brand-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="min-w-0">
          <p className="text-sm font-semibold text-brand-700">
            {workFieldName(m, q.job.category)}
          </p>
          <h3 className="mt-1 text-lg font-bold tracking-tight text-stone-900 group-hover:text-brand-700">
            {q.job.title}
          </h3>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-600">
            <li className="flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden />
              {t((m) => m.jobs.card.place, (m) => ({
                city: q.job.city,
                district: districtName(m, q.job.district),
              }))}
            </li>
            <li className="flex items-center gap-1.5">
              <CalendarDays className="size-4" aria-hidden />
              {t((m) => m.quotes.row.canStart, { date: f.date(q.proposedStartDate) })}
            </li>
            {q.attachmentCount > 0 && (
              <li className="flex items-center gap-1.5">
                <Paperclip className="size-4" aria-hidden />
                {p((m) => m.quotes.row.files, q.attachmentCount)}
              </li>
            )}
          </ul>
          <p className="mt-2 text-sm text-stone-500">
            {q.revisedAt
              ? t((m) => m.quotes.row.sentUpdated, {
                  date: f.date(q.submittedAt),
                  updated: f.date(q.revisedAt),
                })
              : t((m) => m.quotes.row.sent, { date: f.date(q.submittedAt) })}
          </p>
        </div>
        <div className="flex shrink-0 flex-row flex-wrap items-center gap-3 sm:flex-col sm:flex-nowrap sm:items-end">
          <p className="text-xl font-bold text-stone-900">
            {f.lkr(q.price)}
          </p>
          <p className="text-sm text-stone-600">
            {formatDuration(q.durationValue, q.durationUnit, p)}
          </p>
          <QuotationStatusBadge status={q.status} viewer="worker" />
        </div>
      </Link>
    </li>
  );
}

function QuotationList({ show }: { show: Show }) {
  const [more, setMore] = useState<QuotationSummary[]>([]);
  const [page, setPage] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const { result, reload } = useApi(() => listMyQuotations(show, 0, PAGE_SIZE));
  const { m, L } = useI18n();

  if (result.state === "loading") {
    return (
      <div className="space-y-4">
        <CardSkeleton className="h-32" />
        <CardSkeleton className="h-32" />
      </div>
    );
  }
  if (result.state === "failed") return <LoadFailed onRetry={reload} />;

  const first = result.data;
  const quotations = [...first.content, ...more];
  if (quotations.length === 0) {
    return show === "active" ? (
      <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-stone-300 bg-white/60 px-6 py-16 text-center">
        <Search className="size-8 text-brand-600" aria-hidden />
        <h2 className="mt-4 text-xl font-bold text-stone-900">{m.quotes.my.noneTitle}</h2>
        <p className="mt-2 max-w-sm text-stone-600">{m.quotes.my.noneText}</p>
        <ButtonLink href={ROUTES.findJobs} className="mt-6">
          {L((m) => m.jobs.gate.findJobs)}
        </ButtonLink>
      </div>
    ) : (
      <p className="rounded-3xl bg-white p-8 text-center text-stone-600 ring-1 ring-stone-200">
        {m.quotes.my.pastEmpty}
      </p>
    );
  }

  const hasMore = quotations.length < first.totalElements;
  async function loadMore() {
    setLoadingMore(true);
    try {
      const next = await listMyQuotations(show, page + 1, PAGE_SIZE);
      setMore((m) => [...m, ...next.content]);
      setPage((p) => p + 1);
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <>
      <ul className="space-y-4">
        {quotations.map((q) => (
          <QuotationRow key={q.id} quotation={q} />
        ))}
      </ul>
      {hasMore && (
        <div className="mt-6 text-center">
          <Button variant="outline" onClick={loadMore} disabled={loadingMore}>
            {L((m) => (loadingMore ? m.common.loading : m.common.showMore))}
          </Button>
        </div>
      )}
    </>
  );
}

function MyQuotationsView() {
  const [show, setShow] = useState<Show>("active");
  const { m, L } = useI18n();
  return (
    <JobsFrame>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            {m.quotes.my.title}
          </h1>
          <p className="mt-2 text-lg text-stone-600">{m.quotes.my.intro}</p>
        </div>
        <ButtonLink href={ROUTES.findJobs}>
          <Search aria-hidden />
          {L((m) => m.jobs.gate.findJobs)}
        </ButtonLink>
      </div>
      <div
        role="tablist"
        aria-label={m.quotes.my.tabs}
        className="mt-8 mb-6 flex gap-2"
      >
        {(
          [
            ["active", L((m) => m.quotes.my.active)],
            ["past", L((m) => m.quotes.my.past)],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={show === value}
            onClick={() => setShow(value)}
            className={cn(
              "min-h-11 rounded-full px-4 text-[15px] font-semibold ring-1 transition",
              show === value
                ? "bg-brand-600 text-white ring-brand-600"
                : "bg-white text-stone-700 ring-stone-200 hover:ring-stone-300",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <QuotationList key={show} show={show} />
    </JobsFrame>
  );
}

/** /my-quotations: the worker's quotations ("My Applications" in the overview). */
export function MyQuotations() {
  const { m, L } = useI18n();
  return (
    <RoleGate
      roles={["provider"]}
      loggedOut={{ title: m.quotes.my.loggedOutTitle, text: m.quotes.my.loggedOutText }}
      wrongRole={
        <Notice
          title={m.jobs.gate.professionalsOnly}
          actions={
            <ButtonLink href={ROUTES.myJobs} size="lg" fullWidthOnMobile>
              {L((m) => m.jobs.my.title)}
            </ButtonLink>
          }
        >
          {m.quotes.my.customersText}
        </Notice>
      }
    >
      {() => <MyQuotationsView />}
    </RoleGate>
  );
}
