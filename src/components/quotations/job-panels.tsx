"use client";

import { useState } from "react";
import {
  ArrowRight,
  ClipboardList,
  Handshake,
  ListChecks,
  MessageSquareQuote,
  MessagesSquare,
  Pencil,
  Scale,
  Star,
  Undo2,
} from "lucide-react";
import { Busy, FormAlert } from "@/components/forms/controls";
import { SectionCard } from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  ROUTES,
  chatHref,
  compareQuotationsHref,
  confirmationHref,
  quoteHref,
  progressHref,
  reviewHref,
} from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { getMyQuotation, withdrawQuotation } from "@/services/quotations";
import type { Job, JobStatus } from "@/types/job";
import type { Quotation } from "@/types/quotation";
import { QuotationFiles, QuotationStatusBadge, formatDuration } from "./parts";

/** Beside a job, for a worker: send a quotation, or see, change and withdraw theirs. */
export function WorkerQuotePanel({ job }: { job: Job }) {
  const { result, reload, set } = useApi(() => getMyQuotation(job.id));
  const { m, L } = useI18n();
  const x = m.quotes.panel;
  if (result.state === "loading") {
    return (
      <div
        aria-hidden
        className="h-48 rounded-3xl bg-white ring-1 ring-stone-200 motion-safe:animate-pulse"
      />
    );
  }
  if (result.state === "failed") {
    return (
      <SectionCard title={x.yours}>
        <p className="text-[15px] text-stone-600">{x.loadFailed}</p>
        <Button variant="outline" className="mt-4 w-full" onClick={reload}>
          {L((m) => m.common.tryAgain)}
        </Button>
      </SectionCard>
    );
  }
  const mine = result.data;
  if (mine.quotation) {
    return (
      <YourQuotation
        quotation={mine.quotation}
        onChange={(quotation) => set({ ...mine, quotation })}
      />
    );
  }
  return (
    <SectionCard title={x.interested}>
      <p className="flex gap-3 text-[15px] text-stone-700">
        <MessageSquareQuote
          className="mt-0.5 size-5 shrink-0 text-brand-600"
          aria-hidden
        />
        <span className="min-w-0 flex-1">{mine.canQuote ? x.canQuote : mine.reason}</span>
      </p>
      {mine.canQuote ? (
        <ButtonLink href={quoteHref(job.id)} className="mt-5 w-full">
          {L((m) => m.quotes.panel.send)}
          <ArrowRight aria-hidden />
        </ButtonLink>
      ) : (
        <ButtonLink
          href={ROUTES.profile}
          variant="outline"
          className="mt-5 w-full"
        >
          {L((m) => m.quotes.panel.goToProfile)}
        </ButtonLink>
      )}
    </SectionCard>
  );
}


function YourQuotation({
  quotation,
  onChange,
}: {
  quotation: Quotation;
  onChange: (quotation: Quotation) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L, t, p, f } = useI18n();
  const x = m.quotes.panel;
  const note =
    quotation.status === "pending"
      ? quotation.editable
        ? x.notes.waiting
        : x.notes.onHold
      : x.notes[quotation.status];

  async function withdraw() {
    setSaving(true);
    setProblem(null);
    try {
      onChange(await withdrawQuotation(quotation.id));
      setConfirming(false);
    } catch (error) {
      setProblem(errorMessage(error, x.withdrawFailed));
    } finally {
      setSaving(false);
    }
  }

  return (
    <SectionCard
      title={x.yours}
      action={
        <QuotationStatusBadge status={quotation.status} viewer="worker" />
      }
    >
      <p className="text-3xl font-bold tracking-tight text-stone-900">
        {f.lkr(quotation.price)}
      </p>
      <p className="mt-1 text-[15px] text-stone-600">
        {t((m) => m.quotes.panel.summary, {
          duration: formatDuration(quotation.durationValue, quotation.durationUnit, p),
          date: f.date(quotation.proposedStartDate),
        })}
      </p>
      <p className="mt-1 text-sm text-stone-500">
        {quotation.revisedAt
          ? t((m) => m.quotes.row.sentUpdated, {
              date: f.date(quotation.submittedAt),
              updated: f.date(quotation.revisedAt),
            })
          : t((m) => m.quotes.row.sent, { date: f.date(quotation.submittedAt) })}
      </p>
      <p className="mt-4 text-[15px] text-stone-700">{note}</p>
      <details className="group mt-4">
        <summary className="min-h-11 cursor-pointer py-2 text-[15px] font-semibold text-brand-700">
          {x.planAndFiles}
        </summary>
        <p className="mt-2 text-[15px] whitespace-pre-line text-stone-800">
          {quotation.proposal}
        </p>
        <div className="mt-4">
          <QuotationFiles attachments={quotation.attachments} />
        </div>
      </details>

      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      {quotation.status === "selected" && (
        <ButtonLink
          href={confirmationHref(quotation.job.id)}
          className="mt-5 w-full"
        >
          <Handshake aria-hidden />
          {L((m) => m.quotes.panel.reviewConfirm)}
        </ButtonLink>
      )}
      {quotation.status === "accepted" && (
        <div className="mt-5 flex flex-col gap-3">
          <ButtonLink href={progressHref(quotation.job.id)}>
            <ClipboardList aria-hidden />
            {L((m) => m.quotes.panel.progress)}
          </ButtonLink>
          <ButtonLink
            href={confirmationHref(quotation.job.id)}
            variant="outline"
          >
            <Handshake aria-hidden />
            {L((m) => m.quotes.panel.booking)}
          </ButtonLink>
          <ButtonLink href={chatHref(quotation.job.id)} variant="outline">
            <MessagesSquare aria-hidden />
            {L((m) => m.quotes.panel.messageCustomer)}
          </ButtonLink>
          {quotation.job.status === "completed" && (
            <ButtonLink href={reviewHref(quotation.job.id)} variant="outline">
              <Star aria-hidden />
              {L((m) => m.quotes.panel.review)}
            </ButtonLink>
          )}
        </div>
      )}
      {quotation.editable && !confirming && (
        <div className="mt-5 flex flex-col gap-3">
          <ButtonLink href={quoteHref(quotation.job.id)} variant="outline">
            <Pencil aria-hidden />
            {L((m) => m.quotes.panel.change)}
          </ButtonLink>
          <Button variant="outline" onClick={() => setConfirming(true)}>
            <Undo2 aria-hidden />
            {L((m) => m.quotes.panel.withdraw)}
          </Button>
        </div>
      )}
      {confirming && (
        <div className="mt-5 rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
          <p className="text-[15px] font-semibold text-stone-900">{x.withdrawTitle}</p>
          <p className="mt-1 text-[15px] text-stone-600">{x.withdrawText}</p>
          <div className="mt-4 flex flex-col gap-3">
            <Button onClick={withdraw} disabled={saving}>
              {saving ? (
                <Busy>{L((m) => m.quotes.panel.withdrawing)}</Busy>
              ) : (
                L((m) => m.quotes.panel.confirmWithdraw)
              )}
            </Button>
            <Button
              variant="outline"
              onClick={() => setConfirming(false)}
              disabled={saving}
            >
              {L((m) => m.quotes.panel.keep)}
            </Button>
          </div>
        </div>
      )}
      <ButtonLink
        href={ROUTES.myQuotations}
        variant="outline"
        className="mt-3 w-full"
      >
        <ListChecks aria-hidden />
        {L((m) => m.jobs.dashboard.allQuotations)}
      </ButtonLink>
    </SectionCard>
  );
}

