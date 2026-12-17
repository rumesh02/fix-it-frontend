"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Download, Eye, FileText, X } from "lucide-react";
import {
  Busy,
  ChipToggle,
  Choices,
  FormAlert,
  TextArea,
} from "@/components/forms/controls";
import {
  DOCUMENT_LABELS,
  VERIFICATION_LABELS,
  formatDate,
  formatSize,
  workFieldName,
} from "@/components/profile/labels";
import {
  Avatar,
  CardSkeleton,
  DetailList,
  LoadFailed,
  SectionCard,
  StatusBadge,
} from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";
import {
  decideVerification,
  downloadWorkerDocument,
  getWorkerForReview,
} from "@/services/admin";
import type {
  AdminWorkerDetail,
  VerificationDecision,
  WorkerDocument,
} from "@/types/profile";

export function WorkerReview() {
  const { id } = useParams<{ id: string }>();
  const { result, reload, set } = useApi(() => getWorkerForReview(id), !!id);

  if (result.state === "loading") return <CardSkeleton className="h-[32rem]" />;
  if (result.state === "failed") {
    if (
      result.error instanceof ApiError &&
      [401, 403, 404].includes(result.error.status)
    ) {
      return (
        <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
          <p className="text-stone-700">
            {result.error.status === 404
              ? "There is no such worker."
              : "This page is for the FixIT team only."}
          </p>
        </div>
      );
    }
    return <LoadFailed onRetry={reload} />;
  }
  const w = result.data;
  const isCompany = w.providerType === "company";

  return (
    <div className="space-y-6">
      <ButtonLink href={ROUTES.adminVerifications} variant="outline">
        <ArrowLeft aria-hidden />
        Back to the queue
      </ButtonLink>

      <div className="flex flex-col gap-5 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:flex-row sm:items-center sm:p-8">
        <Avatar name={w.name} photoUrl={w.photoUrl} />
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            {w.name}
          </h1>
          <p className="mt-1 text-stone-600">
            {isCompany ? "Company" : "Person"} · {w.email} · {w.phone}
          </p>
          <p className="mt-1 text-sm text-stone-500">
            Signed up {formatDate(w.registeredAt)}
            {!w.profileComplete && " · work profile not completed yet"}
            {!w.active && " · account suspended"}
          </p>
        </div>
        <StatusBadge status={w.verificationStatus} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <SectionCard title="Identity">
            <DetailList
              rows={
                isCompany
                  ? [
                      { label: "Company name", value: w.companyName },
                      { label: "BR number", value: w.brNumber },
                    ]
                  : [
                      { label: "Name", value: `${w.firstName} ${w.lastName}` },
                      { label: "NIC number", value: w.nicNumber },
                      { label: "Works as", value: w.employmentStatus },
                      { label: "Employer", value: w.employerName },
                      { label: "Designation", value: w.designation },
                    ]
              }
            />
          </SectionCard>
          <SectionCard title="Documents">
            <DocumentList workerId={w.id} documents={w.documents} />
          </SectionCard>
          <SectionCard title="Work and area">
            <DetailList
              rows={[
                { label: "Permanent address", value: w.permanentAddress },
                { label: "Current address", value: w.currentAddress },
                {
                  label: "Work",
                  value: w.workFields.map(workFieldName).join(", "),
                },
                { label: "Other work", value: w.otherWork },
                { label: "Experience", value: w.experience },
                { label: "Districts", value: w.coverage.join(", ") },
              ]}
            />
          </SectionCard>
        </div>
        <div className="space-y-6 lg:col-span-2">
          <DecisionForm worker={w} onDecided={set} />
          <SectionCard title="History">
            {w.history.length === 0 ? (
              <p className="text-stone-600">No decisions yet.</p>
            ) : (
              <ol className="space-y-4">
                {w.history.map((h) => (
                  <li key={h.id} className="text-[15px]">
                    <p className="font-semibold text-stone-900">
                      {VERIFICATION_LABELS[h.fromStatus]} →{" "}
                      {VERIFICATION_LABELS[h.toStatus]}
                    </p>
                    <p className="text-sm text-stone-500">
                      {h.adminName} · {formatDate(h.decidedAt)}
                    </p>
                    {h.note && <p className="mt-1 text-stone-700">{h.note}</p>}
                  </li>
                ))}
              </ol>
            )}
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function DocumentList({
  workerId,
  documents,
}: {
  workerId: number;
  documents: WorkerDocument[];
}) {
  const [open, setOpen] = useState<{ doc: WorkerDocument; url: string } | null>(
    null,
  );
  const [busyId, setBusyId] = useState<number | null>(null);
  const [failure, setFailure] = useState<string | null>(null);

  // Forget the file when the viewer closes or the page is left.
  useEffect(
    () => () => {
      if (open) URL.revokeObjectURL(open.url);
    },
    [open],
  );

  async function fetchDoc(doc: WorkerDocument, then: (url: string) => void) {
    setBusyId(doc.id);
    setFailure(null);
    try {
      const blob = await downloadWorkerDocument(workerId, doc.id);
      then(URL.createObjectURL(blob));
    } catch (error) {
      setFailure(errorMessage(error, "We couldn't open this document."));
    } finally {
      setBusyId(null);
    }
  }

  function save(doc: WorkerDocument) {
    fetchDoc(doc, (url) => {
      const a = document.createElement("a");
      a.href = url;
      a.download = doc.filename ?? "document";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  if (documents.length === 0)
    return <p className="text-stone-600">No documents.</p>;

  return (
    <>
      <ul className="divide-y divide-stone-100">
        {documents.map((doc) => (
          <li key={doc.id} className="flex flex-wrap items-center gap-3 py-3">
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
            <span className="flex gap-2">
              <Button
                variant="outline"
                disabled={busyId !== null}
                onClick={() => fetchDoc(doc, (url) => setOpen({ doc, url }))}
              >
                {busyId === doc.id ? (
                  <Busy>Opening…</Busy>
                ) : (
                  <>
                    <Eye aria-hidden />
                    View
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                aria-label={`Download ${doc.filename ?? "document"}`}
                disabled={busyId !== null}
                onClick={() => save(doc)}
              >
                <Download aria-hidden />
              </Button>
            </span>
          </li>
        ))}
      </ul>
      {failure && (
        <div className="mt-4">
          <FormAlert>{failure}</FormAlert>
        </div>
      )}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.doc.filename ?? "Document"}
          className="fixed inset-0 z-50 flex flex-col bg-stone-950/90 p-4 sm:p-8"
          onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
        >
          <div className="flex items-center justify-between gap-4 text-white">
            <p className="truncate font-semibold">{open.doc.filename}</p>
            <Button
              variant="outline-light"
              autoFocus
              onClick={() => setOpen(null)}
            >
              <X aria-hidden />
              Close
            </Button>
          </div>
          <div className="relative mt-4 flex-1">
            {open.doc.contentType === "application/pdf" ? (
              <iframe
                src={open.url}
                title={open.doc.filename ?? "Document"}
                className="size-full rounded-xl bg-white"
              />
            ) : (
              <Image
                src={open.url}
                alt=""
                fill
                unoptimized
                className="object-contain"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

function DecisionForm({
  worker,
  onDecided,
}: {
  worker: AdminWorkerDetail;
  onDecided: (worker: AdminWorkerDetail) => void;
}) {
  const [decision, setDecision] = useState<VerificationDecision | "">("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const status = worker.verificationStatus;

  if (status === "not_submitted") {
    return (
      <SectionCard title="Decision">
        <p className="text-stone-600">
          This worker hasn&apos;t sent identity documents yet.
        </p>
      </SectionCard>
    );
  }

  const options: { value: VerificationDecision; label: string }[] = [
    { value: "verified", label: "Verify" },
    { value: "needs_more_info", label: "Ask for more" },
    { value: "rejected", label: "Reject" },
  ].filter((o) => o.value !== status) as {
    value: VerificationDecision;
    label: string;
  }[];

  async function submit(event: FormEvent) {
    event.preventDefault();
    setFailure(null);
    if (!decision) return setError("Choose a decision.");
    if (decision !== "verified" && !note.trim())
      return setError("Tell the worker why, or what you need from them.");
    setError(null);
    setSaving(true);
    try {
      onDecided(await decideVerification(worker.id, decision, note.trim()));
      setDecision("");
      setNote("");
    } catch (err) {
      setFailure(
        errorMessage(err, "We couldn't save the decision. Please try again."),
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <SectionCard title="Decision">
      <form noValidate onSubmit={submit} className="space-y-5">
        <Choices label="What do you decide?" error={error ?? undefined}>
          <div className="flex flex-wrap gap-2">
            {options.map((o) => (
              <ChipToggle
                key={o.value}
                type="radio"
                name="decision"
                label={o.label}
                checked={decision === o.value}
                onChange={() => setDecision(o.value)}
              />
            ))}
          </div>
        </Choices>
        <TextArea
          label="Message to the worker"
          optional={decision === "verified" || decision === ""}
          hint="They see this on their profile. Required when rejecting or asking for more."
          maxLength={1000}
          value={note}
          onChange={setNote}
        />
        {failure && <FormAlert>{failure}</FormAlert>}
        <Button type="submit" disabled={saving} className="w-full">
          {saving ? <Busy>Saving…</Busy> : "Save decision"}
        </Button>
      </form>
    </SectionCard>
  );
}
