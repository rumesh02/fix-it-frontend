"use client";

import Link from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  ClipboardList,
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
  progressHref,
  reviewHref,
  workerHref,
} from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useLiveEvent } from "@/hooks/use-live";
import { useI18n } from "@/i18n/client";
import { formatters } from "@/i18n/format";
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
  const { m } = useI18n();
  return (
    <RoleGate
      roles={["customer", "provider", "admin"]}
      loggedOut={{ title: m.confirm.loggedOutTitle, text: m.confirm.loggedOutText }}
      wrongRole={null}
    >
      {() => <ConfirmationLoader id={id} />}
    </RoleGate>
  );
}

function ConfirmationLoader({ id }: { id: string }) {
  const { result, reload, set } = useApi(() => getConfirmation(id));
  const { m, L } = useI18n();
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
            title={m.confirm.nothing}
            actions={
              <ButtonLink href={jobHref(id)} size="lg" fullWidthOnMobile>
                {L((m) => m.reviews.page.goToJob)}
              </ButtonLink>
            }
          >
            {m.confirm.nothingText}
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
  const { m, L, t, p, f } = useI18n();
  const x = m.confirm;
  const assigned = view.status === "assigned";
  const names = {
    customer: view.customerName,
    worker: view.worker.name,
    other: view.you === "worker" ? view.customerName : view.worker.name,
  };
  const heading = assigned
    ? x.booked
    : view.status === "cancelled"
      ? x.cancelled
      : x.confirmBooking;
  let intro: string;
  if (assigned) {
    intro = t((m) => (view.you === "admin" ? m.confirm.bookedAdmin : m.confirm.bookedYou), names);
  } else if (view.you === "worker") {
    intro = x.workerIntro;
  } else if (view.you === "customer") {
    intro = t((m) => m.confirm.customerIntro, names);
  } else {
    intro = x.adminIntro;
  }

  return (
    <JobsFrame wide>
      <Link
        href={jobHref(view.jobId)}
        className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-stone-700 hover:text-stone-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {L((m) => m.quoteForm.backToJob, undefined, "start")}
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
                ? x.youCustomer
                : t((m) => m.confirm.nameCustomer, { name: view.customerName })
            }
            at={view.customerConfirmedAt}
          />
          <Step
            who={
              view.you === "worker"
                ? x.youWorker
                : t((m) => m.confirm.nameWorker, { name: view.worker.name })
            }
            at={view.workerConfirmedAt}
          />
        </ol>
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_24rem]">
        <div className="min-w-0 space-y-6">
          <SectionCard
            title={assigned ? x.agreed : x.agreeing}
          >
            <p className="text-3xl font-bold tracking-tight text-stone-900">
              {f.lkr(view.terms.price)}
            </p>
            <p className="mt-1 text-[15px] text-stone-600">
              {t((m) => m.confirm.summary, {
                duration: formatDuration(view.terms.durationValue, view.terms.durationUnit, p),
                date: f.date(view.terms.proposedStartDate),
              })}
            </p>
            <h3 className="mt-6 text-sm font-medium text-stone-500">{x.plan}</h3>
            <p className="mt-1 text-[15px] whitespace-pre-line text-stone-900">
              {view.terms.proposal}
            </p>
            <div className="mt-6">
              <QuotationTerms quotation={view.terms} />
            </div>
          </SectionCard>
          <WorkerCard view={view} />
        </div>

        <aside className="min-w-0 space-y-6">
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
              <span className="min-w-0 flex-1">{x.privateNote}</span>
            </p>
          )}
        </aside>
      </div>
    </JobsFrame>
  );
}

function Step({ who, at }: { who: string; at: string | null }) {
  const { m, t, f } = useI18n();
  return (
    <li className="flex min-w-0 items-center gap-3 rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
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
          {at ? t((m) => m.confirm.confirmedOn, { date: f.date(at) }) : m.confirm.notConfirmed}
        </span>
      </span>
    </li>
  );
}

