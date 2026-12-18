"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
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
import { formatBudget, formatLkr } from "@/components/jobs/labels";
import { JobsFrame, Notice, RoleGate } from "@/components/jobs/role-gate";
import { formatDate } from "@/components/profile/labels";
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

const SORTS: { value: Sort; label: string }[] = [
  { value: "received", label: "Order received" },
  { value: "price_low", label: "Lowest price" },
  { value: "price_high", label: "Highest price" },
  { value: "start", label: "Earliest start" },
  { value: "time", label: "Quickest to finish" },
];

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
  return (
    <RoleGate
      roles={["customer", "admin"]}
      loggedOut={{
        title: "Log in to see your quotations",
        text: "The quotations for your jobs are here once you log in.",
      }}
      wrongRole={
        <Notice
          title="Quotations are private"
          actions={
            <ButtonLink href={ROUTES.myQuotations} size="lg" fullWidthOnMobile>
              My quotations
            </ButtonLink>
          }
        >
          Only the customer who posted a job sees its quotations.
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
            title="We couldn't find this job"
            actions={
              <ButtonLink href={ROUTES.myJobs} size="lg" fullWidthOnMobile>
                Go to my jobs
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
  const selected = quotations.find((q) => q.status === "selected");
  const booked = quotations.find((q) => q.status === "accepted");
  const tabs = (
    [
      ["running", "In the running"],
      ["shortlist", "Shortlist"],
      ["declined", "Declined"],
      ["closed", "Closed"],
    ] as const
  )
    .map(([value, label]) => ({
      value,
      label,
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
        Back to the job
      </Link>

      <header className="mt-4 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <JobStatusBadge status={job.status} />
          <p className="text-[15px] text-stone-600">
            Your budget: {formatBudget(job.budget)}
          </p>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance text-stone-900 sm:text-4xl">
          Compare quotations
        </h1>
        <p className="mt-2 text-lg text-stone-600">{job.title}</p>
        <p className="mt-4 text-[15px] text-stone-600">
          {readOnly
            ? "You're seeing these quotations as an admin."
            : "Prices and plans are private: each professional sees only their own. Nothing is picked for you; you choose."}
        </p>
      </header>

      {selected && (
        <div className="mt-6 flex flex-col gap-4 rounded-3xl bg-emerald-50 p-6 ring-1 ring-emerald-200 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-emerald-900">
            <span className="font-semibold">
              You selected {selected.worker.name} for{" "}
              {formatLkr(selected.price)}.
            </span>{" "}
            Next, you both confirm; you add the job&apos;s address when you do.
            The job takes no new quotations meanwhile, and until you both
            confirm you can change your mind.
          </p>
          {!readOnly && (
            <div className="flex shrink-0 flex-col gap-2">
              <ButtonLink href={confirmationHref(job.id)}>
                <Handshake aria-hidden />
                Confirm the booking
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
              Booked with {booked.worker.name} for {formatLkr(booked.price)}.
            </span>{" "}
            You both confirmed, so the other quotations are closed.
          </p>
          <ButtonLink href={confirmationHref(job.id)} className="shrink-0">
            <Handshake aria-hidden />
            Booking and contacts
          </ButtonLink>
        </div>
      )}

      {quotations.length === 0 ? (
        <p className="mt-6 rounded-3xl bg-white p-8 text-center text-stone-600 ring-1 ring-stone-200">
          No quotations yet. You&apos;ll find them here as professionals send
          them.
        </p>
      ) : (
        <>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
            <div
              role="tablist"
              aria-label="Which quotations"
              className="flex flex-wrap gap-2"
            >
              {tabs.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.value}
                  onClick={() => setTab(t.value)}
                  className={cn(
                    "min-h-11 rounded-full px-4 text-[15px] font-semibold ring-1 transition",
                    tab === t.value
                      ? "bg-brand-600 text-white ring-brand-600"
                      : "bg-white text-stone-700 ring-stone-200 hover:ring-stone-300",
                  )}
                >
                  {t.label} ({t.count})
                </button>
              ))}
            </div>
            <SelectInput
              label="Sort by"
              // The list's own first entry ("Order received") stands for the default order.
              value={sort === "received" ? "" : sort}
              onChange={(value) => setSort((value || "received") as Sort)}
              options={SORTS.filter((option) => option.value !== "received")}
              placeholder="Order received"
              className="w-full sm:w-64"
            />
          </div>

          {shown.length === 0 ? (
            <p className="mt-6 rounded-3xl bg-white p-8 text-center text-stone-600 ring-1 ring-stone-200">
              {tab === "shortlist"
                ? "Nothing shortlisted yet. Tap the star on a quotation to keep it here."
                : "No quotations here."}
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
  return (
    <div className="mt-6 overflow-x-auto rounded-3xl bg-white ring-1 ring-stone-200">
      <table className="w-full min-w-[44rem] text-left text-[15px]">
        <caption className="sr-only">The quotations at a glance</caption>
        <thead className="border-b border-stone-200 text-sm text-stone-500">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">
              Professional
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Rating
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Price
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Time
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Can start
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
                    aria-label="Shortlisted"
                  />
                )}
              </th>
              <td className="px-5 py-3">
                <RatingBadge rating={q.worker.rating} />
              </td>
              <td className="px-5 py-3 text-stone-900">
                {formatLkr(q.price)}
                {q.price === lowest && quotations.length > 1 && (
                  <span className="ml-2 text-sm text-stone-500">lowest</span>
                )}
              </td>
              <td className="px-5 py-3 text-stone-700">
                {formatDuration(q.durationValue, q.durationUnit)}
              </td>
              <td className="px-5 py-3 text-stone-700">
                {formatDate(q.proposedStartDate)}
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
      setProblem(errorMessage(error, "That didn't work. Please try again."));
    } finally {
      setBusy(null);
    }
  }

  return (
    <li
      id={`quotation-${q.id}`}
      className={cn(
        "flex scroll-mt-28 flex-col rounded-3xl bg-white p-6 ring-1",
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
            className="inline-flex items-center gap-1.5 text-lg font-bold text-stone-900 hover:text-brand-700 hover:underline"
          >
            {w.name}
            <ExternalLink
              className="size-4 text-stone-400"
              aria-label="(opens their profile in a new tab)"
            />
          </a>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-600">
            <RatingBadge rating={w.rating} />
            {w.verified && (
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <BadgeCheck className="size-4" aria-hidden />
                Verified
              </span>
            )}
            {w.experience && <span>{w.experience} experience</span>}
            {w.baseDistrict && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" aria-hidden />
                {w.baseCity ? `${w.baseCity}, ` : ""}
                {w.baseDistrict}
                {w.travelAvailable && " · travels"}
              </span>
            )}
          </p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-stone-500">
            <span className="inline-flex items-center gap-1">
              <Images className="size-3.5" aria-hidden />
              {w.portfolioCount} past job{w.portfolioCount === 1 ? "" : "s"} in
              portfolio
            </span>
            <span>Member since {new Date(w.memberSince).getFullYear()}</span>
          </p>
        </div>
        {!readOnly && (pending || q.status === "selected") && (
          <button
            type="button"
            aria-pressed={!!q.shortlisted}
            aria-label={
              q.shortlisted ? "Remove from shortlist" : "Add to shortlist"
            }
            disabled={busy !== null}
            onClick={() =>
              act("shortlist", () => setShortlisted(q.id, !q.shortlisted))
            }
            className="grid size-11 shrink-0 place-items-center rounded-full text-stone-400 ring-1 ring-stone-200 hover:text-amber-500 disabled:opacity-50"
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
          Sent {formatDate(q.submittedAt)}
          {q.revisedAt && (
            <span className="ml-2 font-semibold text-amber-700">
              Updated {formatDate(q.revisedAt)}
            </span>
          )}
        </span>
      </div>

      <p className="mt-4 text-3xl font-bold tracking-tight text-stone-900">
        {formatLkr(q.price)}
      </p>
      <div className="mt-4">
        <DetailList
          rows={[
            {
              label: "Time to finish",
              value: formatDuration(q.durationValue, q.durationUnit),
            },
            { label: "Can start", value: formatDate(q.proposedStartDate) },
          ]}
        />
      </div>
      <p className="mt-5 text-sm font-medium text-stone-500">Their plan</p>
      <p className="mt-1 text-[15px] leading-relaxed whitespace-pre-line text-stone-800">
        {q.proposal}
      </p>
      <div className="mt-5">
        <DetailList
          rows={[
            { label: "Included", value: q.includedServices },
            { label: "Not included", value: q.excludedServices },
            { label: "Needs from you", value: q.additionalRequirements },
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
              Select
            </Button>
          )}
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setConfirm("decline")}
          >
            <X aria-hidden />
            Decline
          </Button>
        </div>
      )}
      {!readOnly &&
        pending &&
        job.status === "awaiting_confirmation" &&
        confirm === null && (
          <p className="mt-3 text-sm text-stone-500">
            You&apos;ve selected another professional. Undo that to choose this
            one.
          </p>
        )}

      {confirm === "select" && (
        <ConfirmBox
          title={`Select ${w.name} for ${formatLkr(q.price)}?`}
          text="The job stops taking new quotations while you both confirm. The others stay as they are, and you can undo this until you both confirm."
          yes="Yes, select"
          busy={busy === "select"}
          onYes={() => act("select", () => selectQuotation(q.id))}
          onNo={() => setConfirm(null)}
        />
      )}
      {confirm === "decline" && (
        <ConfirmBox
          title="Decline this quotation?"
          text={`${w.name} will see that you didn't choose it. This can't be undone.`}
          yes="Yes, decline"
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
  yes: string;
  busy: boolean;
  onYes: () => void;
  onNo: () => void;
}) {
  return (
    <div className="mt-6 rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
      <p className="text-[15px] font-semibold text-stone-900">{title}</p>
      <p className="mt-1 text-[15px] text-stone-600">{text}</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" onClick={onYes} disabled={busy}>
          {busy ? <Busy>Please wait…</Busy> : yes}
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          onClick={onNo}
          disabled={busy}
        >
          Go back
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
  async function undo() {
    setBusy(true);
    setProblem(null);
    try {
      await unselectQuotation(quotation.id);
      await refresh();
    } catch (error) {
      setProblem(errorMessage(error, "That didn't work. Please try again."));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex shrink-0 flex-col gap-2">
      <Button variant="outline" onClick={undo} disabled={busy}>
        {busy ? (
          <Busy>Undoing…</Busy>
        ) : (
          <>
            <Undo2 aria-hidden />
            Undo selection
          </>
        )}
      </Button>
      {problem && <p className="text-sm text-red-700">{problem}</p>}
    </div>
  );
}
