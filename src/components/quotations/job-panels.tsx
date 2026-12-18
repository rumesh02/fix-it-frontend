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
import { formatDate } from "@/components/profile/labels";
import { SectionCard } from "@/components/profile/parts";
import { formatLkr } from "@/components/jobs/labels";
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
import { getMyQuotation, withdrawQuotation } from "@/services/quotations";
import type { Job, JobStatus } from "@/types/job";
import type { Quotation } from "@/types/quotation";
import { QuotationFiles, QuotationStatusBadge, formatDuration } from "./parts";

/** Beside a job, for a worker: send a quotation, or see, change and withdraw theirs. */
export function WorkerQuotePanel({ job }: { job: Job }) {
  const { result, reload, set } = useApi(() => getMyQuotation(job.id));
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
      <SectionCard title="Your quotation">
        <p className="text-[15px] text-stone-600">
          We couldn&apos;t load your quotation just now.
        </p>
        <Button variant="outline" className="mt-4 w-full" onClick={reload}>
          Try again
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
    <SectionCard title="Interested?">
      <p className="flex gap-3 text-[15px] text-stone-700">
        <MessageSquareQuote
          className="mt-0.5 size-5 shrink-0 text-brand-600"
          aria-hidden
        />
        {mine.canQuote
          ? "Send your price and plan. Only the customer sees it; other professionals never do."
          : mine.reason}
      </p>
      {mine.canQuote ? (
        <ButtonLink href={quoteHref(job.id)} className="mt-5 w-full">
          Send a quotation
          <ArrowRight aria-hidden />
        </ButtonLink>
      ) : (
        <ButtonLink
          href={ROUTES.profile}
          variant="outline"
          className="mt-5 w-full"
        >
          Go to my profile
        </ButtonLink>
      )}
    </SectionCard>
  );
}

