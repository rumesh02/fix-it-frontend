"use client";

import Link from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarCheck,
  CalendarDays,
  CheckCheck,
  Gavel,
  Handshake,
  Hammer,
  MessagesSquare,
  PackageCheck,
  RotateCcw,
  Send,
  ShieldAlert,
  Star,
} from "lucide-react";
import {
  Busy,
  ChipToggle,
  Choices,
  FormAlert,
  TextArea,
  TextInput,
} from "@/components/forms/controls";
import { CoordinationCard } from "@/components/coordination/coordination-card";
import { JobStatusBadge } from "@/components/jobs/job-card";
import { JobsFrame, Notice, RoleGate } from "@/components/jobs/role-gate";
import {
  Avatar,
  CardSkeleton,
  LoadFailed,
  SectionCard,
} from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  ROUTES,
  chatHref,
  confirmationHref,
  jobHref,
  reviewHref,
  workerHref,
} from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useLiveEvent } from "@/hooks/use-live";
import { useI18n } from "@/i18n/client";
import type { I18n } from "@/i18n/core";
import { ApiError } from "@/lib/api";
import {
  WORK_LIMITS,
  decideDispute,
  getWorkView,
  scheduleVisit,
  workStep,
} from "@/services/work";
import type { AppNotification } from "@/types/notification";
import type { DisputeOutcome, WorkView } from "@/types/work";
import { NoteForm } from "./note-form";
import { Timeline, formatVisit, outcomeLabel } from "./timeline";

type Change = (view: WorkView) => void;

/** /jobs/[id]/progress: the visit, progress updates, inspection and disputes of a booked job. */
export function ProgressPage() {
  const { id } = useParams<{ id: string }>();
  const { m } = useI18n();
  return (
    <RoleGate
      roles={["customer", "provider", "admin"]}
      loggedOut={{ title: m.work.page.loggedOutTitle, text: m.work.page.loggedOutText }}
      wrongRole={null}
    >
      {() => <ProgressLoader id={id} />}
    </RoleGate>
  );
}

function ProgressLoader({ id }: { id: string }) {
  const { result, reload, set } = useApi(() => getWorkView(id));
  const { m, L } = useI18n();
  // The other side (or FixIT) did something on this job: load again, quietly.
  useLiveEvent<{ notification: AppNotification }>(
    "notification",
    ({ notification }) => {
      if (String(notification.jobId) !== id) return;
      getWorkView(id).then(set, () => reload());
    },
  );
  if (result.state === "loading") {
    return (
      <JobsFrame wide>
        <CardSkeleton className="h-40" />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_24rem]">
          <CardSkeleton className="h-96" />
          <CardSkeleton className="h-56" />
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
            title={m.work.page.nothingYet}
            actions={
              <ButtonLink href={jobHref(id)} size="lg" fullWidthOnMobile>
                {L((m) => m.reviews.page.goToJob)}
              </ButtonLink>
            }
          >
            {m.work.page.nothingYetText}
          </Notice>
        ) : (
          <LoadFailed onRetry={reload} />
        )}
      </JobsFrame>
    );
  }
  return <ProgressView view={result.data} onChange={set} />;
}

