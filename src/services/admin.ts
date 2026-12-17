import { apiBlob, apiRequest, jsonBody } from "@/lib/api";
import type {
  AdminWorkerDetail,
  AdminWorkerSummary,
  Page,
  VerificationDecision,
  VerificationStatus,
} from "@/types/profile";

const AUTH = { auth: true } as const;

export const listWorkersForReview = (status: VerificationStatus, page = 0) =>
  apiRequest<Page<AdminWorkerSummary>>(
    `/api/admin/workers?status=${status}&page=${page}&size=20`,
    {},
    AUTH,
  );

export const getWorkerForReview = (id: number | string) =>
  apiRequest<AdminWorkerDetail>(
    `/api/admin/workers/${encodeURIComponent(String(id))}`,
    {},
    AUTH,
  );

/** A worker's private document, kept in memory (never cached or saved by the browser). */
export const downloadWorkerDocument = (workerId: number, documentId: number) =>
  apiBlob(`/api/admin/workers/${workerId}/documents/${documentId}`);

export const decideVerification = (
  workerId: number,
  status: VerificationDecision,
  note?: string,
) =>
  apiRequest<AdminWorkerDetail>(
    `/api/admin/workers/${workerId}/verification`,
    jsonBody("POST", { status, note: note || undefined }),
    AUTH,
  );