/** Jobs with a confirmed professional. */
const BOOKED: JobStatus[] = [
  "assigned",
  "scheduled",
  "in_progress",
  "awaiting_inspection",
  "revision_requested",
  "completed",
  "disputed",
];

/** Beside the customer's own job (or a job an admin looks at): how many quotations, and where to compare them. */
export function OwnerQuotationsPanel({ job }: { job: Job }) {
  const { m, L, p } = useI18n();
  const x = m.quotes.panel;
  if (BOOKED.includes(job.status)) {
    return (
      <SectionCard title={job.status === "completed" ? x.completed : x.booked}>
        <p className="text-[15px] text-stone-700">
          {job.status === "completed" ? x.completedText : x.bookedText}
        </p>
        <div className="mt-5 flex flex-col gap-3">
          {job.mine && job.status === "completed" && (
            <ButtonLink href={reviewHref(job.id)}>
              <Star aria-hidden />
              {L((m) => m.quotes.panel.review)}
            </ButtonLink>
          )}
          <ButtonLink
            href={progressHref(job.id)}
            variant={
              job.mine && job.status === "completed" ? "outline" : "primary"
            }
          >
            <ClipboardList aria-hidden />
            {L((m) => m.quotes.panel.progress)}
          </ButtonLink>
          <ButtonLink href={confirmationHref(job.id)} variant="outline">
            <Handshake aria-hidden />
            {L((m) => m.quotes.panel.booking)}
          </ButtonLink>
          <ButtonLink href={chatHref(job.id)} variant="outline">
            <MessagesSquare aria-hidden />
            {L((m) => m.quotes.panel.messages)}
          </ButtonLink>
          <ButtonLink href={compareQuotationsHref(job.id)} variant="outline">
            <Scale aria-hidden />
            {L((m) => m.quotes.panel.seeQuotations)}
          </ButtonLink>
        </div>
      </SectionCard>
    );
  }
  const count = job.quotationCount ?? 0;
  let text: string;
  if (job.status === "awaiting_confirmation") {
    text = x.awaitingText;
  } else if (count > 0) {
    text = p((m) => m.quotes.panel.countText, count);
  } else {
    text = x.noneText;
  }
  const showLink =
    count > 0 || ["awaiting_confirmation", "cancelled"].includes(job.status);
  return (
    <SectionCard title={x.quotations}>
      <p className="text-[15px] text-stone-700">{text}</p>
      {job.status === "awaiting_confirmation" && job.mine && (
        <ButtonLink href={confirmationHref(job.id)} className="mt-5 w-full">
          <Handshake aria-hidden />
          {L((m) => m.quotes.panel.confirmBooking)}
        </ButtonLink>
      )}
      {showLink && (
        <ButtonLink
          href={compareQuotationsHref(job.id)}
          variant={
            job.status === "awaiting_confirmation" ? "outline" : "primary"
          }
          className={
            job.status === "awaiting_confirmation"
              ? "mt-3 w-full"
              : "mt-5 w-full"
          }
        >
          <Scale aria-hidden />
          {L((m) =>
            job.status === "awaiting_confirmation" || job.status === "cancelled"
              ? m.quotes.panel.seeQuotations
              : m.quotes.panel.compare,
          )}
        </ButtonLink>
      )}
    </SectionCard>
  );
}
