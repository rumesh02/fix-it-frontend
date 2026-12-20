"use client";

import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  Clock,
  ExternalLink,
  FileText,
  FileUp,
  Images,
  Pencil,
} from "lucide-react";
import {
  Busy,
  FilePickerButton,
  FormAlert,
  SelectInput,
} from "@/components/forms/controls";
import {
  WorkerJobsCard,
  WorkerQuotationsCard,
} from "@/components/jobs/dashboard-jobs";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES, workerHref } from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { districtName } from "@/i18n/places";
import {
  getWorkerProfile,
  setWorkerPhoto,
  uploadWorkerDocuments,
} from "@/services/profile";
import type { SessionUser } from "@/types/auth";
import type { DocumentType, WorkerProfile } from "@/types/profile";
import { WEEKDAYS, formatSize, workFieldName } from "./labels";
import {
  CardSkeleton,
  DetailList,
  LoadFailed,
  ProfileHeader,
  SectionCard,
  StatusBadge,
} from "./parts";

export function WorkerDashboard({
  user,
  onLogOut,
}: {
  user: SessionUser;
  onLogOut: () => void;
}) {
  const { result, reload, set } = useApi(getWorkerProfile);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const profile = result.state === "ready" ? result.data : null;
  const { m, L, p } = useI18n();

  async function changePhoto(file: File) {
    setPhotoBusy(true);
    setPhotoError(null);
    try {
      set(await setWorkerPhoto(file));
    } catch (error) {
      setPhotoError(errorMessage(error, m.profile.photoFailed));
    } finally {
      setPhotoBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <ProfileHeader
        roleLabel={m.profile.roles.provider}
        name={profile?.name ?? user.name}
        email={user.email}
        phone={profile?.phone ?? user.phone}
        photoUrl={profile?.photoUrl}
        onLogOut={onLogOut}
        actions={
          profile && (
            <FilePickerButton
              accept="image/jpeg,image/png,image/webp"
              disabled={photoBusy}
              onPick={([file]) => changePhoto(file)}
              variant="outline-light"
            >
              {photoBusy ? (
                <Busy>{L((m) => m.common.saving)}</Busy>
              ) : (
                <>
                  <Camera aria-hidden />
                  {L((m) => m.profile.changePhoto)}
                </>
              )}
            </FilePickerButton>
          )
        }
      />
      {photoError && <FormAlert>{photoError}</FormAlert>}

      {result.state === "loading" && (
        <>
          <CardSkeleton className="h-28" />
          <CardSkeleton className="h-72" />
        </>
      )}
      {result.state === "failed" && <LoadFailed onRetry={reload} />}
      {profile && (
        <>
          <VerificationPanel profile={profile} onChange={set} />
          {profile.profileComplete ? (
            <ProfileSummary profile={profile} />
          ) : (
            <CompleteProfileCallout />
          )}
          <SectionCard
            title={m.profile.worker.portfolio}
            action={
              <ButtonLink href={ROUTES.portfolio} variant="outline">
                <Images aria-hidden />
                {L((m) => m.profile.worker.managePortfolio)}
              </ButtonLink>
            }
          >
            <p className="text-stone-600">
              {profile.portfolioCount === 0
                ? m.profile.worker.portfolioEmpty
                : p((m) => m.profile.worker.portfolioCount, profile.portfolioCount)}
            </p>
          </SectionCard>
          <DocumentsCard profile={profile} onChange={set} />
        </>
      )}

      <WorkerQuotationsCard />
      <WorkerJobsCard />
    </div>
  );
}

/** Where verification stands, and what the worker can do about it. */
function VerificationPanel({
  profile,
  onChange,
}: {
  profile: WorkerProfile;
  onChange: (profile: WorkerProfile) => void;
}) {
  const status = profile.verificationStatus;
  const { m, L } = useI18n();
  const x = m.profile.worker;

  if (status === "verified") {
    return (
      <div className="flex flex-col gap-4 rounded-2xl bg-emerald-50 p-5 text-emerald-900 ring-1 ring-emerald-200 sm:flex-row sm:items-center">
        <BadgeCheck className="size-6 shrink-0" aria-hidden />
        <p className="flex-1">
          <span className="block font-semibold">{x.verified}</span>
          {x.verifiedText}
        </p>
        <ButtonLink href={workerHref(profile.id)} variant="outline">
          <ExternalLink aria-hidden />
          {L((m) => m.profile.worker.viewPublic)}
        </ButtonLink>
      </div>
    );
  }

  if (status === "pending") {
    return (
      <p className="flex items-start gap-3 rounded-2xl bg-amber-50 p-5 text-amber-900 ring-1 ring-amber-200">
        <Clock className="mt-0.5 size-5 shrink-0" aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{x.checking}</span>
          {x.checkingText}
        </span>
      </p>
    );
  }

  const heading =
    status === "rejected"
      ? x.rejected
      : status === "needs_more_info"
        ? x.needsMore
        : x.sendDocs;

  return (
    <div className="rounded-2xl bg-amber-50 p-5 text-amber-950 ring-1 ring-amber-200 sm:p-6">
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge status={status} />
        <p className="font-semibold">{heading}</p>
      </div>
      {profile.verificationNote && (
        <blockquote className="mt-4 rounded-xl bg-white p-4 text-[15px] text-stone-800 ring-1 ring-amber-200">
          <span className="block text-sm font-semibold text-stone-500">
            {x.teamMessage}
          </span>
          {profile.verificationNote}
        </blockquote>
      )}
      <DocumentUpload types={documentTypes(profile)} onChange={onChange} />
    </div>
  );
}

/** Types a worker may upload; identity documents can't change once verified (the API agrees). */
function documentTypes(profile: WorkerProfile): DocumentType[] {
  const types: DocumentType[] =
    profile.providerType === "company"
      ? ["br", "company_profile", "experience"]
      : ["nic", "qualification", "experience"];
  return profile.verificationStatus === "verified"
    ? types.filter((t) => t !== "nic" && t !== "br")
    : types;
}

function DocumentUpload({
  types,
  onChange,
}: {
  types: DocumentType[];
  onChange: (profile: WorkerProfile) => void;
}) {
  const [type, setType] = useState<DocumentType>(types[0]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const { m, L } = useI18n();
  const x = m.profile.worker;

  async function upload(files: File[]) {
    setBusy(true);
    setError(null);
    setDone(false);
    try {
      onChange(await uploadWorkerDocuments(type, files));
      setDone(true);
    } catch (err) {
      setError(errorMessage(err, x.uploadFailed));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
      <SelectInput
        label={L((m) => m.profile.worker.sending, undefined, "start")}
        value={type}
        onChange={(value) => setType(value as DocumentType)}
        options={types.map((t) => ({ value: t, label: m.labels.document[t] }))}
      />
      <FilePickerButton
        accept="application/pdf,image/jpeg"
        multiple
        disabled={busy || !type}
        onPick={upload}
        className="h-13!"
      >
        {busy ? (
          <Busy>{L((m) => m.common.uploading)}</Busy>
        ) : (
          <>
            <FileUp aria-hidden />
            {L((m) => m.profile.worker.chooseFiles)}
          </>
        )}
      </FilePickerButton>
      <p className="text-sm text-stone-500 sm:col-span-2">{x.docTypes}</p>
      {done && (
        <p
          role="status"
          className="text-sm font-semibold text-emerald-800 sm:col-span-2"
        >
          {x.uploaded}
        </p>
      )}
      {error && (
        <div className="sm:col-span-2">
          <FormAlert>{error}</FormAlert>
        </div>
      )}
    </div>
  );
}

function CompleteProfileCallout() {
  const { m, L } = useI18n();
  const x = m.profile.worker;
  return (
    <div className="relative isolate overflow-hidden rounded-3xl bg-brand-600 p-6 text-white sm:p-8">
      <div
        aria-hidden
        className="absolute -right-16 -bottom-24 -z-10 size-64 rounded-full bg-white/15 blur-2xl"
      />
      <p className="text-sm font-semibold tracking-wide text-brand-100 uppercase">
        {L((m) => m.profile.worker.fewMinutes, undefined, "start")}
      </p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight">{x.complete}</h2>
      <p className="mt-2 max-w-xl text-white/90">{x.completeText}</p>
      <ButtonLink
        href={ROUTES.profileSetup}
        variant="white"
        size="lg"
        className="mt-6"
      >
        {L((m) => m.profile.worker.completeButton)}
        <ArrowRight aria-hidden />
      </ButtonLink>
    </div>
  );
}

function ProfileSummary({ profile }: { profile: WorkerProfile }) {
  const { m, L, t, f } = useI18n();
  const x = m.profile.worker;
  const others = profile.workFields.filter(
    (field) => field !== profile.primaryCategory,
  );
  const days = WEEKDAYS.filter((d) =>
    profile.workingHours.some((h) => h.day === d),
  );
  const districts = profile.coverage.map((d) => districtName(m, d)).join(", ");
  const today = new Date().toISOString().slice(0, 10);
  const upcomingOff = profile.timeOff.filter((t) => t.endsOn >= today);

  return (
    <SectionCard
      title={x.workProfile}
      action={
        <ButtonLink href={ROUTES.profileSetup} variant="outline">
          <Pencil aria-hidden />
          {L((m) => m.profile.worker.edit)}
        </ButtonLink>
      }
    >
      {profile.description && (
        <p className="mb-6 whitespace-pre-line text-stone-700">
          {profile.description}
        </p>
      )}
      <DetailList
        rows={[
          { label: x.mainWork, value: workFieldName(m, profile.primaryCategory) },
          {
            label: x.alsoDoes,
            value: others.map((slug) => workFieldName(m, slug)).join(", ") || null,
          },
          { label: x.otherWork, value: profile.otherWork },
          {
            label: x.experience,
            value: profile.experience
              ? ((m.register.experience as Record<string, string>)[profile.experience] ??
                profile.experience)
              : null,
          },
          {
            label: x.basedIn,
            value: [profile.baseCity, profile.baseDistrict && districtName(m, profile.baseDistrict)]
              .filter(Boolean)
              .join(", "),
          },
          {
            label: x.takesJobsIn,
            value: profile.travelAvailable
              ? t((m) => m.profile.worker.willTravel, { districts })
              : districts,
          },
          {
            label: x.works,
            value: profile.workType ? m.labels.workType[profile.workType] : null,
          },
          {
            label: x.workingDays,
            value: days
              .map((d) => {
                const h = profile.workingHours.find((wh) => wh.day === d)!;
                return t((m) => m.profile.worker.dayHours, {
                  day: m.labels.weekdaysShort[d],
                  start: f.timeOfDay(h.start),
                  end: f.timeOfDay(h.end),
                });
              })
              .join(" · "),
          },
          {
            label: x.timeOff,
            value:
              upcomingOff
                .map((off) =>
                  t((m) => m.profile.worker.dateRange, {
                    start: f.date(off.startsOn),
                    end: f.date(off.endsOn),
                  }),
                )
                .join(", ") || null,
          },
        ]}
      />
    </SectionCard>
  );
}

function DocumentsCard({
  profile,
  onChange,
}: {
  profile: WorkerProfile;
  onChange: (profile: WorkerProfile) => void;
}) {
  const status = profile.verificationStatus;
  const canAdd = status === "verified" || status === "pending";
  const { m, f } = useI18n();
  const x = m.profile.worker;
  return (
    <SectionCard title={x.documents}>
      {profile.documents.length === 0 ? (
        <p className="text-stone-600">{x.noDocuments}</p>
      ) : (
        <ul className="divide-y divide-stone-100">
          {profile.documents.map((doc) => (
            <li key={doc.id} className="flex items-center gap-3 py-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-stone-100 text-stone-600">
                <FileText className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-stone-900">
                  {doc.filename ?? x.document}
                </span>
                <span className="text-sm text-stone-500">
                  {m.labels.document[doc.type]} · {formatSize(doc.sizeBytes, m)} ·{" "}
                  {f.date(doc.uploadedAt)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-sm text-stone-500">{x.documentsPrivate}</p>
      {canAdd && (
        <div className="mt-2 border-t border-stone-100">
          <DocumentUpload types={documentTypes(profile)} onChange={onChange} />
        </div>
      )}
    </SectionCard>
  );
}
