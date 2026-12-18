"use client";

import Link from "next/link";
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
import { formatDate } from "@/components/profile/labels";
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
import { AREA_LABELS, StarInput } from "./stars";

/** /jobs/[id]/review: the customer marks a booked job complete and rates the worker; the worker can reply. */
export function ReviewPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <RoleGate
      roles={["customer", "provider", "admin"]}
      loggedOut={{
        title: "Log in to see the review",
        text: "Completing a job and rating the work are here once you log in.",
      }}
      wrongRole={null}
    >
      {() => <ReviewLoader id={id} />}
    </RoleGate>
  );
}

function ReviewLoader({ id }: { id: string }) {
  const { result, reload, set } = useApi(() => getReviewState(id));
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
            title="There's no review here yet"
            actions={
              <ButtonLink href={jobHref(id)} size="lg" fullWidthOnMobile>
                Go to the job
              </ButtonLink>
            }
          >
            A job can be reviewed once it&apos;s booked with a professional and
            marked complete.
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
  const worker = view.worker.name;
  const completed = view.jobStatus === "completed";

  let heading: string;
  let intro: string;
  if (view.you === "customer") {
    if (view.canComplete) {
      heading = "Is the work done?";
      intro = `When ${worker} has finished, mark the job complete. Then you can rate their work.`;
    } else if (view.canReview) {
      heading = `Rate ${worker}'s work`;
      intro = `Your review helps other customers choose with confidence. It appears on ${worker}'s profile, and they can reply.`;
    } else if (view.review) {
      heading = "Your review";
      intro = view.canEdit
        ? `Thanks for rating ${worker}. You can change your review until ${formatDate(view.editableUntil!)}.`
        : `Thanks for rating ${worker}. Your review is on their profile.`;
    } else {
      heading = "Review";
      intro = "This job can't be reviewed.";
    }
  } else if (view.you === "worker") {
    if (view.review) {
      heading = `${view.customerName} reviewed your work`;
      intro = view.canReply
        ? "It's on your public profile. You can post one public reply."
        : "It's on your public profile.";
    } else if (completed) {
      heading = "Waiting for the review";
      intro = `${view.customerName} marked the job complete. We'll let you know when they rate your work.`;
    } else {
      heading = "Not finished yet";
      intro = `Once you've done the work, ${view.customerName} marks the job complete and can rate it.`;
    }
  } else {
    heading = "Review";
    intro = view.review
      ? `${view.customerName}'s review of ${worker}.`
      : "No review yet.";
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
        {view.completedAt && (
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <CheckCheck className="size-4" aria-hidden />
            Completed {formatDate(view.completedAt)}
          </p>
        )}
      </header>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_24rem]">
        <div className="space-y-6">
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
              title={view.you === "customer" ? "What you wrote" : "The review"}
            >
              <ReviewEntry review={view.review} workerName={worker} />
              {view.canEdit && (
                <Button
                  variant="outline"
                  className="mt-5"
                  onClick={() => setEditing(true)}
                >
                  <Pencil aria-hidden />
                  Change your review
                </Button>
              )}
            </SectionCard>
          ) : (
            <SectionCard title="The review">
              <p className="text-[15px] text-stone-600">
                {completed
                  ? "No review yet."
                  : "Reviews open once the job is marked complete."}
              </p>
            </SectionCard>
          )}
          {view.canReply && <ReplyForm view={view} onChange={onChange} />}
        </div>

        <aside className="space-y-6">
          {view.canComplete && <CompleteJob view={view} onChange={onChange} />}
          <PeopleCard view={view} />
        </aside>
      </div>
    </JobsFrame>
  );
}