function WorkerCard({ view }: { view: Confirmation }) {
  const w = view.worker;
  const { m, L } = useI18n();
  return (
    <SectionCard title={m.reviews.page.theProfessional}>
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
              {L((m) => m.compare.card.verified)}
            </p>
          )}
        </div>
      </div>
      <ButtonLink
        href={workerHref(w.id)}
        variant="outline"
        className="mt-5 w-full"
      >
        {L((m) => m.reviews.page.seeProfile)}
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
  const { m, L, t, all } = useI18n();
  const x = m.confirm;
  const price = (mm: typeof m) => ({
    price: formatters(mm === all.si ? "si" : "en").lkr(view.terms.price),
  });

  async function confirm() {
    const trimmed = address.trim();
    const found: Record<string, string> = {};
    if (!trimmed) found.exactAddress = x.addressRequired;
    else if (trimmed.length < CONFIRMATION_LIMITS.addressMin)
      found.exactAddress = x.addressShort;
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
        setProblem(errorMessage(error, x.failed));
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      {view.canConfirm ? (
        <SectionCard title={x.addAddress}>
          <p className="text-[15px] text-stone-700">
            {t((m) => m.confirm.whereText, { worker: view.worker.name })}
          </p>
          <TextArea
            label={L((m) => m.confirm.address, undefined, "start")}
            hint={x.addressHint}
            rows={3}
            maxLength={CONFIRMATION_LIMITS.addressMax}
            className="mt-4"
            value={address}
            onChange={setAddress}
            error={errors.exactAddress}
            autoComplete="street-address"
          />
          <TextArea
            label={L((m) => m.confirm.access, undefined, "start")}
            hint={x.accessHint}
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
              <Busy>{L((m) => m.confirm.confirming)}</Busy>
            ) : (
              <>
                <Handshake aria-hidden />
                {L((m) => m.confirm.confirmFor, price)}
              </>
            )}
          </Button>
        </SectionCard>
      ) : (
        <SectionCard title={x.youConfirmed}>
          <p className="text-[15px] text-stone-700">
            {t((m) => m.confirm.upToWorker, { worker: view.worker.name })}
          </p>
          {view.address && (
            <p className="mt-4 flex gap-3 text-[15px] text-stone-700">
              <MapPin
                className="mt-0.5 size-5 shrink-0 text-stone-500"
                aria-hidden
              />
              <span className="min-w-0 flex-1">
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
  const { m, L, t } = useI18n();

  async function undo() {
    setSaving(true);
    setProblem(null);
    try {
      await unselectQuotation(view.terms.quotationId);
      router.push(compareQuotationsHref(view.jobId));
    } catch (error) {
      setProblem(errorMessage(error, m.compare.card.failed));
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
        {L((m) => m.confirm.chooseElse)}
      </Button>
    );
  }
  return (
    <ConfirmBox
      title={t((m) => m.confirm.undoTitle, { worker: view.worker.name })}
      text={m.confirm.undoText}
      yes={L((m) => m.confirm.undoYes)}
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
  const { m, L, r, f } = useI18n();
  const x = m.confirm;

  async function confirm() {
    setSaving(true);
    setProblem(null);
    try {
      onChange(await confirmAsWorker(view.jobId));
    } catch (error) {
      setProblem(errorMessage(error, x.failed));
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
      setProblem(errorMessage(error, m.compare.card.failed));
      setSaving(false);
    }
  }

  return (
    <>
      {view.canConfirm ? (
        <SectionCard title={x.takeJob}>
          <p className="text-[15px] text-stone-700">
            {r((m) => m.confirm.takeText, {
              price: <span className="font-semibold">{f.lkr(view.terms.price)}</span>,
              date: f.date(view.terms.proposedStartDate),
            })}
            {view.customerConfirmedAt ? x.alreadyConfirmed : ""}
          </p>
          {problem && !declining && (
            <div className="mt-4">
              <FormAlert>{problem}</FormAlert>
            </div>
          )}
          <Button className="mt-5 w-full" onClick={confirm} disabled={saving}>
            {saving && !declining ? (
              <Busy>{L((m) => m.confirm.confirming)}</Busy>
            ) : (
              <>
                <Handshake aria-hidden />
                {L((m) => m.confirm.confirmJob)}
              </>
            )}
          </Button>
        </SectionCard>
      ) : (
        <SectionCard title={x.youConfirmed}>
          <p className="text-[15px] text-stone-700">{x.upToCustomer}</p>
        </SectionCard>
      )}
      {view.canDecline &&
        (declining ? (
          <ConfirmBox
            title={x.turnDownTitle}
            text={x.turnDownText}
            yes={L((m) => m.confirm.turnDownYes)}
            busy={saving}
            problem={problem}
            onYes={decline}
            onNo={() => {
              setDeclining(false);
              setProblem(null);
            }}
          >
            <TextArea
              label={L((m) => m.confirm.why, undefined, "start")}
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
            {L((m) => m.confirm.turnDown)}
          </Button>
        ))}
    </>
  );
}

/** Once both have confirmed: how to reach the other side, and where the work is. */
function Contacts({ view }: { view: Confirmation }) {
  const contacts = view.contacts;
  const { m, L, t } = useI18n();
  const x = m.confirm;
  if (!contacts) return null;
  const cards: { title: string; contact: Contact }[] =
    view.you === "customer"
      ? [{ title: x.yourProfessional, contact: contacts.worker }]
      : view.you === "worker"
        ? [{ title: m.reviews.page.yourCustomer, contact: contacts.customer }]
        : [
            { title: x.customer, contact: contacts.customer },
            { title: x.professional, contact: contacts.worker },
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
                {t((m) => m.confirm.also, { name: contact.otherContactName })}
                {contact.otherContactPhone && `, ${contact.otherContactPhone}`}
              </ContactLine>
            )}
          </ul>
        </SectionCard>
      ))}
      {contacts.address && (
        <SectionCard title={x.where}>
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
        // The one button with a name in it: a long one takes a second line.
        <ButtonLink
          href={chatHref(view.jobId)}
          className="h-auto! min-h-11 w-full py-2 wrap-anywhere whitespace-normal!"
        >
          <MessagesSquare aria-hidden />
          {L((m) => m.confirm.message, { name: otherName })}
        </ButtonLink>
      )}
      {view.status === "assigned" && (
        <ButtonLink
          href={progressHref(view.jobId)}
          variant="outline"
          className="w-full"
        >
          <ClipboardList aria-hidden />
          {L((m) => m.quotes.panel.progress)}
        </ButtonLink>
      )}
      {view.status === "assigned" && view.jobStatus === "completed" && (
        <ButtonLink
          href={reviewHref(view.jobId)}
          variant="outline"
          className="w-full"
        >
          <Star aria-hidden />
          {L((m) => m.quotes.panel.review)}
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
  yes: ReactNode;
  busy: boolean;
  problem: string | null;
  onYes: () => void;
  onNo: () => void;
  children?: ReactNode;
}) {
  const { L } = useI18n();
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
          {busy ? <Busy>{L((m) => m.compare.card.pleaseWait)}</Busy> : yes}
        </Button>
        <Button variant="outline" onClick={onNo} disabled={busy}>
          {L((m) => m.compare.card.goBack)}
        </Button>
      </div>
    </div>
  );
}
