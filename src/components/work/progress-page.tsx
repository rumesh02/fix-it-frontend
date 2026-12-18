"use client";

import Link from "next/link";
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
import { JobStatusBadge } from "@/components/jobs/job-card";
import { JobsFrame, Notice, RoleGate } from "@/components/jobs/role-gate";
import { formatDate } from "@/components/profile/labels";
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
import { OUTCOME_LABELS, Timeline, formatVisit } from "./timeline";

type Change = (view: WorkView) => void;

/** /jobs/[id]/progress: the visit, progress updates, inspection and disputes of a booked job. */
export function ProgressPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <RoleGate
      roles={["customer", "provider", "admin"]}
      loggedOut={{
        title: "Log in to see the job's progress",
        text: "The visit, updates from your professional and checking the work are here once you log in.",
      }}
      wrongRole={null}
    >
      {() => <ProgressLoader id={id} />}
    </RoleGate>
  );
}

function ProgressLoader({ id }: { id: string }) {
  const { result, reload, set } = useApi(() => getWorkView(id));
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
            title="Nothing to show here yet"
            actions={
              <ButtonLink href={jobHref(id)} size="lg" fullWidthOnMobile>
                Go to the job
              </ButtonLink>
            }
          >
            A job&apos;s progress is here once it&apos;s booked with a
            professional.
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
function describe(view: WorkView): { heading: string; intro: string } {
  const worker = view.worker.name;
  const customer = view.customerName;
  const visit = view.visit ? formatVisit(view.visit.date, view.visit.time) : "";
  const s = view.jobStatus;
  if (s === "disputed") {
    return {
      heading: "Dispute open",
      intro:
        view.you === "admin"
          ? "Read both sides and the evidence, ask for more if you need it, then decide."
          : "The FixIT team is looking into it. Add your side and any photos below. Nothing else can change on the job until it's settled.",
    };
  }
  if (s === "completed") {
    return {
      heading: "Job complete",
      intro:
        view.you === "customer"
          ? `Thanks for using FixIT. Rate ${worker}'s work to help other customers choose.`
          : view.you === "worker"
            ? `Well done. ${customer} can now rate your work.`
            : "This job is complete.",
    };
  }
  if (s === "cancelled") {
    return { heading: "Job cancelled", intro: "This job was cancelled." };
  }
  if (view.you === "worker") {
    switch (s) {
      case "assigned":
        return {
          heading: "Set the visit",
          intro: `Choose when you'll come. We'll tell ${customer}.`,
        };
      case "scheduled":
        return {
          heading: `Visit: ${visit}`,
          intro:
            "Start the work when you arrive. Until then you can still change the visit.",
        };
      case "in_progress":
        return {
          heading: "Work in progress",
          intro: `Post updates with photos as you go. When you've finished, submit the work for ${customer} to check.`,
        };
      case "awaiting_inspection":
        return {
          heading: `Waiting for ${customer} to check`,
          intro:
            "They'll approve the work or ask for changes. We'll let you know.",
        };
      case "revision_requested":
        return {
          heading: "Changes asked for",
          intro: `${customer} asked for changes. Start on them, then submit the work again.`,
        };
    }
  }
  if (view.you === "customer") {
    switch (s) {
      case "assigned":
        return {
          heading: "Waiting for the visit date",
          intro: `${worker} will set the date and time of the visit. We'll let you know.`,
        };
      case "scheduled":
        return {
          heading: `Visit: ${visit}`,
          intro: `${worker} will come then. Their updates will appear here.`,
        };
      case "in_progress":
        return {
          heading: `${worker} is working on it`,
          intro:
            "Their updates appear below. When they finish, you'll check the work.",
        };
      case "awaiting_inspection":
        return {
          heading: "Check the work",
          intro: `${worker} says it's finished. Approve it, or ask for changes.`,
        };
      case "revision_requested":
        return {
          heading: "Changes asked for",
          intro: `${worker} will make the changes and submit the work again.`,
        };
    }
  }
  return {
    heading: "Job progress",
    intro: `${customer}'s job with ${worker}.`,
  };
}

function ProgressView({
  view,
  onChange,
}: {
  view: WorkView;
  onChange: Change;
}) {
  const { heading, intro } = describe(view);
  const a = view.actions;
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
        {view.completedAt && (
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <CheckCheck className="size-4" aria-hidden />
            Completed {formatDate(view.completedAt)}
          </p>
        )}
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_24rem]">
        {/* First in the page so that on a phone what to do comes before the history. */}
        <aside className="space-y-6 lg:col-start-2 lg:row-start-1">
          {a.canSchedule && <ScheduleCard view={view} onChange={onChange} />}
          {a.canStart && <StartCard view={view} onChange={onChange} />}
          {a.canSubmit && <SubmitCard view={view} onChange={onChange} />}
          {a.canApprove && <InspectCard view={view} onChange={onChange} />}
          {a.canMarkComplete && !a.canApprove && (
            <SectionCard title="Finished already?">
              <p className="text-[15px] text-stone-700">
                If {view.worker.name} has finished and there&apos;s nothing to
                check, you can mark the job complete yourself.
              </p>
              <ButtonLink
                href={reviewHref(view.jobId)}
                variant="outline"
                className="mt-5 w-full"
              >
                <CheckCheck aria-hidden />
                Mark as complete
              </ButtonLink>
            </SectionCard>
          )}
          {view.jobStatus === "completed" && view.you !== "admin" && (
            <SectionCard title="Rating and review">
              <p className="text-[15px] text-stone-700">
                {view.you === "customer"
                  ? `How did ${view.worker.name} do? Your review appears on their profile.`
                  : `See ${view.customerName}'s rating of your work, and reply.`}
              </p>
              <ButtonLink href={reviewHref(view.jobId)} className="mt-5 w-full">
                <Star aria-hidden />
                {view.you === "customer" ? "Rate the work" : "See the review"}
              </ButtonLink>
            </SectionCard>
          )}
          {view.visit && <VisitCard view={view} />}
          <PeopleCard view={view} />
          {a.canDispute && <DisputeCard view={view} onChange={onChange} />}
        </aside>

        <div className="space-y-6 lg:col-start-1 lg:row-start-1">
          {view.dispute && <DisputeSummary view={view} />}
          {a.canDecide && <DecisionCard view={view} onChange={onChange} />}
          {a.canAddStatement && (
            <SectionCard
              title={
                view.you === "admin"
                  ? "Add a note for both sides"
                  : "Add to the dispute"
              }
            >
              <NoteForm
                jobId={view.jobId}
                step="disputes/statements"
                label={view.you === "admin" ? "Your note" : "Your statement"}
                hint={
                  view.you === "admin"
                    ? "Both sides will see it, from the FixIT team."
                    : "Both the other side and the FixIT team will see it."
                }
                filesLabel="Add evidence"
                submitLabel="Add to the dispute"
                icon={<Send aria-hidden />}
                onDone={onChange}
              />
            </SectionCard>
          )}
          {a.canPostUpdate && (
            <SectionCard title="Post an update">
              <NoteForm
                jobId={view.jobId}
                step="updates"
                label="What have you done so far?"
                hint={`${view.customerName} sees each update straight away.`}
                submitLabel="Post update"
                icon={<Send aria-hidden />}
                onDone={onChange}
              />
            </SectionCard>
          )}
          <SectionCard title="What's happened">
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

  async function save() {
    const found: Record<string, string> = {};
    if (!date) found.visitDate = "Choose a date.";
    else if (date < today) found.visitDate = "Choose today or a later date.";
    if (!time) found.visitTime = "Choose a time.";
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
      if (changing) setOpen(false);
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
          errorMessage(error, "We couldn't save the visit. Please try again."),
        );
      }
    } finally {
      setSaving(false);
    }
  }

  if (!open) {
    return (
      <SectionCard title="Change the visit">
        <p className="text-[15px] text-stone-700">
          Need another day or time? You can change it until you start.{" "}
          {view.customerName} will be told.
        </p>
        <Button
          variant="outline"
          className="mt-5 w-full"
          onClick={() => setOpen(true)}
        >
          <CalendarDays aria-hidden />
          Change the visit
        </Button>
      </SectionCard>
    );
  }
  return (
    <SectionCard title={changing ? "Change the visit" : "When will you come?"}>
      <div className="space-y-5">
        <TextInput
          label="Date"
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
          label="Time"
          type="time"
          value={time}
          onChange={(v) => {
            setTime(v);
            setErrors((e) => ({ ...e, visitTime: "" }));
          }}
          error={errors.visitTime}
        />
        <TextArea
          label="Note for the customer"
          hint="For example, what to have ready"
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
            <Busy>Saving…</Busy>
          ) : (
            <>
              <CalendarCheck aria-hidden />
              {changing ? "Save the new time" : "Set the visit"}
            </>
          )}
        </Button>
        {changing && (
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={saving}
          >
            Cancel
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
  busy: string;
  children: ReactNode;
  variant?: "primary" | "outline";
}) {
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  async function run() {
    setSaving(true);
    setProblem(null);
    try {
      await onClick();
    } catch (error) {
      setProblem(
        errorMessage(error, "That didn't go through. Please try again."),
      );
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
  return (
    <SectionCard title={revision ? "Start on the changes" : "Start the work"}>
      <p className="text-[15px] text-stone-700">
        {revision
          ? `When you begin the changes ${view.customerName} asked for, let them know here.`
          : `When you arrive and begin, let ${view.customerName} know here.`}
      </p>
      <StepButton
        busy="Starting…"
        onClick={async () => onChange(await workStep(view.jobId, "start"))}
      >
        <Hammer aria-hidden />
        {revision ? "Start on the changes" : "Start the work"}
      </StepButton>
    </SectionCard>
  );
}

/** The worker submits the finished work: a summary is required, photos help. */
function SubmitCard({ view, onChange }: { view: WorkView; onChange: Change }) {
  const [open, setOpen] = useState(false);
  return (
    <SectionCard title="Finished?">
      {open ? (
        <NoteForm
          jobId={view.jobId}
          step="submit"
          label="What did you do?"
          hint="A short summary, with photos of the finished work"
          minLength={WORK_LIMITS.submitMin}
          submitLabel="Submit for checking"
          icon={<PackageCheck aria-hidden />}
          onDone={onChange}
          onCancel={() => setOpen(false)}
        />
      ) : (
        <>
          <p className="text-[15px] text-stone-700">
            When the work is done, submit it. {view.customerName} will check it
            and approve it or ask for changes.
          </p>
          <Button className="mt-5 w-full" onClick={() => setOpen(true)}>
            <PackageCheck aria-hidden />
            Submit the finished work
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
  if (mode === "changes") {
    return (
      <SectionCard title="Ask for changes">
        <NoteForm
          jobId={view.jobId}
          step="revision"
          label="What needs changing?"
          hint={`Be specific, and add photos if they help. ${worker} will make the changes and submit again.`}
          minLength={WORK_LIMITS.revisionMin}
          submitLabel="Send to the professional"
          icon={<RotateCcw aria-hidden />}
          onDone={onChange}
          onCancel={() => setMode("choose")}
        />
      </SectionCard>
    );
  }
  return (
    <SectionCard title="Check the work">
      {mode === "approve" ? (
        <>
          <p className="text-[15px] text-stone-700">
            Are you happy with {worker}&apos;s work? Approving completes the job
            and can&apos;t be undone.
          </p>
          <StepButton
            busy="Approving…"
            onClick={async () =>
              onChange(await workStep(view.jobId, "approve"))
            }
          >
            <CheckCheck aria-hidden />
            Yes, approve the work
          </StepButton>
          <Button
            variant="outline"
            className="mt-3 w-full"
            onClick={() => setMode("choose")}
          >
            Not yet
          </Button>
        </>
      ) : (
        <>
          <p className="text-[15px] text-stone-700">
            {worker} submitted the finished work
            {view.submittedAt ? ` on ${formatDate(view.submittedAt)}` : ""}.
            Look at their note and photos below, and at the work itself.
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <Button onClick={() => setMode("approve")}>
              <CheckCheck aria-hidden />
              Approve the work
            </Button>
            <Button variant="outline" onClick={() => setMode("changes")}>
              <RotateCcw aria-hidden />
              Ask for changes
            </Button>
          </div>
        </>
      )}
    </SectionCard>
  );
}

function VisitCard({ view }: { view: WorkView }) {
  const visit = view.visit!;
  return (
    <SectionCard title="The visit">
      <p className="flex items-center gap-2 text-lg font-bold text-stone-900">
        <CalendarDays className="size-5 text-brand-600" aria-hidden />
        {formatVisit(visit.date, visit.time)}
      </p>
      {visit.note && (
        <p className="mt-3 text-[15px] whitespace-pre-line text-stone-700">
          {visit.note}
        </p>
      )}
      {view.startedAt && (
        <p className="mt-3 text-sm text-stone-500">
          Work started {formatDate(view.startedAt)}
        </p>
      )}
    </SectionCard>
  );
}

function PeopleCard({ view }: { view: WorkView }) {
  const w = view.worker;
  const customerView = view.you === "worker";
  return (
    <SectionCard title={customerView ? "Your customer" : "The professional"}>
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
                Verified
              </p>
            )}
          </div>
        </div>
      )}
      {view.you === "admin" && (
        <p className="mt-3 text-[15px] text-stone-700">
          Customer: {view.customerName}
        </p>
      )}
      <div className="mt-5 flex flex-col gap-3">
        {view.you !== "worker" && (
          <ButtonLink href={workerHref(w.id)} variant="outline">
            {view.you === "customer" ? "See their profile" : "Their profile"}
          </ButtonLink>
        )}
        <ButtonLink href={confirmationHref(view.jobId)} variant="outline">
          <Handshake aria-hidden />
          Booking and contacts
        </ButtonLink>
        {view.you !== "admin" && (
          <ButtonLink href={chatHref(view.jobId)} variant="outline">
            <MessagesSquare aria-hidden />
            Messages
          </ButtonLink>
        )}
        {view.you === "admin" && (
          <ButtonLink href={ROUTES.adminDisputes} variant="outline">
            <Gavel aria-hidden />
            All disputes
          </ButtonLink>
        )}
      </div>
    </SectionCard>
  );
}

/** Either side opens a dispute: kept closed until asked, since it stops the job. */
function DisputeCard({ view, onChange }: { view: WorkView; onChange: Change }) {
  const [open, setOpen] = useState(false);
  return (
    <SectionCard title="Something wrong?">
      {open ? (
        <NoteForm
          jobId={view.jobId}
          step="disputes"
          label="What went wrong?"
          hint="Explain what happened and what you'd like. The other side and the FixIT team will see it. While the dispute is open, the job is on hold."
          minLength={WORK_LIMITS.disputeMin}
          filesLabel="Add evidence"
          submitLabel="Open a dispute"
          icon={<ShieldAlert aria-hidden />}
          onDone={onChange}
          onCancel={() => setOpen(false)}
        />
      ) : (
        <>
          <p className="text-[15px] text-stone-700">
            Try sorting it out in the messages first. If you can&apos;t agree,
            open a dispute and the FixIT team will decide.
          </p>
          <Button
            variant="outline"
            className="mt-5 w-full"
            onClick={() => setOpen(true)}
          >
            <ShieldAlert aria-hidden />
            Open a dispute
          </Button>
        </>
      )}
    </SectionCard>
  );
}

/** The open dispute, or how the last one was settled. */
function DisputeSummary({ view }: { view: WorkView }) {
  const d = view.dispute!;
  if (d.status === "open") {
    return (
      <section className="rounded-3xl bg-red-50 p-6 ring-1 ring-red-200 sm:p-8">
        <p className="flex items-center gap-2 font-semibold text-red-800">
          <ShieldAlert className="size-5" aria-hidden />
          Dispute open
        </p>
        <p className="mt-2 text-[15px] text-stone-800">
          {d.openedBy.name} opened it on {formatDate(d.openedAt)}. Statements
          and evidence from both sides are in the timeline below. The FixIT team
          will decide whether the job is complete, goes back for more work, or
          is cancelled.
        </p>
      </section>
    );
  }
  return (
    <section className="rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
      <p className="flex items-center gap-2 font-semibold text-stone-900">
        <Gavel className="size-5 text-brand-600" aria-hidden />
        Dispute settled
        {d.decidedAt ? ` on ${formatDate(d.decidedAt)}` : ""}:{" "}
        {d.outcome ? OUTCOME_LABELS[d.outcome].toLowerCase() : ""}
      </p>
      {d.decisionNote && (
        <p className="mt-3 rounded-2xl bg-stone-50 px-4 py-3 text-[15px] whitespace-pre-line text-stone-800 ring-1 ring-stone-200">
          {d.decisionNote}
        </p>
      )}
    </section>
  );
}

const OUTCOMES: { value: DisputeOutcome; label: string; hint: string }[] = [
  {
    value: "complete",
    label: "Complete the job",
    hint: "The work is done well enough. The customer can then review the professional.",
  },
  {
    value: "revise",
    label: "Send back for more work",
    hint: "The professional starts again on what's needed, then submits for checking.",
  },
  {
    value: "cancel",
    label: "Cancel the job",
    hint: "The job ends here and the chat closes.",
  },
];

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

  async function decide() {
    const found: Record<string, string> = {};
    if (!outcome) found.outcome = "Choose what happens to the job.";
    if (note.trim().length < WORK_LIMITS.decisionMin)
      found.note = `Write at least ${WORK_LIMITS.decisionMin} characters.`;
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    setProblem(null);
    try {
      onChange(await decideDispute(view.dispute!.id, outcome!, note.trim()));
    } catch (error) {
      setProblem(
        errorMessage(error, "We couldn't save the decision. Please try again."),
      );
      setSaving(false);
    }
  }

  const chosen = OUTCOMES.find((o) => o.value === outcome);
  return (
    <SectionCard title="Decide the dispute">
      <Choices label="What happens to the job?" error={errors.outcome}>
        <div className="flex flex-wrap gap-2">
          {OUTCOMES.map((o) => (
            <ChipToggle
              key={o.value}
              type="radio"
              name="outcome"
              label={o.label}
              checked={outcome === o.value}
              invalid={!!errors.outcome}
              onChange={() => {
                setOutcome(o.value);
                setErrors((e) => ({ ...e, outcome: "" }));
              }}
            />
          ))}
        </div>
        {chosen && <p className="mt-3 text-sm text-stone-600">{chosen.hint}</p>}
      </Choices>
      <TextArea
        label="Your decision and the reasons"
        hint="Both sides will read this."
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
          <Busy>Saving…</Busy>
        ) : (
          <>
            <Gavel aria-hidden />
            Record the decision
          </>
        )}
      </Button>
    </SectionCard>
  );
}
