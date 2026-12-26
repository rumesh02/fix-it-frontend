"use client";

import Link from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ExternalLink,
  Handshake,
  Images,
  MapPin,
  Star,
  Undo2,
  X,
} from "lucide-react";
import { Busy, FormAlert, SelectInput } from "@/components/forms/controls";
import { JobStatusBadge } from "@/components/jobs/job-card";
import { RatingBadge } from "@/components/reviews/stars";
import { formatBudget } from "@/components/jobs/labels";
import { JobsFrame, Notice, RoleGate } from "@/components/jobs/role-gate";
import {
  Avatar,
  CardSkeleton,
  DetailList,
  LoadFailed,
} from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  ROUTES,
  confirmationHref,
  jobHref,
  workerHref,
} from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { districtName } from "@/i18n/places";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/cn";
import { getJob } from "@/services/jobs";
import {
  declineQuotation,
  listJobQuotations,
  selectQuotation,
  setShortlisted,
  unselectQuotation,
} from "@/services/quotations";
import type { Job } from "@/types/job";
import type { Quotation } from "@/types/quotation";
import { QuotationFiles, QuotationStatusBadge, formatDuration } from "./parts";

type Tab = "running" | "shortlist" | "declined" | "closed";
type Sort = "received" | "price_low" | "price_high" | "start" | "time";

const SORTS: Sort[] = ["price_low", "price_high", "start", "time"];

const HOURS = { hours: 1, days: 24, weeks: 168 } as const;

function sorted(list: Quotation[], sort: Sort) {
  const by: Record<Sort, (a: Quotation, b: Quotation) => number> = {
    received: () => 0,
    price_low: (a, b) => a.price - b.price,
    price_high: (a, b) => b.price - a.price,
    start: (a, b) => a.proposedStartDate.localeCompare(b.proposedStartDate),
    time: (a, b) =>
      a.durationValue * HOURS[a.durationUnit] -
      b.durationValue * HOURS[b.durationUnit],
  };
  // The API sends them in the order they came; a stable sort keeps that order for ties.
  return [...list].sort(by[sort]);
}

const RUNNING: Quotation["status"][] = ["pending", "selected", "accepted"];

const inTab: Record<Tab, (q: Quotation) => boolean> = {
  running: (q) => RUNNING.includes(q.status),
  shortlist: (q) => RUNNING.includes(q.status) && !!q.shortlisted,
  // Declined by the customer, or turned down by the professional they chose.
  declined: (q) => q.status === "declined" || q.status === "worker_declined",
  closed: (q) => q.status === "closed",
};

/** /jobs/[id]/quotations: the customer compares a job's quotations and chooses. */
export function CompareQuotations() {
  const { id } = useParams<{ id: string }>();
  const { m, L } = useI18n();
  return (
    <RoleGate
      roles={["customer", "admin"]}
      loggedOut={{ title: m.quotes.my.loggedOutTitle, text: m.compare.loggedOutText }}
      wrongRole={
        <Notice
          title={m.compare.private}
          actions={
            <ButtonLink href={ROUTES.myQuotations} size="lg" fullWidthOnMobile>
              {L((m) => m.quotes.my.title)}
            </ButtonLink>
          }
        >
          {m.compare.privateText}
        </Notice>
      }
    >
      {(user) => <CompareLoader id={id} readOnly={user.role === "admin"} />}
    </RoleGate>
  );
}