const WORKER_NOTE: Partial<Record<Quotation["status"], string>> = {
  selected:
    "The customer chose you. Next, you both confirm the job; you'll get the customer's address and phone number then.",
  accepted:
    "You've both confirmed: the job is yours. The address and the customer's phone number are with the booking.",
  declined: "The customer decided not to go ahead with your quotation.",
  worker_declined: "You turned this job down.",
  withdrawn: "You withdrew this quotation.",
  closed: "This job is closed: it was cancelled, or went to someone else.",
};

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
  const note =
    WORKER_NOTE[quotation.status] ??
    (quotation.editable
      ? "Waiting for the customer to choose. You can change or withdraw it until then."
      : "The customer has selected a professional, so quotations are on hold.");

  async function withdraw() {
    setSaving(true);
    setProblem(null);
    try {
      onChange(await withdrawQuotation(quotation.id));
      setConfirming(false);
    } catch (error) {
      setProblem(
        errorMessage(error, "We couldn't withdraw it. Please try again."),
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <SectionCard
      title="Your quotation"
      action={
        <QuotationStatusBadge status={quotation.status} viewer="worker" />
      }
    >
      <p className="text-3xl font-bold tracking-tight text-stone-900">
        {formatLkr(quotation.price)}
      </p>
      <p className="mt-1 text-[15px] text-stone-600">
        {formatDuration(quotation.durationValue, quotation.durationUnit)} · can
        start {formatDate(quotation.proposedStartDate)}
      </p>
      <p className="mt-1 text-sm text-stone-500">
        Sent {formatDate(quotation.submittedAt)}
        {quotation.revisedAt && `, updated ${formatDate(quotation.revisedAt)}`}
      </p>
      <p className="mt-4 text-[15px] text-stone-700">{note}</p>
      <details className="group mt-4">
        <summary className="min-h-11 cursor-pointer py-2 text-[15px] font-semibold text-brand-700">
          Your plan and files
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
          Review and confirm
        </ButtonLink>
      )}
      {quotation.status === "accepted" && (
        <div className="mt-5 flex flex-col gap-3">
          <ButtonLink href={progressHref(quotation.job.id)}>
            <ClipboardList aria-hidden />
            Job progress
          </ButtonLink>
          <ButtonLink
            href={confirmationHref(quotation.job.id)}
            variant="outline"
          >
            <Handshake aria-hidden />
            Booking and contacts
          </ButtonLink>
          <ButtonLink href={chatHref(quotation.job.id)} variant="outline">
            <MessagesSquare aria-hidden />
            Message the customer
          </ButtonLink>
          {quotation.job.status === "completed" && (
            <ButtonLink href={reviewHref(quotation.job.id)} variant="outline">
              <Star aria-hidden />
              Rating and review
            </ButtonLink>
          )}
        </div>
      )}
      {quotation.editable && !confirming && (
        <div className="mt-5 flex flex-col gap-3">
          <ButtonLink href={quoteHref(quotation.job.id)} variant="outline">
            <Pencil aria-hidden />
            Change quotation
          </ButtonLink>
          <Button variant="outline" onClick={() => setConfirming(true)}>
            <Undo2 aria-hidden />
            Withdraw
          </Button>
        </div>
      )}
      {confirming && (
        <div className="mt-5 rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
          <p className="text-[15px] font-semibold text-stone-900">
            Withdraw your quotation?
          </p>
          <p className="mt-1 text-[15px] text-stone-600">
            The customer won&apos;t see it any more, and you can&apos;t send
            another for this job.
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <Button onClick={withdraw} disabled={saving}>
              {saving ? <Busy>Withdrawing…</Busy> : "Yes, withdraw it"}
            </Button>
            <Button
              variant="outline"
              onClick={() => setConfirming(false)}
              disabled={saving}
            >
              Keep it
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
        All my quotations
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
  if (BOOKED.includes(job.status)) {
    return (
      <SectionCard title={job.status === "completed" ? "Completed" : "Booked"}>
        <p className="text-[15px] text-stone-700">
          {job.status === "completed"
            ? "This job is complete. Rate your professional's work to help other customers choose."
            : "You and your professional have both confirmed. Follow the visit and their updates, and check the work when they finish. Their phone number is with the booking."}
        </p>
        <div className="mt-5 flex flex-col gap-3">
          {job.mine && job.status === "completed" && (
            <ButtonLink href={reviewHref(job.id)}>
              <Star aria-hidden />
              Rating and review
            </ButtonLink>
          )}
          <ButtonLink
            href={progressHref(job.id)}
            variant={
              job.mine && job.status === "completed" ? "outline" : "primary"
            }
          >
            <ClipboardList aria-hidden />
            Job progress
          </ButtonLink>
          <ButtonLink href={confirmationHref(job.id)} variant="outline">
            <Handshake aria-hidden />
            Booking and contacts
          </ButtonLink>
          <ButtonLink href={chatHref(job.id)} variant="outline">
            <MessagesSquare aria-hidden />
            Messages
          </ButtonLink>
          <ButtonLink href={compareQuotationsHref(job.id)} variant="outline">
            <Scale aria-hidden />
            See quotations
          </ButtonLink>
        </div>
      </SectionCard>
    );
  }
  const count = job.quotationCount ?? 0;
  let text: string;
  if (job.status === "awaiting_confirmation") {
    text =
      "You've selected a professional. Confirm the booking with the job's address; until you both confirm, you can still change your mind.";
  } else if (count > 0) {
    text = `${count} quotation${count === 1 ? "" : "s"} so far. Compare them and choose; nothing is picked for you.`;
  } else {
    text =
      "No quotations yet. Professionals' quotations will show here; you compare them and choose.";
  }
  const showLink =
    count > 0 || ["awaiting_confirmation", "cancelled"].includes(job.status);
  return (
    <SectionCard title="Quotations">
      <p className="text-[15px] text-stone-700">{text}</p>
      {job.status === "awaiting_confirmation" && job.mine && (
        <ButtonLink href={confirmationHref(job.id)} className="mt-5 w-full">
          <Handshake aria-hidden />
          Confirm the booking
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
          {job.status === "awaiting_confirmation" || job.status === "cancelled"
            ? "See quotations"
            : "Compare quotations"}
        </ButtonLink>
      )}
    </SectionCard>
  );
}
