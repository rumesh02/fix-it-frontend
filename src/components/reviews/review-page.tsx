"use client";

import Link from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  CheckCheck,
  ClipboardList,
  Handshake,
  MessagesSquare,
  Pencil,
  Reply,
  Star,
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
import { Button, ButtonLink } from "@/components/ui/button";
import {
  chatHref,
  confirmationHref,
  jobHref,
  progressHref,
  workerHref,
} from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useLiveEvent } from "@/hooks/use-live";
import { useI18n } from "@/i18n/client";
import { ApiError } from "@/lib/api";
import {
  REVIEW_LIMITS,
  completeJob,
  getReviewState,
  postReview,
  replyToReview,
  updateReview,
} from "@/services/reviews";
import type { AppNotification } from "@/types/notification";
import {
  REVIEW_AREAS,
  type ReviewScores,
  type ReviewState,
} from "@/types/review";
import { ReviewEntry } from "./review-entry";
import { StarInput } from "./stars";

/** /jobs/[id]/review: the customer marks a booked job complete and rates the worker; the worker can reply. */
export function ReviewPage() {
  const { id } = useParams<{ id: string }>();
  const { m } = useI18n();
  return (
    <RoleGate
      roles={["customer", "provider", "admin"]}
      loggedOut={{ title: m.reviews.page.loggedOutTitle, text: m.reviews.page.loggedOutText }}
      wrongRole={null}
    >
      {() => <ReviewLoader id={id} />}
    </RoleGate>
  );
}

function ReviewLoader({ id }: { id: string }) {
  const { result, reload, set } = useApi(() => getReviewState(id));
  const { m, L } = useI18n();
  // The other side acted on this job (completed it, reviewed, replied): load again, quietly.
  useLiveEvent<{ notification: AppNotification }>(
    "notification",
    ({ notification }) => {
      if (String(notification.jobId) !== id) return;
      getReviewState(id).then(set, () => reload());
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
            title={m.reviews.page.noneHere}
            actions={
              <ButtonLink href={jobHref(id)} size="lg" fullWidthOnMobile>
                {L((m) => m.reviews.page.goToJob)}
              </ButtonLink>
            }
          >
            {m.reviews.page.noneHereText}
          </Notice>
        ) : (
          <LoadFailed onRetry={reload} />
        )}
      </JobsFrame>
    );
  }
  return <ReviewView view={result.data} onChange={set} />;
}

function ReviewView({
  view,
  onChange,
}: {
  view: ReviewState;
  onChange: (view: ReviewState) => void;
}) {
  const [editing, setEditing] = useState(false);
  const { m, L, t, f } = useI18n();
  const x = m.reviews.page;
  const worker = view.worker.name;
  const customer = view.customerName;
  const completed = view.jobStatus === "completed";

  let heading: string;
  let intro: string;
  if (view.you === "customer") {
    if (view.canComplete) {
      heading = x.isDone;
      intro = t((m) => m.reviews.page.isDoneText, { name: worker });
    } else if (view.canReview) {
      heading = t((m) => m.reviews.page.rate, { name: worker });
      intro = t((m) => m.reviews.page.rateText, { name: worker });
    } else if (view.review) {
      heading = x.yours;
      intro = view.canEdit
        ? t((m) => m.reviews.page.thanksEdit, {
            name: worker,
            date: f.date(view.editableUntil!),
          })
        : t((m) => m.reviews.page.thanks, { name: worker });
    } else {
      heading = x.review;
      intro = x.cantReview;
    }
  } else if (view.you === "worker") {
    if (view.review) {
      heading = t((m) => m.reviews.page.reviewedYou, { name: customer });
      intro = view.canReply ? x.onProfileReply : x.onProfile;
    } else if (completed) {
      heading = x.waiting;
      intro = t((m) => m.reviews.page.waitingText, { name: customer });
    } else {
      heading = x.notFinished;
      intro = t((m) => m.reviews.page.notFinishedText, { name: customer });
    }
  } else {
    heading = x.review;
    intro = view.review
      ? t((m) => m.reviews.page.adminText, { customer, worker })
      : x.noneYet;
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
        {view.completedAt && (
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <CheckCheck className="size-4" aria-hidden />
            {t((m) => m.reviews.page.completed, { date: f.date(view.completedAt) })}
          </p>
        )}
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_24rem]">
        <div className="min-w-0 space-y-6">
          {view.canReview || editing ? (
            <ReviewForm
              view={view}
              editing={editing}
              onDone={(next) => {
                setEditing(false);
                onChange(next);
              }}
              onCancel={editing ? () => setEditing(false) : undefined}
            />
          ) : view.review ? (
            <SectionCard
              title={view.you === "customer" ? x.whatYouWrote : x.theReview}
            >
              <ReviewEntry review={view.review} workerName={worker} />
              {view.canEdit && (
                <Button
                  variant="outline"
                  className="mt-5"
                  onClick={() => setEditing(true)}
                >
                  <Pencil aria-hidden />
                  {L((m) => m.reviews.page.change)}
                </Button>
              )}
            </SectionCard>
          ) : (
            <SectionCard title={x.theReview}>
              <p className="text-[15px] text-stone-600">
                {completed ? x.noneYet : x.opensLater}
              </p>
            </SectionCard>
          )}
          {view.canReply && <ReplyForm view={view} onChange={onChange} />}
        </div>

        <aside className="min-w-0 space-y-6">
          {view.canComplete && <CompleteJob view={view} onChange={onChange} />}
          <PeopleCard view={view} />
        </aside>
      </div>
    </JobsFrame>
  );
}