function CompareLoader({ id, readOnly }: { id: string; readOnly: boolean }) {
  const load = () => Promise.all([getJob(id), listJobQuotations(id)]);
  const { result, reload, set } = useApi(load);
  const { m, L } = useI18n();
  if (result.state === "loading") {
    return (
      <JobsFrame wide>
        <CardSkeleton className="h-40" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <CardSkeleton className="h-96" />
          <CardSkeleton className="h-96" />
        </div>
      </JobsFrame>
    );
  }
  if (result.state === "failed") {
    const notFound =
      result.error instanceof ApiError &&
      [403, 404].includes(result.error.status);
    return (
      <JobsFrame>
        {notFound ? (
          <Notice
            title={m.compare.notFound}
            actions={
              <ButtonLink href={ROUTES.myJobs} size="lg" fullWidthOnMobile>
                {L((m) => m.compare.goToMyJobs)}
              </ButtonLink>
            }
          />
        ) : (
          <LoadFailed onRetry={reload} />
        )}
      </JobsFrame>
    );
  }
  const [job, quotations] = result.data;
  return (
    <CompareView
      job={job}
      quotations={quotations}
      readOnly={readOnly}
      // After a change, load both again quietly: the job's status may have moved too.
      refresh={async () => set(await load())}
    />
  );
}

