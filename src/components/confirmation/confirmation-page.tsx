"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  CheckCheck,
  CircleCheck,
  Clock,
  Handshake,
  Lock,
  Mail,
  MapPin,
  MessagesSquare,
  Phone,
  Star,
  Undo2,
  X,
} from "lucide-react";
import { Busy, FormAlert, TextArea } from "@/components/forms/controls";
import { JobStatusBadge } from "@/components/jobs/job-card";
import { JobsFrame, Notice, RoleGate } from "@/components/jobs/role-gate";
import { formatLkr } from "@/components/jobs/labels";
import { formatDate } from "@/components/profile/labels";
import {
  Avatar,
  CardSkeleton,
  LoadFailed,
  SectionCard,
} from "@/components/profile/parts";
import { QuotationTerms, formatDuration } from "@/components/quotations/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  chatHref,
  compareQuotationsHref,
  jobHref,
  reviewHref,
  workerHref,
} from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useLiveEvent } from "@/hooks/use-live";
import { ApiError } from "@/lib/api";
import {
  CONFIRMATION_LIMITS,
  confirmAsCustomer,
  confirmAsWorker,
  declineJob,
  getConfirmation,
} from "@/services/confirmation";
import { unselectQuotation } from "@/services/quotations";
import type { Confirmation, Contact } from "@/types/confirmation";
import type { AppNotification } from "@/types/notification";

/** /jobs/[id]/confirmation: both sides confirm the selected worker; afterwards, the booking and contacts. */
export function ConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <RoleGate
      roles={["customer", "provider", "admin"]}
      loggedOut={{
        title: "Log in to confirm the booking",
        text: "Confirming a job, and the contact details that come with it, are here once you log in.",
      }}
      wrongRole={null}
    >
      {() => <ConfirmationLoader id={id} />}
    </RoleGate>
  );
}

function ConfirmationLoader({ id }: { id: string }) {
  const { result, reload, set } = useApi(() => getConfirmation(id));
  // The other side acted on this job: load again, quietly.
  useLiveEvent<{ notification: AppNotification }>(
    "notification",
    ({ notification }) => {
      if (String(notification.jobId) !== id) return;
      getConfirmation(id).then(set, () => reload());
    },
  );
  if (result.state === "loading") {
    return (
      <JobsFrame wide>
        <CardSkeleton className="h-40" />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_24rem]">
          <CardSkeleton className="h-96" />
          <CardSkeleton className="h-72" />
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
            title="There's nothing to confirm here"
            actions={
              <ButtonLink href={jobHref(id)} size="lg" fullWidthOnMobile>
                Go to the job
              </ButtonLink>
            }
          >
            Either nobody has been selected for this job, or the selection
            changed.
          </Notice>
        ) : (
          <LoadFailed onRetry={reload} />
        )}
      </JobsFrame>
    );
  }
  return <ConfirmationView view={result.data} onChange={set} />;
}

function ConfirmationView({
  view,
  onChange,
}: {
  view: Confirmation;
  onChange: (view: Confirmation) => void;
}) {
  const assigned = view.status === "assigned";
  const otherName =
    view.you === "worker" ? view.customerName : view.worker.name;
  const heading = assigned
    ? "Booked"
    : view.status === "cancelled"
      ? "This job was cancelled"
      : "Confirm the booking";
  let intro: string;
  if (assigned) {
    intro =
      view.you === "admin"
        ? `${view.customerName} and ${view.worker.name} both confirmed this job.`
        : `You and ${otherName} have both confirmed. Here's how to reach each other.`;
  } else if (view.you === "worker") {
    intro =
      "The customer chose your quotation. Confirm to take the job on these terms, or turn it down.";
  } else if (view.you === "customer") {
    intro = `You chose ${view.worker.name}. You both confirm the terms below; then the job is booked and you can see each other's contact details.`;
  } else {
    intro = "You're seeing this confirmation as an admin.";
  }

  return (
    <JobsFrame wide>
      <Link
        href={jobHref(view.jobId)}
        className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-stone-700 hover:text-stone-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to the job
      </Link>

      <header className="mt-4 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
        <JobStatusBadge status={view.jobStatus} />
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance text-stone-900 sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-2 text-lg text-stone-600">{view.jobTitle}</p>
        <p className="mt-4 text-[15px] text-stone-600">{intro}</p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          <Step
            who={
              view.you === "customer"
                ? "You (customer)"
                : `${view.customerName} (customer)`
            }
            at={view.customerConfirmedAt}
          />
          <Step
            who={
              view.you === "worker"
                ? "You (professional)"
                : `${view.worker.name} (professional)`
            }
            at={view.workerConfirmedAt}
          />
        </ol>
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_24rem]">
        <div className="space-y-6">
          <SectionCard
            title={assigned ? "What you agreed" : "What you're agreeing to"}
          >
            <p className="text-3xl font-bold tracking-tight text-stone-900">
              {formatLkr(view.terms.price)}
            </p>
            <p className="mt-1 text-[15px] text-stone-600">
              {formatDuration(
                view.terms.durationValue,
                view.terms.durationUnit,
              )}{" "}
              to finish · can start {formatDate(view.terms.proposedStartDate)}
            </p>
            <h3 className="mt-6 text-sm font-medium text-stone-500">
              The plan
            </h3>
            <p className="mt-1 text-[15px] whitespace-pre-line text-stone-900">
              {view.terms.proposal}
            </p>
            <div className="mt-6">
              <QuotationTerms quotation={view.terms} />
            </div>
          </SectionCard>
          <WorkerCard view={view} />
        </div>

        <aside className="space-y-6">
          {assigned ? (
            <Contacts view={view} />
          ) : view.you === "customer" ? (
            <CustomerActions view={view} onChange={onChange} />
          ) : view.you === "worker" ? (
            <WorkerActions view={view} onChange={onChange} />
          ) : null}
          {!assigned && view.you !== "admin" && (
            <p className="flex gap-3 rounded-2xl bg-brand-50 p-4 text-[15px] text-brand-900">
              <Lock className="mt-0.5 size-5 shrink-0" aria-hidden />
              <span>
                The exact address and phone numbers are shared only once you
                have both confirmed.
              </span>
            </p>
          )}
        </aside>
      </div>
    </JobsFrame>
  );
}

