import { apiRequest, jsonBody } from "@/lib/api";
import type { Confirmation } from "@/types/confirmation";

const AUTH = { auth: true } as const;

/** Limits the API also checks. */
export const CONFIRMATION_LIMITS = {
  addressMin: 10,
  addressMax: 500,
  notesMax: 500,
  reasonMax: 300,
} as const;

export const getConfirmation = (jobId: number | string) =>
  apiRequest<Confirmation>(`/api/jobs/${jobId}/confirmation`, {}, AUTH);

export const confirmAsCustomer = (
  jobId: number,
  address: { exactAddress: string; accessNotes?: string },
) =>
  apiRequest<Confirmation>(
    `/api/jobs/${jobId}/confirmation/customer`,
    jsonBody("POST", address),
    AUTH,
  );

export const confirmAsWorker = (jobId: number) =>
  apiRequest<Confirmation>(
    `/api/jobs/${jobId}/confirmation/worker`,
    { method: "POST" },
    AUTH,
  );

export const declineJob = (jobId: number, reason: string) =>
  apiRequest<null>(
    `/api/jobs/${jobId}/confirmation/decline`,
    jsonBody("POST", { reason: reason.trim() || undefined }),
    AUTH,
  );
