"use client";

import Image from "next/image";
import Link from "@/i18n/navigation";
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
import { CoordinationCard } from "@/components/coordination/coordination-card";
import { Busy, FormAlert, TextArea } from "@/components/forms/controls";
import { formatSize, workFieldName } from "@/components/profile/labels";
import {
  CardSkeleton,
  DetailList,
  LoadFailed,
  SectionCard,
} from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  ROUTES,
  adminJobHref,
  compareQuotationsHref,
  confirmationHref,
  editJobHref,
} from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { districtName } from "@/i18n/places";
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
import { formatBudget, postedAgo } from "./labels";
import {
  OwnerQuotationsPanel,
  WorkerQuotePanel,
} from "@/components/quotations/job-panels";
import { JobsFrame, Notice, RoleGate } from "./role-gate";
import { VoiceNoteInput } from "./voice-note";

export function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const { m } = useI18n();
  return (
    <RoleGate
      roles={["customer", "provider", "admin"]}
      loggedOut={{
        title: m.jobs.detail.loggedOutTitle,
        text: m.jobs.detail.loggedOutText,
      }}
      wrongRole={null}
    >
      {(user) => <JobLoader id={id} user={user} />}
    </RoleGate>
  );
}

function JobLoader({ id, user }: { id: string; user: SessionUser }) {
  const { result, reload, set } = useApi(() => getJob(id));
  const { m, L } = useI18n();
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
            title={m.jobs.edit.notFound}
            actions={
              <ButtonLink
                href={
                  user.role === "provider" ? ROUTES.findJobs : ROUTES.myJobs
                }
                size="lg"
              >
                {L((m) =>
                  user.role === "provider" ? m.jobs.detail.findOther : m.jobs.gate.goToMyJobs,
                )}
              </ButtonLink>
            }
          >
            {m.jobs.detail.notFoundText}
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
  const i18n = useI18n();
  const { m, L, t, p, f } = i18n;
  const x = m.jobs.detail;

  async function remove(attachment: JobAttachment) {
    setRemoving(attachment.id);
    setProblem(null);
    try {
      onChange(await removeJobFile(job.id, attachment.id));
    } catch (error) {
      setProblem(errorMessage(error, x.removeFailed));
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
        aria-label={t((m) => m.common.removeFile, {
          name: attachment.filename ?? attachment.kind,
        })}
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
        {L(
          (m) =>
            job.mine
              ? m.jobs.my.title
              : user.role === "provider"
                ? m.jobs.gate.findJobs
                : m.jobs.detail.back,
          undefined,
          "start",
        )}
      </Link>

      <header className="mt-4 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <JobStatusBadge status={job.status} />
          <p className="text-sm font-semibold text-brand-700">
            {workFieldName(m, job.category)}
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
            {t((m) => m.jobs.detail.place, (m) => ({
              city: job.city,
              district: districtName(m, job.district),
            }))}
          </li>
          <li className="flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden />
            {job.mine
              ? t((m) => m.jobs.detail.posted, { when: postedAgo(job.postedAt, i18n) })
              : t((m) => m.jobs.detail.postedBy, {
                  when: postedAgo(job.postedAt, i18n),
                  name: job.postedBy.firstName,
                })}
          </li>
        </ul>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-6">
          <SectionCard title={x.about}>
            <p className="text-[15px] leading-relaxed whitespace-pre-line text-stone-800">
              {job.description}
            </p>
            {voice && (
              <div className="mt-5">
                <p className="mb-2 text-sm font-medium text-stone-500">
                  {x.voiceNote}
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
            <SectionCard title={t((m) => m.jobs.detail.photos, { count: photos.length })}>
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
                        alt={photo.filename ?? x.photoAlt}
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
            <SectionCard title={x.documents}>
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
                      {doc.filename ?? x.document}
                    </a>
                    <span className="text-sm text-stone-500">
                      {formatSize(doc.sizeBytes, m)}
                    </span>
                    <Download className="size-4 text-stone-500" aria-hidden />
                    {removeButton(doc)}
                  </li>
                ))}
              </ul>
            </SectionCard>
          )}
          {problem && <FormAlert>{problem}</FormAlert>}

          <SectionCard title={x.details}>
            <DetailList
              rows={[
                { label: x.budget, value: formatBudget(job.budget, i18n) },
                {
                  label: x.preferredStart,
                  value: job.preferredStartTime
                    ? t((m) => m.jobs.detail.startAt, {
                        date: f.date(job.preferredStartDate),
                        time: f.timeOfDay(job.preferredStartTime),
                      })
                    : f.date(job.preferredStartDate),
                },
                { label: x.date, value: m.labels.schedule[job.scheduleType] },
                {
                  label: x.expectedTime,
                  value: m.labels.duration[job.expectedDuration],
                },
                {
                  label: x.workersNeeded,
                  value: p((m) => m.jobs.detail.people, job.workersNeeded),
                },
                { label: x.area, value: job.areaDescription },
                { label: x.skills, value: job.requiredSkills },
                { label: x.tools, value: job.toolsEquipment },
                { label: x.extra, value: job.extraInstructions },
              ]}
            />
          </SectionCard>
        </div>

        <aside className="min-w-0 space-y-6">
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
  const { m, L, t } = useI18n();
  if (role === "admin") {
    return (
      <SectionCard title={m.jobs.detail.adminView}>
        <p className="text-[15px] text-stone-600">
          {m.jobs.detail.adminText}
          {job.cancelledBy === "admin" && ` ${m.jobs.detail.fixitCancelled}`}
          {job.cancelReason &&
            ` ${
              job.cancelledBy === "admin"
                ? t((m) => m.jobs.detail.reason, { reason: job.cancelReason })
                : t((m) => m.jobs.detail.adminCancelled, { reason: job.cancelReason })
            }`}
        </p>
        <ButtonLink href={adminJobHref(job.id)} className="mt-5 w-full">
          {L((m) => m.jobs.detail.adminManage)}
        </ButtonLink>
        <ButtonLink
          href={compareQuotationsHref(job.id)}
          variant="outline"
          className="mt-3 w-full"
        >
          {L((m) => m.jobs.detail.seeQuotations, { count: job.quotationCount ?? 0 })}
        </ButtonLink>
        {job.status !== "open" &&
          job.status !== "applications_received" &&
          job.status !== "cancelled" && (
            <ButtonLink
              href={confirmationHref(job.id)}
              variant="outline"
              className="mt-3 w-full"
            >
              {L((m) => m.jobs.detail.seeConfirmation)}
            </ButtonLink>
          )}
      </SectionCard>
    );
  }
  return (
    <>
      <WorkerQuotePanel job={job} />
      <PrivacyNote>{m.jobs.detail.workerPrivacy}</PrivacyNote>
    </>
  );
}

function PrivacyNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-3 rounded-2xl bg-brand-50 p-4 text-[15px] text-brand-900">
      <Lock className="mt-0.5 size-5 shrink-0" aria-hidden />
      <span className="min-w-0 flex-1">{children}</span>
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
  const { m, L, t, f } = useI18n();
  const x = m.jobs.detail;
  if (job.status === "cancelled") {
    return (
      <SectionCard title={x.cancelledTitle}>
        <p className="text-[15px] text-stone-700">
          {job.cancelledBy === "admin"
            ? job.cancelledAt
              ? t((m) => m.jobs.detail.fixitCancelledOn, { date: f.date(job.cancelledAt) })
              : x.fixitCancelled
            : job.cancelledAt
              ? t((m) => m.jobs.detail.youCancelledOn, { date: f.date(job.cancelledAt) })
              : x.youCancelled}
        </p>
        {job.cancelReason && (
          <p className="mt-3 text-[15px] text-stone-600">
            {t((m) => m.jobs.detail.reason, { reason: job.cancelReason ?? "" })}
          </p>
        )}
        <ButtonLink href={ROUTES.postJob} className="mt-5">
          {L((m) => m.jobs.detail.postNew)}
        </ButtonLink>
      </SectionCard>
    );
  }
  return (
    <>
      <OwnerQuotationsPanel job={job} />
      <CoordinationCard jobId={job.id} you="customer" version={job.updatedAt} />
      {job.editable && (
        <SectionCard title={x.yourJob}>
          <ButtonLink
            href={editJobHref(job.id)}
            variant="outline"
            className="w-full"
          >
            <Pencil aria-hidden />
            {L((m) => m.jobs.detail.editDetails)}
          </ButtonLink>
          <AddFiles job={job} onChange={onChange} />
        </SectionCard>
      )}
      {CANCELLABLE.includes(job.status) && (
        <CancelJob job={job} onChange={onChange} />
      )}
      <PrivacyNote>{x.ownerPrivacy}</PrivacyNote>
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
  const { m, L, Lp, t } = useI18n();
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
          ? t((m) => m.jobs.detail.notAdded, { reasons: fields.join("; ") })
          : errorMessage(error, m.jobs.detail.addFailed),
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-6 space-y-5 border-t border-stone-200 pt-5">
      <p className="text-sm font-semibold text-stone-900">{m.jobs.detail.addFiles}</p>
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
            <Busy>{L((m) => m.common.uploading)}</Busy>
          ) : (
            <>
              <Upload aria-hidden />
              {Lp((m) => m.jobs.detail.addCount, chosen)}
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
  const { m, L } = useI18n();
  const x = m.jobs.detail;

  async function confirm() {
    setSaving(true);
    setProblem(null);
    try {
      onChange(await cancelJob(job.id, reason));
    } catch (error) {
      setProblem(errorMessage(error, x.cancelFailed));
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
        {L((m) => m.jobs.detail.cancelJob)}
      </Button>
    );
  }
  return (
    <SectionCard title={x.cancelTitle}>
      <p className="text-[15px] text-stone-700">{x.cancelText}</p>
      <TextArea
        label={L((m) => m.jobs.detail.cancelWhy, undefined, "start")}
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
          {saving ? (
            <Busy>{L((m) => m.jobs.detail.cancelling)}</Busy>
          ) : (
            L((m) => m.jobs.detail.confirmCancel)
          )}
        </Button>
        <Button
          variant="outline"
          onClick={() => setOpen(false)}
          disabled={saving}
        >
          {L((m) => m.jobs.detail.keep)}
        </Button>
      </div>
    </SectionCard>
  );
}
