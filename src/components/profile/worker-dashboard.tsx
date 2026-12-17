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
  Sparkles,
} from "lucide-react";
import {
  Busy,
  FilePickerButton,
  FormAlert,
  SelectInput,
} from "@/components/forms/controls";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES, workerHref } from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import {
  getWorkerProfile,
  setWorkerPhoto,
  uploadWorkerDocuments,
} from "@/services/profile";
import type { SessionUser } from "@/types/auth";
import type { DocumentType, WorkerProfile } from "@/types/profile";
import {
  DOCUMENT_LABELS,
  WEEKDAYS,
  WORK_TYPE_LABELS,
  formatDate,
  formatSize,
  formatTime,
  workFieldName,
} from "./labels";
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

  async function changePhoto(file: File) {
    setPhotoBusy(true);
    setPhotoError(null);
    try {
      set(await setWorkerPhoto(file));
    } catch (error) {
      setPhotoError(
        errorMessage(error, "We couldn't save your photo. Please try again."),
      );
    } finally {
      setPhotoBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <ProfileHeader
        roleLabel="Professional"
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
                <Busy>Saving…</Busy>
              ) : (
                <>
                  <Camera aria-hidden />
                  Change photo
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
            title="Portfolio"
            action={
              <ButtonLink href={ROUTES.portfolio} variant="outline">
                <Images aria-hidden />
                Manage portfolio
              </ButtonLink>
            }
          >
            <p className="text-stone-600">
              {profile.portfolioCount === 0
                ? "Show customers photos of jobs you've done. Profiles with photos get more replies."
                : `${profile.portfolioCount} ${profile.portfolioCount === 1 ? "job" : "jobs"} in your portfolio.`}
            </p>
          </SectionCard>
          <DocumentsCard profile={profile} onChange={set} />
        </>
      )}

      <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-stone-200 px-6 py-16 text-center">
        <Sparkles className="size-8 text-brand-500" aria-hidden />
        <h2 className="mt-4 text-xl font-bold text-stone-900">
          Jobs near you will show here
        </h2>
        <p className="mt-2 max-w-sm text-stone-600">
          Soon you&apos;ll see jobs near you, your quotations and reviews here.
        </p>
      </div>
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

  if (status === "verified") {
    return (
      <div className="flex flex-col gap-4 rounded-2xl bg-emerald-50 p-5 text-emerald-900 ring-1 ring-emerald-200 sm:flex-row sm:items-center">
        <BadgeCheck className="size-6 shrink-0" aria-hidden />
        <p className="flex-1">
          <span className="block font-semibold">You&apos;re verified</span>
          Customers can find your profile and hire you with confidence.
        </p>
        <ButtonLink href={workerHref(profile.id)} variant="outline">
          <ExternalLink aria-hidden />
          View public profile
        </ButtonLink>
      </div>
    );
  }

  if (status === "pending") {
    return (
      <p className="flex items-start gap-3 rounded-2xl bg-amber-50 p-5 text-amber-900 ring-1 ring-amber-200">
        <Clock className="mt-0.5 size-5 shrink-0" aria-hidden />
        <span>
          <span className="block font-semibold">
            We&apos;re checking your documents
          </span>
          This usually takes 1–2 working days. We&apos;ll let you know when you
          can start sending quotations.
        </span>
      </p>
    );
  }

  const heading =
    status === "rejected"
      ? "We couldn't verify your account"
      : status === "needs_more_info"
        ? "We need a little more from you"
        : "Send your documents to get verified";

  return (
    <div className="rounded-2xl bg-amber-50 p-5 text-amber-950 ring-1 ring-amber-200 sm:p-6">
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge status={status} />
        <p className="font-semibold">{heading}</p>
      </div>
      {profile.verificationNote && (
        <blockquote className="mt-4 rounded-xl bg-white p-4 text-[15px] text-stone-800 ring-1 ring-amber-200">
          <span className="block text-sm font-semibold text-stone-500">
            Message from the FixIT team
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

  async function upload(files: File[]) {
    setBusy(true);
    setError(null);
    setDone(false);
    try {
      onChange(await uploadWorkerDocuments(type, files));
      setDone(true);
    } catch (err) {
      setError(
        errorMessage(err, "We couldn't upload your files. Please try again."),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
      <SelectInput
        label="What are you sending?"
        value={type}
        onChange={(value) => setType(value as DocumentType)}
        options={types.map((t) => ({ value: t, label: DOCUMENT_LABELS[t] }))}
      />
      <FilePickerButton
        accept="application/pdf,image/jpeg"
        multiple
        disabled={busy || !type}
        onPick={upload}
        className="h-13!"
      >
        {busy ? (
          <Busy>Uploading…</Busy>
        ) : (
          <>
            <FileUp aria-hidden />
            Choose files
          </>
        )}
      </FilePickerButton>
      <p className="text-sm text-stone-500 sm:col-span-2">
        PDF or JPG, up to 10 MB each. Your documents are kept private.
      </p>
      {done && (
        <p
          role="status"
          className="text-sm font-semibold text-emerald-800 sm:col-span-2"
        >
          Uploaded. We&apos;ll check it soon.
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
  return (
    <div className="relative isolate overflow-hidden rounded-3xl bg-brand-600 p-6 text-white sm:p-8">
      <div
        aria-hidden
        className="absolute -right-16 -bottom-24 -z-10 size-64 rounded-full bg-white/15 blur-2xl"
      />
      <p className="text-sm font-semibold tracking-wide text-brand-100 uppercase">
        A few minutes
      </p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight">
        Complete your profile
      </h2>
      <p className="mt-2 max-w-xl text-white/90">
        Tell customers what you do, where you work and when you&apos;re
        available. Complete profiles are shown to customers once you&apos;re
        verified.
      </p>
      <ButtonLink
        href={ROUTES.profileSetup}
        variant="white"
        size="lg"
        className="mt-6"
      >
        Complete my profile
        <ArrowRight aria-hidden />
      </ButtonLink>
    </div>
  );
}

function ProfileSummary({ profile }: { profile: WorkerProfile }) {
  const others = profile.workFields.filter(
    (f) => f !== profile.primaryCategory,
  );
  const days = WEEKDAYS.filter((d) =>
    profile.workingHours.some((h) => h.day === d.value),
  );
  const today = new Date().toISOString().slice(0, 10);
  const upcomingOff = profile.timeOff.filter((t) => t.endsOn >= today);

  return (
    <SectionCard
      title="Your work profile"
      action={
        <ButtonLink href={ROUTES.profileSetup} variant="outline">
          <Pencil aria-hidden />
          Edit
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
          { label: "Main work", value: workFieldName(profile.primaryCategory) },
          {
            label: "Also does",
            value: others.map(workFieldName).join(", ") || null,
          },
          { label: "Other work", value: profile.otherWork },
          { label: "Experience", value: profile.experience },
          {
            label: "Based in",
            value: [profile.baseCity, profile.baseDistrict]
              .filter(Boolean)
              .join(", "),
          },
          {
            label: "Takes jobs in",
            value: `${profile.coverage.join(", ")}${profile.travelAvailable ? " · will travel further" : ""}`,
          },
          {
            label: "Works",
            value: profile.workType ? WORK_TYPE_LABELS[profile.workType] : null,
          },
          {
            label: "Working days",
            value: days
              .map((d) => {
                const h = profile.workingHours.find((x) => x.day === d.value)!;
                return `${d.short} ${formatTime(h.start)}–${formatTime(h.end)}`;
              })
              .join(" · "),
          },
          {
            label: "Time off",
            value:
              upcomingOff
                .map(
                  (t) => `${formatDate(t.startsOn)} – ${formatDate(t.endsOn)}`,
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
  return (
    <SectionCard title="Your documents">
      {profile.documents.length === 0 ? (
        <p className="text-stone-600">No documents yet.</p>
      ) : (
        <ul className="divide-y divide-stone-100">
          {profile.documents.map((doc) => (
            <li key={doc.id} className="flex items-center gap-3 py-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-stone-100 text-stone-600">
                <FileText className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-stone-900">
                  {doc.filename ?? "Document"}
                </span>
                <span className="text-sm text-stone-500">
                  {DOCUMENT_LABELS[doc.type]} · {formatSize(doc.sizeBytes)} ·{" "}
                  {formatDate(doc.uploadedAt)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-sm text-stone-500">
        Only you and the FixIT team can see these. Customers never do.
      </p>
      {canAdd && (
        <div className="mt-2 border-t border-stone-100">
          <DocumentUpload types={documentTypes(profile)} onChange={onChange} />
        </div>
      )}
    </SectionCard>
  );
}
