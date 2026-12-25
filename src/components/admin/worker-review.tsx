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
import { formatSize, workFieldName } from "@/components/profile/labels";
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
import { useI18n } from "@/i18n/client";
import { districtName } from "@/i18n/places";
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
  const { m, L, t, f } = useI18n();
  const x = m.admin.worker;

  if (result.state === "loading") return <CardSkeleton className="h-[32rem]" />;
  if (result.state === "failed") {
    if (
      result.error instanceof ApiError &&
      [401, 403, 404].includes(result.error.status)
    ) {
      return (
        <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
          <p className="text-stone-700">
            {result.error.status === 404 ? x.noSuch : m.admin.teamOnly}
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
        {L((m) => m.admin.worker.back)}
      </ButtonLink>

      <div className="flex flex-col gap-5 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:flex-row sm:items-center sm:p-8">
        <Avatar name={w.name} photoUrl={w.photoUrl} />
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            {w.name}
          </h1>
          <p className="mt-1 text-stone-600">
            {isCompany ? m.admin.queue.company : m.admin.queue.person} · {w.email} ·{" "}
            {w.phone}
          </p>
          <p className="mt-1 text-sm text-stone-500">
            {t((m) => m.admin.worker.signedUp, { date: f.date(w.registeredAt) })}
            {!w.profileComplete && x.incomplete}
            {!w.active && x.suspended}
          </p>
        </div>
        <StatusBadge status={w.verificationStatus} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="min-w-0 space-y-6 lg:col-span-3">
          <SectionCard title={x.identity}>
            <DetailList
              rows={
                isCompany
                  ? [
                      { label: x.companyName, value: w.companyName },
                      { label: x.brNumber, value: w.brNumber },
                    ]
                  : [
                      { label: x.name, value: `${w.firstName} ${w.lastName}` },
                      { label: x.nicNumber, value: w.nicNumber },
                      {
                        label: x.worksAs,
                        value:
                          w.employmentStatus &&
                          (typeof (m.register.fields as Record<string, unknown>)[w.employmentStatus] ===
                          "string"
                            ? ((m.register.fields as Record<string, unknown>)[
                                w.employmentStatus
                              ] as string)
                            : w.employmentStatus),
                      },
                      { label: x.employer, value: w.employerName },
                      { label: x.designation, value: w.designation },
                    ]
              }
            />
          </SectionCard>
          <SectionCard title={x.documents}>
            <DocumentList workerId={w.id} documents={w.documents} />
          </SectionCard>
          <SectionCard title={x.workArea}>
            <DetailList
              rows={[
                { label: x.permanentAddress, value: w.permanentAddress },
                { label: x.currentAddress, value: w.currentAddress },
                {
                  label: x.work,
                  value: w.workFields.map((slug) => workFieldName(m, slug)).join(", "),
                },
                { label: x.otherWork, value: w.otherWork },
                {
                  label: x.experience,
                  value:
                    w.experience &&
                    ((m.register.experience as Record<string, string>)[w.experience] ??
                      w.experience),
                },
                {
                  label: x.districts,
                  value: w.coverage.map((d) => districtName(m, d)).join(", "),
                },
              ]}
            />
          </SectionCard>
        </div>
        <div className="min-w-0 space-y-6 lg:col-span-2">
          <DecisionForm worker={w} onDecided={set} />
          <SectionCard title={x.history}>
            {w.history.length === 0 ? (
              <p className="text-stone-600">{x.noDecisions}</p>
            ) : (
              <ol className="space-y-4">
                {w.history.map((h) => (
                  <li key={h.id} className="text-[15px]">
                    <p className="font-semibold text-stone-900">
                      {m.labels.verification[h.fromStatus]} →{" "}
                      {m.labels.verification[h.toStatus]}
                    </p>
                    <p className="text-sm text-stone-500">
                      {h.adminName} · {f.date(h.decidedAt)}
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
  const { m, L, t, f } = useI18n();
  const x = m.admin.worker;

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
      setFailure(errorMessage(error, x.openFailed));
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
    return <p className="text-stone-600">{x.noDocuments}</p>;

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
                {doc.filename ?? m.quotes.document}
              </span>
              <span className="text-sm text-stone-500">
                {m.labels.document[doc.type]} · {formatSize(doc.sizeBytes, m)} ·{" "}
                {f.date(doc.uploadedAt)}
              </span>
            </span>
            <span className="flex gap-2">
              <Button
                variant="outline"
                disabled={busyId !== null}
                onClick={() => fetchDoc(doc, (url) => setOpen({ doc, url }))}
              >
                {busyId === doc.id ? (
                  <Busy>{L((m) => m.admin.worker.opening)}</Busy>
                ) : (
                  <>
                    <Eye aria-hidden />
                    {L((m) => m.admin.worker.view)}
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                aria-label={t((m) => m.admin.worker.download, {
                  name: doc.filename ?? m.quotes.document,
                })}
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
          aria-label={open.doc.filename ?? m.quotes.document}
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
              {L((m) => m.admin.worker.close)}
            </Button>
          </div>
          <div className="relative mt-4 flex-1">
            {open.doc.contentType === "application/pdf" ? (
              <iframe
                src={open.url}
                title={open.doc.filename ?? m.quotes.document}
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
  const { m, L } = useI18n();
  const x = m.admin.worker;

  if (status === "not_submitted") {
    return (
      <SectionCard title={x.decision}>
        <p className="text-stone-600">{x.noDocsYet}</p>
      </SectionCard>
    );
  }

  const options = (
    ["verified", "needs_more_info", "rejected"] as VerificationDecision[]
  ).filter((value) => value !== status);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setFailure(null);
    if (!decision) return setError(x.chooseDecision);
    if (decision !== "verified" && !note.trim()) return setError(x.tellWhy);
    setError(null);
    setSaving(true);
    try {
      onDecided(await decideVerification(worker.id, decision, note.trim()));
      setDecision("");
      setNote("");
    } catch (err) {
      setFailure(errorMessage(err, x.saveFailed));
    } finally {
      setSaving(false);
    }
  }

  return (
    <SectionCard title={x.decision}>
      <form noValidate onSubmit={submit} className="space-y-5">
        <Choices
          label={L((m) => m.admin.worker.what, undefined, "start")}
          error={error ?? undefined}
        >
          <div className="flex flex-wrap gap-2">
            {options.map((value) => (
              <ChipToggle
                key={value}
                type="radio"
                name="decision"
                label={L((m) => m.admin.worker.options[value as keyof typeof m.admin.worker.options])}
                checked={decision === value}
                onChange={() => setDecision(value)}
              />
            ))}
          </div>
        </Choices>
        <TextArea
          label={L((m) => m.admin.worker.message, undefined, "start")}
          optional={decision === "verified" || decision === ""}
          hint={x.messageHint}
          maxLength={1000}
          value={note}
          onChange={setNote}
        />
        {failure && <FormAlert>{failure}</FormAlert>}
        <Button type="submit" disabled={saving} className="w-full">
          {saving ? (
            <Busy>{L((m) => m.common.saving)}</Busy>
          ) : (
            L((m) => m.admin.worker.save)
          )}
        </Button>
      </form>
    </SectionCard>
  );
}