function CompareView({
  job,
  quotations,
  readOnly,
  refresh,
}: {
  job: Job;
  quotations: Quotation[];
  readOnly: boolean;
  refresh: () => Promise<void>;
}) {
  const [tab, setTab] = useState<Tab>(
    job.status === "cancelled" ? "closed" : "running",
  );
  const [sort, setSort] = useState<Sort>("received");
  const { m, L, t, f } = useI18n();
  const x = m.compare;
  const selected = quotations.find((q) => q.status === "selected");
  const booked = quotations.find((q) => q.status === "accepted");
  const tabs = (["running", "shortlist", "declined", "closed"] as const)
    .map((value) => ({
      value,
      label: L((m) => m.compare.tabs[value]),
      count: quotations.filter(inTab[value]).length,
    }))
    .filter((t) => t.value === "running" || t.count > 0 || t.value === tab);
  const shown = useMemo(
    () => sorted(quotations.filter(inTab[tab]), sort),
    [quotations, tab, sort],
  );

  return (
    <JobsFrame wide>
      <Link
        href={jobHref(job.id)}
        className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-stone-700 hover:text-stone-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {L((m) => m.quoteForm.backToJob, undefined, "start")}
      </Link>

      <header className="mt-4 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <JobStatusBadge status={job.status} />
          <p className="text-[15px] text-stone-600">
            {t((m) => m.compare.yourBudget, {
              budget: formatBudget(job.budget, { m, f, t }),
            })}
          </p>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance text-stone-900 sm:text-4xl">
          {m.quotes.panel.compare}
        </h1>
        <p className="mt-2 text-lg text-stone-600">{job.title}</p>
        <p className="mt-4 text-[15px] text-stone-600">
          {readOnly ? x.adminNote : x.privacyNote}
        </p>
      </header>

      {selected && (
        <div className="mt-6 flex flex-col gap-4 rounded-3xl bg-emerald-50 p-6 ring-1 ring-emerald-200 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-emerald-900">
            <span className="font-semibold">
              {t((m) => m.compare.selected, {
                name: selected.worker.name,
                price: f.lkr(selected.price),
              })}
            </span>{" "}
            {x.selectedText}
          </p>
          {!readOnly && (
            <div className="flex shrink-0 flex-col gap-2">
              <ButtonLink href={confirmationHref(job.id)}>
                <Handshake aria-hidden />
                {L((m) => m.quotes.panel.confirmBooking)}
              </ButtonLink>
              <UndoSelection quotation={selected} refresh={refresh} />
            </div>
          )}
        </div>
      )}
      {booked && (
        <div className="mt-6 flex flex-col gap-4 rounded-3xl bg-emerald-50 p-6 ring-1 ring-emerald-200 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-emerald-900">
            <span className="font-semibold">
              {t((m) => m.compare.booked, {
                name: booked.worker.name,
                price: f.lkr(booked.price),
              })}
            </span>{" "}
            {x.bookedText}
          </p>
          <ButtonLink href={confirmationHref(job.id)} className="shrink-0">
            <Handshake aria-hidden />
            {L((m) => m.quotes.panel.booking)}
          </ButtonLink>
        </div>
      )}

      {quotations.length === 0 ? (
        <p className="mt-6 rounded-3xl bg-white p-8 text-center text-stone-600 ring-1 ring-stone-200">
          {x.noneYet}
        </p>
      ) : (
        <>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
            <div
              role="tablist"
              aria-label={m.quotes.my.tabs}
              className="flex flex-wrap gap-2"
            >
              {tabs.map((tb) => (
                <button
                  key={tb.value}
                  type="button"
                  role="tab"
                  aria-selected={tab === tb.value}
                  onClick={() => setTab(tb.value)}
                  className={cn(
                    "min-h-11 rounded-full px-4 text-[15px] font-semibold ring-1 transition",
                    tab === tb.value
                      ? "bg-brand-600 text-white ring-brand-600"
                      : "bg-white text-stone-700 ring-stone-200 hover:ring-stone-300",
                  )}
                >
                  {tb.label} ({f.number(tb.count)})
                </button>
              ))}
            </div>
            <SelectInput
              label={L((m) => m.compare.sortBy, undefined, "start")}
              // The list's own first entry ("Order received") stands for the default order.
              value={sort === "received" ? "" : sort}
              onChange={(value) => setSort((value || "received") as Sort)}
              options={SORTS.map((value) => ({ value, label: x.sorts[value] }))}
              placeholder={x.sorts.received}
              className="w-full sm:w-64"
            />
          </div>

          {shown.length === 0 ? (
            <p className="mt-6 rounded-3xl bg-white p-8 text-center text-stone-600 ring-1 ring-stone-200">
              {tab === "shortlist" ? x.shortlistEmpty : x.noneHere}
            </p>
          ) : (
            <>
              {shown.length > 1 && <AtAGlance quotations={shown} />}
              <ul className="mt-6 grid gap-6 md:grid-cols-2">
                {shown.map((q) => (
                  <QuotationCard
                    key={q.id}
                    quotation={q}
                    job={job}
                    readOnly={readOnly}
                    refresh={refresh}
                  />
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </JobsFrame>
  );
}

/** The quotations side by side in one table. */
function AtAGlance({ quotations }: { quotations: Quotation[] }) {
  const lowest = Math.min(...quotations.map((q) => q.price));
  const { m, L, p, f } = useI18n();
  const x = m.compare.table;
  return (
    <div className="mt-6 overflow-x-auto rounded-3xl bg-white ring-1 ring-stone-200">
      <table className="w-full min-w-[44rem] text-left text-[15px]">
        <caption className="sr-only">{x.caption}</caption>
        <thead className="border-b border-stone-200 text-sm text-stone-500">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">
              {L((m) => m.compare.table.professional, undefined, "start")}
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              {L((m) => m.compare.table.rating, undefined, "start")}
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              {L((m) => m.compare.table.price, undefined, "start")}
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              {L((m) => m.compare.table.time, undefined, "start")}
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              {L((m) => m.compare.table.canStart, undefined, "start")}
            </th>
          </tr>
        </thead>
        <tbody>
          {quotations.map((q) => (
            <tr key={q.id} className="border-b border-stone-100 last:border-0">
              <th
                scope="row"
                className="px-5 py-3 font-semibold text-stone-900"
              >
                <a
                  href={`#quotation-${q.id}`}
                  className="hover:text-brand-700 hover:underline"
                >
                  {q.worker.name}
                </a>
                {q.shortlisted && (
                  <Star
                    className="ml-1.5 inline size-4 fill-amber-400 text-amber-500"
                    aria-label={x.shortlisted}
                  />
                )}
              </th>
              <td className="px-5 py-3">
                <RatingBadge rating={q.worker.rating} />
              </td>
              <td className="px-5 py-3 text-stone-900">
                {f.lkr(q.price)}
                {q.price === lowest && quotations.length > 1 && (
                  <span className="ml-2 text-sm text-stone-500">
                    {L((m) => m.compare.table.lowest, undefined, "start")}
                  </span>
                )}
              </td>
              <td className="px-5 py-3 text-stone-700">
                {formatDuration(q.durationValue, q.durationUnit, p)}
              </td>
              <td className="px-5 py-3 text-stone-700">
                {f.date(q.proposedStartDate)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Confirm = "select" | "decline" | null;

function QuotationCard({
  quotation: q,
  job,
  readOnly,
  refresh,
}: {
  quotation: Quotation;
  job: Job;
  readOnly: boolean;
  refresh: () => Promise<void>;
}) {
  const [confirm, setConfirm] = useState<Confirm>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L, t, p, f } = useI18n();
  const x = m.compare.card;
  const w = q.worker;
  const pending = q.status === "pending";
  const canSelect = pending && job.status === "applications_received";

  async function act(name: string, action: () => Promise<unknown>) {
    setBusy(name);
    setProblem(null);
    try {
      await action();
      await refresh();
      setConfirm(null);
    } catch (error) {
      setProblem(errorMessage(error, x.failed));
    } finally {
      setBusy(null);
    }
  }

  return (
    <li
      id={`quotation-${q.id}`}
      className={cn(
        "flex min-w-0 scroll-mt-28 flex-col rounded-3xl bg-white p-6 ring-1",
        q.status === "selected" ? "ring-2 ring-emerald-400" : "ring-stone-200",
      )}
    >
      <div className="flex items-start gap-4">
        <Avatar
          name={w.name}
          photoUrl={w.photoUrl}
          className="size-14 text-lg"
        />
        <div className="min-w-0 flex-1">
          <a
            href={workerHref(w.id)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-lg font-bold wrap-anywhere text-stone-900 hover:text-brand-700 hover:underline [&_svg]:shrink-0"
          >
            {w.name}
            <ExternalLink
              className="size-4 text-stone-500"
              aria-label={x.opensProfile}
            />
          </a>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-600">
            <RatingBadge rating={w.rating} />
            {w.verified && (
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <BadgeCheck className="size-4" aria-hidden />
                {L((m) => m.compare.card.verified)}
              </span>
            )}
            {w.experience && (
              <span>
                {t((m) => m.compare.card.experience, (m) => ({
                  experience:
                    (m.register.experience as Record<string, string>)[w.experience!] ??
                    w.experience!,
                }))}
              </span>
            )}
            {w.baseDistrict && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" aria-hidden />
                {w.baseCity
                  ? t((m) => m.jobs.card.place, (m) => ({
                      city: w.baseCity!,
                      district: districtName(m, w.baseDistrict!),
                    }))
                  : districtName(m, w.baseDistrict)}
                {w.travelAvailable && x.travels}
              </span>
            )}
          </p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-stone-500">
            <span className="inline-flex items-center gap-1">
              <Images className="size-3.5" aria-hidden />
              {p((m) => m.compare.card.portfolio, w.portfolioCount)}
            </span>
            <span>
              {t((m) => m.compare.card.memberSince, {
                year: new Date(w.memberSince).getFullYear(),
              })}
            </span>
          </p>
        </div>
        {!readOnly && (pending || q.status === "selected") && (
          <button
            type="button"
            aria-pressed={!!q.shortlisted}
            aria-label={q.shortlisted ? x.removeShortlist : x.addShortlist}
            disabled={busy !== null}
            onClick={() =>
              act("shortlist", () => setShortlisted(q.id, !q.shortlisted))
            }
            className="grid size-11 shrink-0 place-items-center rounded-full text-stone-500 ring-1 ring-stone-200 hover:text-amber-500 disabled:opacity-50"
          >
            <Star
              className={cn(
                "size-5",
                q.shortlisted && "fill-amber-400 text-amber-500",
              )}
              aria-hidden
            />
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <QuotationStatusBadge status={q.status} viewer="customer" />
        <span className="text-sm text-stone-500">
          {t((m) => m.compare.card.sent, { date: f.date(q.submittedAt) })}
          {q.revisedAt && (
            <span className="ml-2 font-semibold text-amber-700">
              {t((m) => m.compare.card.updated, { date: f.date(q.revisedAt) })}
            </span>
          )}
        </span>
      </div>

      <p className="mt-4 text-3xl font-bold tracking-tight text-stone-900">
        {f.lkr(q.price)}
      </p>
      <div className="mt-4">
        <DetailList
          rows={[
            {
              label: m.quotes.terms.time,
              value: formatDuration(q.durationValue, q.durationUnit, p),
            },
            { label: m.quotes.terms.canStart, value: f.date(q.proposedStartDate) },
          ]}
        />
      </div>
      <p className="mt-5 text-sm font-medium text-stone-500">{x.plan}</p>
      <p className="mt-1 text-[15px] leading-relaxed whitespace-pre-line text-stone-800">
        {q.proposal}
      </p>
      <div className="mt-5">
        <DetailList
          rows={[
            { label: m.quotes.terms.included, value: q.includedServices },
            { label: m.quotes.terms.notIncluded, value: q.excludedServices },
            { label: x.needs, value: q.additionalRequirements },
          ]}
        />
      </div>
      {q.attachments.length > 0 && (
        <div className="mt-5">
          <QuotationFiles attachments={q.attachments} />
        </div>
      )}

      {problem && (
        <div className="mt-5">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}

      {!readOnly && pending && confirm === null && (
        <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
          {canSelect && (
            <Button className="flex-1" onClick={() => setConfirm("select")}>
              <Check aria-hidden />
              {L((m) => m.compare.card.select)}
            </Button>
          )}
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setConfirm("decline")}
          >
            <X aria-hidden />
            {L((m) => m.compare.card.decline)}
          </Button>
        </div>
      )}
      {!readOnly &&
        pending &&
        job.status === "awaiting_confirmation" &&
        confirm === null && (
          <p className="mt-3 text-sm text-stone-500">
            {x.selectedAnother}
          </p>
        )}

      {confirm === "select" && (
        <ConfirmBox
          title={t((m) => m.compare.card.selectTitle, { name: w.name, price: f.lkr(q.price) })}
          text={x.selectText}
          yes={L((m) => m.compare.card.selectYes)}
          busy={busy === "select"}
          onYes={() => act("select", () => selectQuotation(q.id))}
          onNo={() => setConfirm(null)}
        />
      )}
      {confirm === "decline" && (
        <ConfirmBox
          title={x.declineTitle}
          text={t((m) => m.compare.card.declineText, { name: w.name })}
          yes={L((m) => m.compare.card.declineYes)}
          busy={busy === "decline"}
          onYes={() => act("decline", () => declineQuotation(q.id))}
          onNo={() => setConfirm(null)}
        />
      )}
    </li>
  );
}

function ConfirmBox({
  title,
  text,
  yes,
  busy,
  onYes,
  onNo,
}: {
  title: string;
  text: string;
  yes: ReactNode;
  busy: boolean;
  onYes: () => void;
  onNo: () => void;
}) {
  const { L } = useI18n();
  return (
    <div className="mt-6 rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
      <p className="text-[15px] font-semibold text-stone-900">{title}</p>
      <p className="mt-1 text-[15px] text-stone-600">{text}</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" onClick={onYes} disabled={busy}>
          {busy ? <Busy>{L((m) => m.compare.card.pleaseWait)}</Busy> : yes}
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          onClick={onNo}
          disabled={busy}
        >
          {L((m) => m.compare.card.goBack)}
        </Button>
      </div>
    </div>
  );
}

function UndoSelection({
  quotation,
  refresh,
}: {
  quotation: Quotation;
  refresh: () => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L } = useI18n();
  async function undo() {
    setBusy(true);
    setProblem(null);
    try {
      await unselectQuotation(quotation.id);
      await refresh();
    } catch (error) {
      setProblem(errorMessage(error, m.compare.card.failed));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex shrink-0 flex-col gap-2">
      <Button variant="outline" onClick={undo} disabled={busy}>
        {busy ? (
          <Busy>{L((m) => m.compare.card.undoing)}</Busy>
        ) : (
          <>
            <Undo2 aria-hidden />
            {L((m) => m.compare.card.undo)}
          </>
        )}
      </Button>
      {problem && <p className="text-sm text-red-700">{problem}</p>}
    </div>
  );
}