function Step({ who, at }: { who: string; at: string | null }) {
  return (
    <li className="flex items-center gap-3 rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
      {at ? (
        <CircleCheck className="size-6 shrink-0 text-emerald-600" aria-hidden />
      ) : (
        <Clock className="size-6 shrink-0 text-amber-600" aria-hidden />
      )}
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-semibold text-stone-900">
          {who}
        </span>
        <span className="block text-sm text-stone-600">
          {at ? `Confirmed ${formatDate(at)}` : "Not confirmed yet"}
        </span>
      </span>
    </li>
  );
}

function WorkerCard({ view }: { view: Confirmation }) {
  const w = view.worker;
  return (
    <SectionCard title="The professional">
      <div className="flex items-center gap-4">
        <Avatar
          name={w.name}
          photoUrl={w.photoUrl}
          className="size-16 text-xl"
        />
        <div className="min-w-0">
          <p className="text-lg font-bold text-stone-900">{w.name}</p>
          {w.verified && (
            <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700">
              <BadgeCheck className="size-4" aria-hidden />
              Verified
            </p>
          )}
        </div>
      </div>
      <ButtonLink
        href={workerHref(w.id)}
        variant="outline"
        className="mt-5 w-full"
      >
        See their profile
      </ButtonLink>
    </SectionCard>
  );
}

