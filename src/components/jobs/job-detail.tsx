"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Download,
  FileText,
  Lock,
  MapPin,
  Pencil,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Busy, FormAlert, TextArea } from "@/components/forms/controls";
import {
  formatDate,
  formatSize,
  formatTime,
  workFieldName,
} from "@/components/profile/labels";
import {
  CardSkeleton,
  DetailList,
  LoadFailed,
  SectionCard,
} from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  ROUTES,
  compareQuotationsHref,
  confirmationHref,
  editJobHref,
} from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";
import {
  addJobFiles,
  cancelJob,
  getJob,
  JOB_LIMITS,
  removeJobFile,
} from "@/services/jobs";
import type { Job, JobAttachment } from "@/types/job";
import type { SessionUser } from "@/types/auth";
import { DocumentPicker, PhotoPicker } from "./file-pickers";
import { JobStatusBadge } from "./job-card";
import {
  DURATION_LABELS,
  SCHEDULE_LABELS,
  formatBudget,
  postedAgo,
} from "./labels";
import {
  OwnerQuotationsPanel,
  WorkerQuotePanel,
} from "@/components/quotations/job-panels";
import { JobsFrame, Notice, RoleGate } from "./role-gate";
import { VoiceNoteInput } from "./voice-note";

export function JobDetail() {
  const { id } = useParams<{ id: string }>();
  return (
    <RoleGate
      roles={["customer", "provider", "admin"]}
      loggedOut={{
        title: "Log in to see this job",
        text: "Jobs are shown to the customer who posted them and to FixIT professionals.",
      }}
      wrongRole={null}
    >
      {(user) => <JobLoader id={id} user={user} />}
    </RoleGate>
  );
}

function JobLoader({ id, user }: { id: string; user: SessionUser }) {
  const { result, reload, set } = useApi(() => getJob(id));
  if (result.state === "loading") {
    return (
      <JobsFrame wide>
        <CardSkeleton className="h-56" />
        <CardSkeleton className="mt-6 h-96" />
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
              <ButtonLink
                href={
                  user.role === "provider" ? ROUTES.findJobs : ROUTES.myJobs
                }
                size="lg"
              >
                {user.role === "provider" ? "Find other jobs" : "Go to my jobs"}
              </ButtonLink>
            }
          >
            It may have been cancelled, or it&apos;s no longer taking
            quotations.
          </Notice>
        ) : (
          <LoadFailed onRetry={reload} />
        )}
      </JobsFrame>
    );
  }
  return <JobView job={result.data} user={user} onChange={set} />;
}