function PeopleCard({ view }: { view: ReviewState }) {
  const w = view.worker;
  return (
    <SectionCard
      title={view.you === "worker" ? "Your customer" : "The professional"}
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
                Verified
              </p>
            )}
          </div>
        </div>
      )}
      <div className="mt-5 flex flex-col gap-3">
        {view.you !== "worker" && (
          <ButtonLink href={workerHref(w.id)} variant="outline">
            {view.you === "customer" ? "See their profile" : "Their profile"}
          </ButtonLink>
        )}
        <ButtonLink href={progressHref(view.jobId)} variant="outline">
          <ClipboardList aria-hidden />
          Job progress
        </ButtonLink>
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

  async function complete() {
    setSaving(true);
    setProblem(null);
    try {
      onChange(await completeJob(view.jobId));
    } catch (error) {
      setProblem(
        errorMessage(error, "We couldn't mark it complete. Please try again."),
      );
      setSaving(false);
    }
  }

  return (
    <SectionCard title="Mark the job complete">
      {asking ? (
        <>
          <p className="text-[15px] text-stone-700">
            Has {view.worker.name} finished the work to your satisfaction? This
            can&apos;t be undone.
          </p>
          {problem && (
            <div className="mt-4">
              <FormAlert>{problem}</FormAlert>
            </div>
          )}
          <div className="mt-5 flex flex-col gap-3">
            <Button onClick={complete} disabled={saving}>
              {saving ? (
                <Busy>Saving…</Busy>
              ) : (
                <>
                  <CheckCheck aria-hidden />
                  Yes, it&apos;s done
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={() => setAsking(false)}
              disabled={saving}
            >
              Not yet
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="text-[15px] text-stone-700">
            Once the work is finished, mark the job complete. We&apos;ll tell{" "}
            {view.worker.name}, and you can rate their work.
          </p>
          <Button className="mt-5 w-full" onClick={() => setAsking(true)}>
            <CheckCheck aria-hidden />
            Mark as complete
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

  async function submit() {
    const found: Record<string, string> = {};
    for (const area of REVIEW_AREAS) {
      if (!scores[area]) found[area] = "Choose 1 to 5 stars.";
    }
    setErrors(found);
    if (Object.keys(found).length) {
      setProblem("Rate each of the five areas.");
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
          errorMessage(
            error,
            "We couldn't save your review. Please try again.",
          ),
        );
      }
      setSaving(false);
    }
  }

  return (
    <SectionCard title={editing ? "Change your review" : "Your review"}>
      <div className="grid gap-5 sm:grid-cols-2">
        {REVIEW_AREAS.map((area) => (
          <StarInput
            key={area}
            label={AREA_LABELS[area]}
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
        label="Tell others about the work"
        hint="What went well, and what could have been better"
        optional
        rows={5}
        maxLength={REVIEW_LIMITS.commentMax}
        className="mt-6"
        value={comment}
        onChange={setComment}
        error={errors.comment}
      />
      <p className="mt-3 text-sm text-stone-500">
        Shown on {view.worker.name}&apos;s profile with your first name and last
        initial. You can change it for {REVIEW_LIMITS.editDays} days after
        posting.
      </p>
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button onClick={submit} disabled={saving}>
          {saving ? (
            <Busy>Saving…</Busy>
          ) : (
            <>
              <Star aria-hidden />
              {editing ? "Save changes" : "Post review"}
            </>
          )}
        </Button>
        {onCancel && (
          <Button variant="outline" onClick={onCancel} disabled={saving}>
            Cancel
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

  async function send() {
    const text = reply.trim();
    if (text.length < REVIEW_LIMITS.replyMin) {
      setError("Write a short reply first.");
      return;
    }
    setError(undefined);
    setSaving(true);
    setProblem(null);
    try {
      onChange(await replyToReview(view.jobId, text));
    } catch (e) {
      setProblem(
        errorMessage(e, "We couldn't post your reply. Please try again."),
      );
      setSaving(false);
    }
  }

  return (
    <SectionCard title="Reply publicly">
      <TextArea
        label="Your reply"
        hint="Shown under the review on your profile. You can reply once."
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
          <Busy>Posting…</Busy>
        ) : (
          <>
            <Reply aria-hidden />
            Post reply
          </>
        )}
      </Button>
    </SectionCard>
  );
}