function PeopleCard({ view }: { view: ReviewState }) {
  const w = view.worker;
  const { m, L } = useI18n();
  return (
    <SectionCard
      title={view.you === "worker" ? m.reviews.page.yourCustomer : m.reviews.page.theProfessional}
    >
      {view.you === "worker" ? (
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
      <div className="mt-5 flex flex-col gap-3">
        {view.you !== "worker" && (
          <ButtonLink href={workerHref(w.id)} variant="outline">
            {L((m) =>
              view.you === "customer" ? m.reviews.page.seeProfile : m.reviews.page.theirProfile,
            )}
          </ButtonLink>
        )}
        <ButtonLink href={progressHref(view.jobId)} variant="outline">
          <ClipboardList aria-hidden />
          {L((m) => m.quotes.panel.progress)}
        </ButtonLink>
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
      </div>
    </SectionCard>
  );
}

/** The customer marks the job complete, after saying yes once more: it can't be undone. */
function CompleteJob({
  view,
  onChange,
}: {
  view: ReviewState;
  onChange: (view: ReviewState) => void;
}) {
  const [asking, setAsking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L, t } = useI18n();
  const x = m.reviews.complete;

  async function complete() {
    setSaving(true);
    setProblem(null);
    try {
      onChange(await completeJob(view.jobId));
    } catch (error) {
      setProblem(errorMessage(error, x.failed));
      setSaving(false);
    }
  }

  return (
    <SectionCard title={x.title}>
      {asking ? (
        <>
          <p className="text-[15px] text-stone-700">
            {t((m) => m.reviews.complete.ask, { name: view.worker.name })}
          </p>
          {problem && (
            <div className="mt-4">
              <FormAlert>{problem}</FormAlert>
            </div>
          )}
          <div className="mt-5 flex flex-col gap-3">
            <Button onClick={complete} disabled={saving}>
              {saving ? (
                <Busy>{L((m) => m.common.saving)}</Busy>
              ) : (
                <>
                  <CheckCheck aria-hidden />
                  {L((m) => m.reviews.complete.yes)}
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={() => setAsking(false)}
              disabled={saving}
            >
              {L((m) => m.reviews.complete.notYet)}
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="text-[15px] text-stone-700">
            {t((m) => m.reviews.complete.text, { name: view.worker.name })}
          </p>
          <Button className="mt-5 w-full" onClick={() => setAsking(true)}>
            <CheckCheck aria-hidden />
            {L((m) => m.reviews.complete.button)}
          </Button>
        </>
      )}
    </SectionCard>
  );
}

const NO_SCORES: ReviewScores = {
  quality: 0,
  professionalism: 0,
  communication: 0,
  punctuality: 0,
  overall: 0,
};

/** Five star ratings and a comment: a new review, or changes to the customer's own. */
function ReviewForm({
  view,
  editing,
  onDone,
  onCancel,
}: {
  view: ReviewState;
  editing: boolean;
  onDone: (view: ReviewState) => void;
  onCancel?: () => void;
}) {
  const existing = editing ? view.review : null;
  const [scores, setScores] = useState<ReviewScores>(
    existing?.scores ?? NO_SCORES,
  );
  const [comment, setComment] = useState(existing?.comment ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L, t } = useI18n();
  const x = m.reviews.form;

  async function submit() {
    const found: Record<string, string> = {};
    for (const area of REVIEW_AREAS) {
      if (!scores[area]) found[area] = x.chooseStars;
    }
    setErrors(found);
    if (Object.keys(found).length) {
      setProblem(x.rateAll);
      return;
    }
    setSaving(true);
    setProblem(null);
    const input = { ...scores, comment: comment.trim() || undefined };
    try {
      onDone(
        await (editing
          ? updateReview(view.jobId, input)
          : postReview(view.jobId, input)),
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
          errorMessage(error, x.saveFailed),
        );
      }
      setSaving(false);
    }
  }

  return (
    <SectionCard title={editing ? m.reviews.page.change : m.reviews.page.yours}>
      <div className="grid gap-5 sm:grid-cols-2">
        {REVIEW_AREAS.map((area) => (
          <StarInput
            key={area}
            label={L((m) => m.reviews.areas[area], undefined, "start")}
            value={scores[area]}
            onChange={(stars) => {
              setScores((s) => ({ ...s, [area]: stars }));
              setErrors((e) => ({ ...e, [area]: "" }));
            }}
            error={errors[area]}
          />
        ))}
      </div>
      <TextArea
        label={L((m) => m.reviews.form.comment, undefined, "start")}
        hint={x.commentHint}
        optional
        rows={5}
        maxLength={REVIEW_LIMITS.commentMax}
        className="mt-6"
        value={comment}
        onChange={setComment}
        error={errors.comment}
      />
      <p className="mt-3 text-sm text-stone-500">
        {t((m) => m.reviews.form.shown, {
          name: view.worker.name,
          days: REVIEW_LIMITS.editDays,
        })}
      </p>
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button onClick={submit} disabled={saving}>
          {saving ? (
            <Busy>{L((m) => m.common.saving)}</Busy>
          ) : (
            <>
              <Star aria-hidden />
              {L((m) => (editing ? m.common.saveChanges : m.reviews.form.post))}
            </>
          )}
        </Button>
        {onCancel && (
          <Button variant="outline" onClick={onCancel} disabled={saving}>
            {L((m) => m.common.cancel)}
          </Button>
        )}
      </div>
    </SectionCard>
  );
}

/** The worker's one public reply. */
function ReplyForm({
  view,
  onChange,
}: {
  view: ReviewState;
  onChange: (view: ReviewState) => void;
}) {
  const [reply, setReply] = useState("");
  const [error, setError] = useState<string>();
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L } = useI18n();
  const x = m.reviews.reply;

  async function send() {
    const text = reply.trim();
    if (text.length < REVIEW_LIMITS.replyMin) {
      setError(x.tooShort);
      return;
    }
    setError(undefined);
    setSaving(true);
    setProblem(null);
    try {
      onChange(await replyToReview(view.jobId, text));
    } catch (e) {
      setProblem(errorMessage(e, x.failed));
      setSaving(false);
    }
  }

  return (
    <SectionCard title={x.title}>
      <TextArea
        label={L((m) => m.reviews.reply.label, undefined, "start")}
        hint={x.hint}
        rows={4}
        maxLength={REVIEW_LIMITS.replyMax}
        value={reply}
        onChange={setReply}
        error={error}
      />
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      <Button className="mt-5" onClick={send} disabled={saving}>
        {saving ? (
          <Busy>{L((m) => m.reviews.reply.posting)}</Busy>
        ) : (
          <>
            <Reply aria-hidden />
            {L((m) => m.reviews.reply.post)}
          </>
        )}
      </Button>
    </SectionCard>
  );
}