function JobView({
  job,
  user,
  onChange,
}: {
  job: Job;
  user: SessionUser;
  onChange: (job: Job) => void;
}) {
  const photos = job.attachments.filter((a) => a.kind === "photo");
  const documents = job.attachments.filter((a) => a.kind === "document");
  const voice = job.attachments.find((a) => a.kind === "voice");
  const [removing, setRemoving] = useState<number | null>(null);
  const [problem, setProblem] = useState<string | null>(null);

  async function remove(attachment: JobAttachment) {
    setRemoving(attachment.id);
    setProblem(null);
    try {
      onChange(await removeJobFile(job.id, attachment.id));
    } catch (error) {
      setProblem(
        errorMessage(error, "We couldn't remove that file. Please try again."),
      );
    } finally {
      setRemoving(null);
    }
  }

  const removeButton = (attachment: JobAttachment, light = false) =>
    job.editable && (
      <button
        type="button"
        onClick={() => remove(attachment)}
        disabled={removing === attachment.id}
        aria-label={`Remove ${attachment.filename ?? attachment.kind}`}
        className={
          light
            ? "absolute top-1.5 right-1.5 grid size-8 place-items-center rounded-full bg-stone-900/70 text-white hover:bg-stone-900 disabled:opacity-50"
            : "grid size-9 place-items-center rounded-full text-stone-500 hover:bg-stone-200 hover:text-stone-900 disabled:opacity-50"
        }
      >
        <X className="size-4" aria-hidden />
      </button>
    );

  return (
    <JobsFrame wide>
      <Link
        href={
          job.mine
            ? ROUTES.myJobs
            : user.role === "provider"
              ? ROUTES.findJobs
              : ROUTES.profile
        }
        className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-stone-700 hover:text-stone-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {job.mine ? "My jobs" : user.role === "provider" ? "Find jobs" : "Back"}
      </Link>

      <header className="mt-4 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <JobStatusBadge status={job.status} />
          <p className="text-sm font-semibold text-brand-700">
            {workFieldName(job.category)}
            {job.subcategory && (
              <span className="font-normal text-stone-500">
                {" "}
                · {job.subcategory}
              </span>
            )}
          </p>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance text-stone-900 sm:text-4xl">
          {job.title}
        </h1>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-stone-600">
          <li className="flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden />
            {job.city}, {job.district} District
          </li>
          <li className="flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden />
            Posted {postedAgo(job.postedAt)}
            {!job.mine && ` by ${job.postedBy.firstName}`}
          </li>
        </ul>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-6">
          <SectionCard title="About the job">
            <p className="text-[15px] leading-relaxed whitespace-pre-line text-stone-800">
              {job.description}
            </p>
            {voice && (
              <div className="mt-5">
                <p className="mb-2 text-sm font-medium text-stone-500">
                  Voice note
                </p>
                <div className="flex items-center gap-3">
                  <audio
                    controls
                    preload="metadata"
                    src={voice.url}
                    className="h-11 min-w-0 flex-1"
                  />
                  {removeButton(voice)}
                </div>
              </div>
            )}
          </SectionCard>

          {photos.length > 0 && (
            <SectionCard title={`Photos (${photos.length})`}>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {photos.map((photo) => (
                  <li
                    key={photo.id}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone-100"
                  >
                    <a
                      href={photo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block size-full"
                    >
                      <Image
                        src={photo.url}
                        alt={photo.filename ?? "Job photo"}
                        fill
                        unoptimized
                        className="object-cover transition hover:scale-105"
                      />
                    </a>
                    {removeButton(photo, true)}
                  </li>
                ))}
              </ul>
            </SectionCard>
          )}

          {documents.length > 0 && (
            <SectionCard title="Documents">
              <ul className="space-y-2">
                {documents.map((doc) => (
                  <li
                    key={doc.id}
                    className="flex items-center gap-3 rounded-xl bg-stone-50 px-3 py-2 ring-1 ring-stone-200"
                  >
                    <FileText
                      className="size-5 shrink-0 text-stone-500"
                      aria-hidden
                    />
                    <a
                      href={doc.url}
                      className="min-w-0 flex-1 truncate text-[15px] font-medium text-stone-900 hover:text-brand-700 hover:underline"
                    >
                      {doc.filename ?? "Document"}
                    </a>
                    <span className="text-sm text-stone-500">
                      {formatSize(doc.sizeBytes)}
                    </span>
                    <Download className="size-4 text-stone-400" aria-hidden />
                    {removeButton(doc)}
                  </li>
                ))}
              </ul>
            </SectionCard>
          )}
          {problem && <FormAlert>{problem}</FormAlert>}

          <SectionCard title="Details">
            <DetailList
              rows={[
                { label: "Budget", value: formatBudget(job.budget) },
                {
                  label: "Preferred start",
                  value: `${formatDate(job.preferredStartDate)}${
                    job.preferredStartTime
                      ? `, ${formatTime(job.preferredStartTime)}`
                      : ""
                  }`,
                },
                { label: "Date", value: SCHEDULE_LABELS[job.scheduleType] },
                {
                  label: "Expected time",
                  value: DURATION_LABELS[job.expectedDuration],
                },
                {
                  label: "Workers needed",
                  value:
                    job.workersNeeded === 1
                      ? "1 person"
                      : `${job.workersNeeded} people`,
                },
                { label: "Area", value: job.areaDescription },
                { label: "Skills needed", value: job.requiredSkills },
                { label: "Tools or materials", value: job.toolsEquipment },
                { label: "Anything else", value: job.extraInstructions },
              ]}
            />
          </SectionCard>
        </div>

        <aside className="space-y-6">
          {job.mine ? (
            <OwnerPanel job={job} onChange={onChange} />
          ) : (
            <VisitorPanel role={user.role} job={job} />
          )}
        </aside>
      </div>
    </JobsFrame>
  );
}

/** The customer can cancel until both sides have confirmed a worker (the API checks the same). */
const CANCELLABLE: Job["status"][] = [
  "open",
  "applications_received",
  "awaiting_confirmation",
];

/** What a worker (or an admin) sees beside the job. */
function VisitorPanel({ role, job }: { role: SessionUser["role"]; job: Job }) {
  if (role === "admin") {
    return (
      <SectionCard title="Admin view">
        <p className="text-[15px] text-stone-600">
          You&apos;re seeing this job as an admin.
          {job.cancelReason && ` It was cancelled: “${job.cancelReason}”.`}
        </p>
        <ButtonLink
          href={compareQuotationsHref(job.id)}
          variant="outline"
          className="mt-5 w-full"
        >
          See quotations ({job.quotationCount ?? 0} in the running)
        </ButtonLink>
        {job.status !== "open" &&
          job.status !== "applications_received" &&
          job.status !== "cancelled" && (
            <ButtonLink
              href={confirmationHref(job.id)}
              variant="outline"
              className="mt-3 w-full"
            >
              See the confirmation
            </ButtonLink>
          )}
      </SectionCard>
    );
  }
  return (
    <>
      <WorkerQuotePanel job={job} />
      <PrivacyNote>
        The customer&apos;s exact address and phone number are shared only after
        you both confirm the job.
      </PrivacyNote>
    </>
  );
}

function PrivacyNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-3 rounded-2xl bg-brand-50 p-4 text-[15px] text-brand-900">
      <Lock className="mt-0.5 size-5 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

/** The customer's own job: edit, add files, cancel. */
function OwnerPanel({
  job,
  onChange,
}: {
  job: Job;
  onChange: (job: Job) => void;
}) {
  if (job.status === "cancelled") {
    return (
      <SectionCard title="Cancelled">
        <p className="text-[15px] text-stone-700">
          You cancelled this job
          {job.cancelledAt ? ` on ${formatDate(job.cancelledAt)}` : ""}.
          Professionals can no longer see it.
        </p>
        {job.cancelReason && (
          <p className="mt-3 text-[15px] text-stone-600">
            Reason: {job.cancelReason}
          </p>
        )}
        <ButtonLink href={ROUTES.postJob} className="mt-5">
          Post a new job
        </ButtonLink>
      </SectionCard>
    );
  }
  return (
    <>
      <OwnerQuotationsPanel job={job} />
      {job.editable && (
        <SectionCard title="Your job">
          <ButtonLink
            href={editJobHref(job.id)}
            variant="outline"
            className="w-full"
          >
            <Pencil aria-hidden />
            Edit details
          </ButtonLink>
          <AddFiles job={job} onChange={onChange} />
        </SectionCard>
      )}
      {CANCELLABLE.includes(job.status) && (
        <CancelJob job={job} onChange={onChange} />
      )}
      <PrivacyNote>
        Professionals see only the general area. Your address and phone number
        are shared with the one you choose, after you both confirm.
      </PrivacyNote>
    </>
  );
}

function AddFiles({
  job,
  onChange,
}: {
  job: Job;
  onChange: (job: Job) => void;
}) {
  const count = (kind: JobAttachment["kind"]) =>
    job.attachments.filter((a) => a.kind === kind).length;
  const [photos, setPhotos] = useState<File[]>([]);
  const [documents, setDocuments] = useState<File[]>([]);
  const [voiceNote, setVoiceNote] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const chosen = photos.length + documents.length + (voiceNote ? 1 : 0);

  async function upload() {
    setSaving(true);
    setProblem(null);
    try {
      onChange(await addJobFiles(job.id, { photos, documents, voiceNote }));
      setPhotos([]);
      setDocuments([]);
      setVoiceNote(null);
    } catch (error) {
      const fields =
        error instanceof ApiError ? Object.values(error.fieldErrors) : [];
      setProblem(
        fields.length
          ? `Not added: ${fields.join("; ")}.`
          : errorMessage(
              error,
              "We couldn't add those files. Please try again.",
            ),
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-6 space-y-5 border-t border-stone-200 pt-5">
      <p className="text-sm font-semibold text-stone-900">Add files</p>
      <PhotoPicker
        files={photos}
        onChange={setPhotos}
        max={JOB_LIMITS.photos}
        maxMb={JOB_LIMITS.photoMb}
        existing={count("photo")}
      />
      <DocumentPicker
        files={documents}
        onChange={setDocuments}
        max={JOB_LIMITS.documents}
        maxMb={JOB_LIMITS.documentMb}
        existing={count("document")}
      />
      {count("voice") === 0 && (
        <VoiceNoteInput value={voiceNote} onChange={setVoiceNote} />
      )}
      {problem && <FormAlert>{problem}</FormAlert>}
      {chosen > 0 && (
        <Button onClick={upload} disabled={saving} className="w-full">
          {saving ? (
            <Busy>Uploading…</Busy>
          ) : (
            <>
              <Upload aria-hidden />
              Add {chosen} file{chosen === 1 ? "" : "s"}
            </>
          )}
        </Button>
      )}
    </div>
  );
}

function CancelJob({
  job,
  onChange,
}: {
  job: Job;
  onChange: (job: Job) => void;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  async function confirm() {
    setSaving(true);
    setProblem(null);
    try {
      onChange(await cancelJob(job.id, reason));
    } catch (error) {
      setProblem(
        errorMessage(error, "We couldn't cancel this job. Please try again."),
      );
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
        <Trash2 aria-hidden />
        Cancel this job
      </Button>
    );
  }
  return (
    <SectionCard title="Cancel this job?">
      <p className="text-[15px] text-stone-700">
        Professionals will no longer see it. You can&apos;t undo this, but you
        can post it again.
      </p>
      <TextArea
        label="Why are you cancelling?"
        optional
        rows={3}
        maxLength={300}
        className="mt-4"
        value={reason}
        onChange={setReason}
      />
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      <div className="mt-5 flex flex-col gap-3">
        <Button onClick={confirm} disabled={saving}>
          {saving ? <Busy>Cancelling…</Busy> : "Yes, cancel the job"}
        </Button>
        <Button
          variant="outline"
          onClick={() => setOpen(false)}
          disabled={saving}
        >
          Keep the job
        </Button>
      </div>
    </SectionCard>
  );
}