/** The page's heading and the line under it, for who is looking and where the job is. */
function describe(
  view: WorkView,
  { m, f, t }: Pick<I18n, "m" | "f" | "t">,
): { heading: string; intro: string } {
  const x = m.work.page;
  const names = { worker: view.worker.name, customer: view.customerName };
  const say = (text: string) => t(() => text, names);
  const visit = view.visit
    ? formatVisit(view.visit.date, view.visit.time, { m, f })
    : "";
  const visitHeading = t((m) => m.work.page.visitHeading, { visit });
  const s = view.jobStatus;
  if (s === "disputed") {
    return {
      heading: x.disputeOpen,
      intro: view.you === "admin" ? x.disputeAdmin : x.disputeSides,
    };
  }
  if (s === "completed") {
    return {
      heading: x.complete,
      intro:
        view.you === "customer"
          ? say(x.completeCustomer)
          : view.you === "worker"
            ? say(x.completeWorker)
            : x.completeAdmin,
    };
  }
  if (s === "cancelled") {
    return { heading: x.cancelled, intro: x.cancelledText };
  }
  if (view.you === "worker") {
    const w = x.worker;
    switch (s) {
      case "assigned":
        return { heading: w.assigned, intro: say(w.assignedText) };
      case "scheduled":
        return { heading: visitHeading, intro: w.scheduledText };
      case "in_progress":
        return { heading: w.inProgress, intro: say(w.inProgressText) };
      case "awaiting_inspection":
        return { heading: say(w.awaiting), intro: w.awaitingText };
      case "revision_requested":
        return { heading: w.revision, intro: say(w.revisionText) };
    }
  }
  if (view.you === "customer") {
    const c = x.customer;
    switch (s) {
      case "assigned":
        return { heading: c.assigned, intro: say(c.assignedText) };
      case "scheduled":
        return { heading: visitHeading, intro: say(c.scheduledText) };
      case "in_progress":
        return { heading: say(c.inProgress), intro: c.inProgressText };
      case "awaiting_inspection":
        return { heading: c.awaiting, intro: say(c.awaitingText) };
      case "revision_requested":
        return { heading: c.revision, intro: say(c.revisionText) };
    }
  }
  return { heading: x.progress, intro: say(x.progressText) };
}

function ProgressView({
  view,
  onChange,
}: {
  view: WorkView;
  onChange: Change;
}) {
  const i18n = useI18n();
  const { m, L, t, f } = i18n;
  const x = m.work.page;
  const { heading, intro } = describe(view, i18n);
  const a = view.actions;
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
        {view.completedAt && (
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <CheckCheck className="size-4" aria-hidden />
            {t((m) => m.reviews.page.completed, { date: f.date(view.completedAt) })}
          </p>
        )}
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_24rem]">
        {/* First in the page so that on a phone what to do comes before the history. */}
        <aside className="min-w-0 space-y-6 lg:col-start-2 lg:row-start-1">
          {a.canSchedule && <ScheduleCard view={view} onChange={onChange} />}
          {a.canStart && <StartCard view={view} onChange={onChange} />}
          {a.canSubmit && <SubmitCard view={view} onChange={onChange} />}
          {a.canApprove && <InspectCard view={view} onChange={onChange} />}
          {a.canMarkComplete && !a.canApprove && (
            <SectionCard title={x.finishedAlready}>
              <p className="text-[15px] text-stone-700">
                {t((m) => m.work.page.finishedAlreadyText, { worker: view.worker.name })}
              </p>
              <ButtonLink
                href={reviewHref(view.jobId)}
                variant="outline"
                className="mt-5 w-full"
              >
                <CheckCheck aria-hidden />
                {L((m) => m.reviews.complete.button)}
              </ButtonLink>
            </SectionCard>
          )}
          {view.jobStatus === "completed" && view.you !== "admin" && (
            <SectionCard title={m.quotes.panel.review}>
              <p className="text-[15px] text-stone-700">
                {view.you === "customer"
                  ? t((m) => m.work.page.rateCustomer, { worker: view.worker.name })
                  : t((m) => m.work.page.rateWorker, { customer: view.customerName })}
              </p>
              <ButtonLink href={reviewHref(view.jobId)} className="mt-5 w-full">
                <Star aria-hidden />
                {L((m) =>
                  view.you === "customer" ? m.work.page.rateButton : m.work.page.seeReview,
                )}
              </ButtonLink>
            </SectionCard>
          )}
          {view.visit && <VisitCard view={view} />}
          <PeopleCard view={view} />
          {a.canDispute && <DisputeCard view={view} onChange={onChange} />}
        </aside>

        <div className="min-w-0 space-y-6 lg:col-start-1 lg:row-start-1">
          {view.dispute && <DisputeSummary view={view} />}
          {a.canDecide && <DecisionCard view={view} onChange={onChange} />}
          {a.canAddStatement && (
            <SectionCard
              title={view.you === "admin" ? x.addNoteAdmin : x.addToDispute}
            >
              <NoteForm
                jobId={view.jobId}
                step="disputes/statements"
                label={L(
                  (m) => (view.you === "admin" ? m.work.page.yourNote : m.work.page.yourStatement),
                  undefined,
                  "start",
                )}
                hint={view.you === "admin" ? x.noteHintAdmin : x.noteHintSide}
                filesLabel={L((m) => m.work.page.addEvidence)}
                submitLabel={L((m) => m.work.page.addToDispute)}
                icon={<Send aria-hidden />}
                onDone={onChange}
              />
            </SectionCard>
          )}
          {a.canPostUpdate && (
            <SectionCard title={x.postUpdate}>
              <NoteForm
                jobId={view.jobId}
                step="updates"
                label={L((m) => m.work.page.updateLabel, undefined, "start")}
                hint={t((m) => m.work.page.updateHint, { customer: view.customerName })}
                submitLabel={L((m) => m.work.page.postUpdateButton)}
                icon={<Send aria-hidden />}
                onDone={onChange}
              />
            </SectionCard>
          )}
          <CoordinationCard
            jobId={view.jobId}
            you={view.you}
            version={view.jobStatus}
          />
          <SectionCard title={x.happened}>
            <Timeline entries={view.timeline} />
          </SectionCard>
        </div>
      </div>
    </JobsFrame>
  );
}