/** The customer gives the address and confirms; or waits, and can still undo the selection. */
function CustomerActions({
  view,
  onChange,
}: {
  view: Confirmation;
  onChange: (view: Confirmation) => void;
}) {
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  async function confirm() {
    const trimmed = address.trim();
    const found: Record<string, string> = {};
    if (!trimmed) found.exactAddress = "Enter the address where the work is.";
    else if (trimmed.length < CONFIRMATION_LIMITS.addressMin)
      found.exactAddress = "Add a bit more: house number, street and town.";
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    setProblem(null);
    try {
      onChange(
        await confirmAsCustomer(view.jobId, {
          exactAddress: trimmed,
          accessNotes: notes.trim() || undefined,
        }),
      );
    } catch (error) {
      if (error instanceof ApiError && Object.keys(error.fieldErrors).length) {
        setErrors(
          Object.fromEntries(
            Object.entries(error.fieldErrors).map(([k, v]) => [
              k,
              v.charAt(0).toUpperCase() + v.slice(1) + ".",
            ]),
          ),
        );
      } else {
        setProblem(
          errorMessage(
            error,
            "We couldn't confirm just now. Please try again.",
          ),
        );
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      {view.canConfirm ? (
        <SectionCard title="Confirm and add the address">
          <p className="text-[15px] text-stone-700">
            Where should {view.worker.name} come? Only they see it, and only
            once you&apos;ve both confirmed.
          </p>
          <TextArea
            label="Exact address"
            hint="House number, street, town"
            rows={3}
            maxLength={CONFIRMATION_LIMITS.addressMax}
            className="mt-4"
            value={address}
            onChange={setAddress}
            error={errors.exactAddress}
            autoComplete="street-address"
          />
          <TextArea
            label="Directions or access notes"
            hint="Gate colour, parking, who to ask for"
            optional
            rows={3}
            maxLength={CONFIRMATION_LIMITS.notesMax}
            className="mt-4"
            value={notes}
            onChange={setNotes}
            error={errors.accessNotes}
          />
          {problem && (
            <div className="mt-4">
              <FormAlert>{problem}</FormAlert>
            </div>
          )}
          <Button className="mt-5 w-full" onClick={confirm} disabled={saving}>
            {saving ? (
              <Busy>Confirming…</Busy>
            ) : (
              <>
                <Handshake aria-hidden />
                Confirm for {formatLkr(view.terms.price)}
              </>
            )}
          </Button>
        </SectionCard>
      ) : (
        <SectionCard title="You've confirmed">
          <p className="text-[15px] text-stone-700">
            Now it&apos;s up to {view.worker.name}. We&apos;ll let you know as
            soon as they confirm.
          </p>
          {view.address && (
            <p className="mt-4 flex gap-3 text-[15px] text-stone-700">
              <MapPin
                className="mt-0.5 size-5 shrink-0 text-stone-500"
                aria-hidden
              />
              <span>
                {view.address.exactAddress}
                {view.address.accessNotes && (
                  <span className="mt-1 block text-stone-500">
                    {view.address.accessNotes}
                  </span>
                )}
              </span>
            </p>
          )}
        </SectionCard>
      )}
      {view.canUndo && <UndoSelection view={view} />}
    </>
  );
}

function UndoSelection({ view }: { view: Confirmation }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  async function undo() {
    setSaving(true);
    setProblem(null);
    try {
      await unselectQuotation(view.terms.quotationId);
      router.push(compareQuotationsHref(view.jobId));
    } catch (error) {
      setProblem(errorMessage(error, "That didn't work. Please try again."));
      setSaving(false);
    }
  }

  if (!open) {
    return (
      <Button
        variant="outline"
        className="w-full"
        onClick={() => setOpen(true)}
      >
        <Undo2 aria-hidden />
        Choose someone else
      </Button>
    );
  }
  return (
    <ConfirmBox
      title={`Undo choosing ${view.worker.name}?`}
      text="The job takes quotations again and you can choose another. Anything you've confirmed is forgotten."
      yes="Yes, undo"
      busy={saving}
      problem={problem}
      onYes={undo}
      onNo={() => setOpen(false)}
    />
  );
}

/** The selected worker confirms, or turns the job down. */
function WorkerActions({
  view,
  onChange,
}: {
  view: Confirmation;
  onChange: (view: Confirmation) => void;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [declining, setDeclining] = useState(false);
  const [reason, setReason] = useState("");

  async function confirm() {
    setSaving(true);
    setProblem(null);
    try {
      onChange(await confirmAsWorker(view.jobId));
    } catch (error) {
      setProblem(
        errorMessage(error, "We couldn't confirm just now. Please try again."),
      );
    } finally {
      setSaving(false);
    }
  }

  async function decline() {
    setSaving(true);
    setProblem(null);
    try {
      await declineJob(view.jobId, reason);
      router.push(jobHref(view.jobId));
    } catch (error) {
      setProblem(errorMessage(error, "That didn't work. Please try again."));
      setSaving(false);
    }
  }

  return (
    <>
      {view.canConfirm ? (
        <SectionCard title="Take the job?">
          <p className="text-[15px] text-stone-700">
            By confirming, you agree to do this job for{" "}
            <span className="font-semibold">{formatLkr(view.terms.price)}</span>
            , starting {formatDate(view.terms.proposedStartDate)}, as in your
            quotation.
            {view.customerConfirmedAt
              ? " The customer has already confirmed, so the job is booked as soon as you do."
              : ""}
          </p>
          {problem && !declining && (
            <div className="mt-4">
              <FormAlert>{problem}</FormAlert>
            </div>
          )}
          <Button className="mt-5 w-full" onClick={confirm} disabled={saving}>
            {saving && !declining ? (
              <Busy>Confirming…</Busy>
            ) : (
              <>
                <Handshake aria-hidden />
                Confirm the job
              </>
            )}
          </Button>
        </SectionCard>
      ) : (
        <SectionCard title="You've confirmed">
          <p className="text-[15px] text-stone-700">
            Now it&apos;s up to the customer. We&apos;ll let you know as soon as
            they confirm; you&apos;ll get the address and phone number then.
          </p>
        </SectionCard>
      )}
      {view.canDecline &&
        (declining ? (
          <ConfirmBox
            title="Turn this job down?"
            text="The customer is told and can choose someone else. You can't quote for this job again."
            yes="Yes, turn it down"
            busy={saving}
            problem={problem}
            onYes={decline}
            onNo={() => {
              setDeclining(false);
              setProblem(null);
            }}
          >
            <TextArea
              label="Tell the customer why"
              optional
              rows={3}
              maxLength={CONFIRMATION_LIMITS.reasonMax}
              className="mt-4"
              value={reason}
              onChange={setReason}
            />
          </ConfirmBox>
        ) : (
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setDeclining(true)}
          >
            <X aria-hidden />
            Turn the job down
          </Button>
        ))}
    </>
  );
}

/** Once both have confirmed: how to reach the other side, and where the work is. */
function Contacts({ view }: { view: Confirmation }) {
  const contacts = view.contacts;
  if (!contacts) return null;
  const cards: { title: string; contact: Contact }[] =
    view.you === "customer"
      ? [{ title: "Your professional", contact: contacts.worker }]
      : view.you === "worker"
        ? [{ title: "Your customer", contact: contacts.customer }]
        : [
            { title: "Customer", contact: contacts.customer },
            { title: "Professional", contact: contacts.worker },
          ];
  const otherName =
    view.you === "customer" ? contacts.worker.name : contacts.customer.name;
  return (
    <>
      {cards.map(({ title, contact }) => (
        <SectionCard key={title} title={title}>
          <p className="text-lg font-bold text-stone-900">{contact.name}</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            {contact.phone && (
              <ContactLine icon={<Phone className="size-4.5" aria-hidden />}>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="font-semibold text-brand-700 hover:underline"
                >
                  {contact.phone}
                </a>
              </ContactLine>
            )}
            {contact.email && (
              <ContactLine icon={<Mail className="size-4.5" aria-hidden />}>
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all text-brand-700 hover:underline"
                >
                  {contact.email}
                </a>
              </ContactLine>
            )}
            {contact.otherContactName && (
              <ContactLine icon={<Phone className="size-4.5" aria-hidden />}>
                Also: {contact.otherContactName}
                {contact.otherContactPhone && `, ${contact.otherContactPhone}`}
              </ContactLine>
            )}
          </ul>
        </SectionCard>
      ))}
      {contacts.address && (
        <SectionCard title="Where the work is">
          <p className="flex gap-3 text-[15px] text-stone-800">
            <MapPin
              className="mt-0.5 size-5 shrink-0 text-stone-500"
              aria-hidden
            />
            <span className="whitespace-pre-line">
              {contacts.address.exactAddress}
            </span>
          </p>
          {contacts.address.accessNotes && (
            <p className="mt-3 text-[15px] whitespace-pre-line text-stone-600">
              {contacts.address.accessNotes}
            </p>
          )}
        </SectionCard>
      )}
      {view.you !== "admin" && view.status === "assigned" && (
        <ButtonLink href={chatHref(view.jobId)} className="w-full">
          <MessagesSquare aria-hidden />
          Message {otherName}
        </ButtonLink>
      )}
      {view.status === "assigned" &&
        (view.you === "customer" || view.jobStatus === "completed") && (
          <ButtonLink
            href={reviewHref(view.jobId)}
            variant="outline"
            className="w-full"
          >
            {view.jobStatus === "completed" ? (
              <>
                <Star aria-hidden />
                Rating and review
              </>
            ) : (
              <>
                <CheckCheck aria-hidden />
                Work finished? Mark it complete
              </>
            )}
          </ButtonLink>
        )}
    </>
  );
}

function ContactLine({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="flex items-center gap-2.5 text-stone-700">
      <span className="text-stone-500">{icon}</span>
      <span className="min-w-0">{children}</span>
    </li>
  );
}

function ConfirmBox({
  title,
  text,
  yes,
  busy,
  problem,
  onYes,
  onNo,
  children,
}: {
  title: string;
  text: string;
  yes: string;
  busy: boolean;
  problem: string | null;
  onYes: () => void;
  onNo: () => void;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-3xl bg-white p-6 ring-1 ring-stone-200">
      <p className="text-[15px] font-semibold text-stone-900">{title}</p>
      <p className="mt-1 text-[15px] text-stone-600">{text}</p>
      {children}
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      <div className="mt-4 flex flex-col gap-3">
        <Button onClick={onYes} disabled={busy}>
          {busy ? <Busy>Please wait…</Busy> : yes}
        </Button>
        <Button variant="outline" onClick={onNo} disabled={busy}>
          Go back
        </Button>
      </div>
    </div>
  );
}