/** Today's date in Sri Lanka, "YYYY-MM-DD": the earliest day a visit can be set for. */
function todayInSriLanka() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Colombo",
  }).format(new Date());
}

/** The worker sets the visit, or changes it before starting. */
function ScheduleCard({
  view,
  onChange,
}: {
  view: WorkView;
  onChange: Change;
}) {
  const changing = !!view.visit;
  const [open, setOpen] = useState(!changing);
  const [date, setDate] = useState(view.visit?.date ?? "");
  const [time, setTime] = useState(view.visit?.time.slice(0, 5) ?? "");
  const [note, setNote] = useState(view.visit?.note ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const today = todayInSriLanka();
  const { m, L, t } = useI18n();
  const x = m.work.schedule;

  async function save() {
    const found: Record<string, string> = {};
    if (!date) found.visitDate = x.chooseDate;
    else if (date < today) found.visitDate = x.datePast;
    if (!time) found.visitTime = x.chooseTime;
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    setProblem(null);
    try {
      onChange(
        await scheduleVisit(view.jobId, {
          visitDate: date,
          visitTime: time,
          note: note.trim() || undefined,
        }),
      );
      setOpen(false);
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

  if (!open) {
    return (
      <SectionCard title={x.change}>
        <p className="text-[15px] text-stone-700">
          {t((m) => m.work.schedule.changeText, { customer: view.customerName })}
        </p>
        <Button
          variant="outline"
          className="mt-5 w-full"
          onClick={() => setOpen(true)}
        >
          <CalendarDays aria-hidden />
          {L((m) => m.work.schedule.change)}
        </Button>
      </SectionCard>
    );
  }
  return (
    <SectionCard title={changing ? x.change : x.when}>
      <div className="space-y-5">
        <TextInput
          label={L((m) => m.work.schedule.date, undefined, "start")}
          type="date"
          min={today}
          value={date}
          onChange={(v) => {
            setDate(v);
            setErrors((e) => ({ ...e, visitDate: "" }));
          }}
          error={errors.visitDate}
        />
        <TextInput
          label={L((m) => m.work.schedule.time, undefined, "start")}
          type="time"
          value={time}
          onChange={(v) => {
            setTime(v);
            setErrors((e) => ({ ...e, visitTime: "" }));
          }}
          error={errors.visitTime}
        />
        <TextArea
          label={L((m) => m.work.schedule.note, undefined, "start")}
          hint={x.noteHint}
          optional
          rows={3}
          maxLength={WORK_LIMITS.visitNoteMax}
          value={note}
          onChange={setNote}
          error={errors.note}
        />
      </div>
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      <div className="mt-5 flex flex-col gap-3">
        <Button onClick={save} disabled={saving}>
          {saving ? (
            <Busy>{L((m) => m.common.saving)}</Busy>
          ) : (
            <>
              <CalendarCheck aria-hidden />
              {L((m) => (changing ? m.work.schedule.saveNew : m.work.schedule.set))}
            </>
          )}
        </Button>
        {changing && (
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={saving}
          >
            {L((m) => m.common.cancel)}
          </Button>
        )}
      </div>
    </SectionCard>
  );
}

/** A button for a one-click step, with an error under it. */
function StepButton({
  onClick,
  busy,
  children,
  variant,
}: {
  onClick: () => Promise<void>;
  busy: ReactNode;
  children: ReactNode;
  variant?: "primary" | "outline";
}) {
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { m } = useI18n();
  async function run() {
    setSaving(true);
    setProblem(null);
    try {
      await onClick();
    } catch (error) {
      setProblem(errorMessage(error, m.work.step.failed));
      setSaving(false);
    }
  }
  return (
    <>
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      <Button
        className="mt-5 w-full"
        variant={variant}
        onClick={run}
        disabled={saving}
      >
        {saving ? <Busy>{busy}</Busy> : children}
      </Button>
    </>
  );
}

function StartCard({ view, onChange }: { view: WorkView; onChange: Change }) {
  const revision = view.jobStatus === "revision_requested";
  const { m, L, t } = useI18n();
  const x = m.work.step;
  return (
    <SectionCard title={revision ? x.startChanges : x.start}>
      <p className="text-[15px] text-stone-700">
        {t((m) => (revision ? m.work.step.startChangesText : m.work.step.startText), {
          customer: view.customerName,
        })}
      </p>
      <StepButton
        busy={L((m) => m.work.step.starting)}
        onClick={async () => onChange(await workStep(view.jobId, "start"))}
      >
        <Hammer aria-hidden />
        {L((m) => (revision ? m.work.step.startChanges : m.work.step.start))}
      </StepButton>
    </SectionCard>
  );
}

/** The worker submits the finished work: a summary is required, photos help. */
function SubmitCard({ view, onChange }: { view: WorkView; onChange: Change }) {
  const [open, setOpen] = useState(false);
  const { m, L, t } = useI18n();
  return (
    <SectionCard title={m.work.step.finished}>
      {open ? (
        <NoteForm
          jobId={view.jobId}
          step="submit"
          label={L((m) => m.work.step.whatDid, undefined, "start")}
          hint={m.work.step.whatDidHint}
          minLength={WORK_LIMITS.submitMin}
          submitLabel={L((m) => m.work.step.submitForChecking)}
          icon={<PackageCheck aria-hidden />}
          onDone={onChange}
          onCancel={() => setOpen(false)}
        />
      ) : (
        <>
          <p className="text-[15px] text-stone-700">
            {t((m) => m.work.step.submitText, { customer: view.customerName })}
          </p>
          <Button className="mt-5 w-full" onClick={() => setOpen(true)}>
            <PackageCheck aria-hidden />
            {L((m) => m.work.step.submit)}
          </Button>
        </>
      )}
    </SectionCard>
  );
}

/** The customer approves the submitted work, or asks for changes. */
function InspectCard({ view, onChange }: { view: WorkView; onChange: Change }) {
  const [mode, setMode] = useState<"choose" | "approve" | "changes">("choose");
  const worker = view.worker.name;
  const { m, L, t, f } = useI18n();
  const x = m.work.step;
  if (mode === "changes") {
    return (
      <SectionCard title={x.askChanges}>
        <NoteForm
          jobId={view.jobId}
          step="revision"
          label={L((m) => m.work.step.whatChange, undefined, "start")}
          hint={t((m) => m.work.step.whatChangeHint, { worker })}
          minLength={WORK_LIMITS.revisionMin}
          submitLabel={L((m) => m.work.step.sendToPro)}
          icon={<RotateCcw aria-hidden />}
          onDone={onChange}
          onCancel={() => setMode("choose")}
        />
      </SectionCard>
    );
  }
  return (
    <SectionCard title={x.checkWork}>
      {mode === "approve" ? (
        <>
          <p className="text-[15px] text-stone-700">
            {t((m) => m.work.step.approveAsk, { worker })}
          </p>
          <StepButton
            busy={L((m) => m.work.step.approving)}
            onClick={async () =>
              onChange(await workStep(view.jobId, "approve"))
            }
          >
            <CheckCheck aria-hidden />
            {L((m) => m.work.step.approveYes)}
          </StepButton>
          <Button
            variant="outline"
            className="mt-3 w-full"
            onClick={() => setMode("choose")}
          >
            {L((m) => m.reviews.complete.notYet)}
          </Button>
        </>
      ) : (
        <>
          <p className="text-[15px] text-stone-700">
            {view.submittedAt
              ? t((m) => m.work.step.submittedOn, {
                  worker,
                  date: f.date(view.submittedAt),
                })
              : t((m) => m.work.step.submitted, { worker })}
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <Button onClick={() => setMode("approve")}>
              <CheckCheck aria-hidden />
              {L((m) => m.work.step.approve)}
            </Button>
            <Button variant="outline" onClick={() => setMode("changes")}>
              <RotateCcw aria-hidden />
              {L((m) => m.work.step.askChanges)}
            </Button>
          </div>
        </>
      )}
    </SectionCard>
  );
}

function VisitCard({ view }: { view: WorkView }) {
  const visit = view.visit!;
  const { m, t, f } = useI18n();
  return (
    <SectionCard title={m.work.visit.title}>
      <p className="flex items-center gap-2 text-lg font-bold text-stone-900">
        <CalendarDays className="size-5 text-brand-600" aria-hidden />
        {formatVisit(visit.date, visit.time, { m, f })}
      </p>
      {visit.note && (
        <p className="mt-3 text-[15px] whitespace-pre-line text-stone-700">
          {visit.note}
        </p>
      )}
      {view.startedAt && (
        <p className="mt-3 text-sm text-stone-500">
          {t((m) => m.work.visit.started, { date: f.date(view.startedAt) })}
        </p>
      )}
    </SectionCard>
  );
}

function PeopleCard({ view }: { view: WorkView }) {
  const w = view.worker;
  const customerView = view.you === "worker";
  const { m, L, t } = useI18n();
  return (
    <SectionCard
      title={customerView ? m.reviews.page.yourCustomer : m.reviews.page.theProfessional}
    >
      {customerView ? (
        <p className="text-lg font-bold text-stone-900">{view.customerName}</p>
      ) : (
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
      )}
      {view.you === "admin" && (
        <p className="mt-3 text-[15px] text-stone-700">
          {t((m) => m.work.people.customer, { name: view.customerName })}
        </p>
      )}
      <div className="mt-5 flex flex-col gap-3">
        {view.you !== "worker" && (
          <ButtonLink href={workerHref(w.id)} variant="outline">
            {L((m) =>
              view.you === "customer" ? m.reviews.page.seeProfile : m.reviews.page.theirProfile,
            )}
          </ButtonLink>
        )}
        <ButtonLink href={confirmationHref(view.jobId)} variant="outline">
          <Handshake aria-hidden />
          {L((m) => m.quotes.panel.booking)}
        </ButtonLink>
        {view.you !== "admin" && (
          <ButtonLink href={chatHref(view.jobId)} variant="outline">
            <MessagesSquare aria-hidden />
            {L((m) => m.quotes.panel.messages)}
          </ButtonLink>
        )}
        {view.you === "admin" && (
          <ButtonLink href={ROUTES.adminDisputes} variant="outline">
            <Gavel aria-hidden />
            {L((m) => m.work.people.allDisputes)}
          </ButtonLink>
        )}
      </div>
    </SectionCard>
  );
}

/** Either side opens a dispute: kept closed until asked, since it stops the job. */
function DisputeCard({ view, onChange }: { view: WorkView; onChange: Change }) {
  const [open, setOpen] = useState(false);
  const { m, L } = useI18n();
  const x = m.work.dispute;
  return (
    <SectionCard title={x.wrong}>
      {open ? (
        <NoteForm
          jobId={view.jobId}
          step="disputes"
          label={L((m) => m.work.dispute.whatWrong, undefined, "start")}
          hint={x.whatWrongHint}
          minLength={WORK_LIMITS.disputeMin}
          filesLabel={L((m) => m.work.page.addEvidence)}
          submitLabel={L((m) => m.work.dispute.open)}
          icon={<ShieldAlert aria-hidden />}
          onDone={onChange}
          onCancel={() => setOpen(false)}
        />
      ) : (
        <>
          <p className="text-[15px] text-stone-700">{x.openText}</p>
          <Button
            variant="outline"
            className="mt-5 w-full"
            onClick={() => setOpen(true)}
          >
            <ShieldAlert aria-hidden />
            {L((m) => m.work.dispute.open)}
          </Button>
        </>
      )}
    </SectionCard>
  );
}

/** The open dispute, or how the last one was settled. */
function DisputeSummary({ view }: { view: WorkView }) {
  const d = view.dispute!;
  const { m, t, f } = useI18n();
  if (d.status === "open") {
    return (
      <section className="rounded-3xl bg-red-50 p-6 ring-1 ring-red-200 sm:p-8">
        <p className="flex items-center gap-2 font-semibold text-red-800">
          <ShieldAlert className="size-5" aria-hidden />
          {m.work.page.disputeOpen}
        </p>
        <p className="mt-2 text-[15px] text-stone-800">
          {t((m) => m.work.dispute.openedOn, {
            name: d.openedBy.name,
            date: f.date(d.openedAt),
          })}
        </p>
      </section>
    );
  }
  return (
    <section className="rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
      <p className="flex items-center gap-2 font-semibold text-stone-900">
        <Gavel className="size-5 text-brand-600" aria-hidden />
        {t((m) => (d.decidedAt ? m.work.dispute.settledOn : m.work.dispute.settled), {
          date: d.decidedAt ? f.date(d.decidedAt) : "",
          outcome: d.outcome ? outcomeLabel(m, d.outcome).toLowerCase() : "",
        })}
      </p>
      {d.decisionNote && (
        <p className="mt-3 rounded-2xl bg-stone-50 px-4 py-3 text-[15px] whitespace-pre-line text-stone-800 ring-1 ring-stone-200">
          {d.decisionNote}
        </p>
      )}
    </section>
  );
}

const OUTCOMES: DisputeOutcome[] = ["complete", "revise", "cancel"];

/** An admin settles the open dispute. */
function DecisionCard({
  view,
  onChange,
}: {
  view: WorkView;
  onChange: Change;
}) {
  const [outcome, setOutcome] = useState<DisputeOutcome | null>(null);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L, t } = useI18n();
  const x = m.work.decide;

  async function decide() {
    const found: Record<string, string> = {};
    if (!outcome) found.outcome = x.chooseOutcome;
    if (note.trim().length < WORK_LIMITS.decisionMin)
      found.note = t((m) => m.work.note.minChars, { min: WORK_LIMITS.decisionMin });
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    setProblem(null);
    try {
      onChange(await decideDispute(view.dispute!.id, outcome!, note.trim()));
    } catch (error) {
      setProblem(errorMessage(error, x.failed));
      setSaving(false);
    }
  }

  return (
    <SectionCard title={x.title}>
      <Choices label={L((m) => m.work.decide.what, undefined, "start")} error={errors.outcome}>
        <div className="flex flex-wrap gap-2">
          {OUTCOMES.map((o) => (
            <ChipToggle
              key={o}
              type="radio"
              name="outcome"
              label={L((m) => m.work.decide.outcomes[o])}
              checked={outcome === o}
              invalid={!!errors.outcome}
              onChange={() => {
                setOutcome(o);
                setErrors((e) => ({ ...e, outcome: "" }));
              }}
            />
          ))}
        </div>
        {outcome && <p className="mt-3 text-sm text-stone-600">{x.hints[outcome]}</p>}
      </Choices>
      <TextArea
        label={L((m) => m.work.decide.reasons, undefined, "start")}
        hint={x.reasonsHint}
        rows={5}
        maxLength={WORK_LIMITS.noteMax}
        className="mt-6"
        value={note}
        onChange={(v) => {
          setNote(v);
          setErrors((e) => ({ ...e, note: "" }));
        }}
        error={errors.note}
      />
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      <Button className="mt-5" onClick={decide} disabled={saving}>
        {saving ? (
          <Busy>{L((m) => m.common.saving)}</Busy>
        ) : (
          <>
            <Gavel aria-hidden />
            {L((m) => m.work.decide.record)}
          </>
        )}
      </Button>
    </SectionCard>
  );
}
