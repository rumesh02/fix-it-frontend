import { apiRequest, jsonBody } from "@/lib/api";
import type { Page } from "@/types/profile";
import type { AdminDispute, DisputeOutcome, WorkView } from "@/types/work";

const AUTH = { auth: true } as const;

/** Limits the API also checks. */
export const WORK_LIMITS = {
  files: 5,
  fileMb: 10,
  noteMax: 2000,
  visitNoteMax: 300,
  submitMin: 10,
  revisionMin: 10,
  disputeMin: 20,
  decisionMin: 10,
} as const;

/** The notes-and-files steps; each sends multipart `note` and `files`. */
export type NoteStep =
  "updates" | "submit" | "revision" | "disputes" | "disputes/statements";

export const getWorkView = (jobId: number | string) =>
  apiRequest<WorkView>(`/api/jobs/${jobId}/progress`, {}, AUTH);

export const scheduleVisit = (
  jobId: number,
  visit: { visitDate: string; visitTime: string; note?: string },
) =>
  apiRequest<WorkView>(
    `/api/jobs/${jobId}/schedule`,
    jsonBody("POST", visit),
    AUTH,
  );

/** A step with no body: start the work, or approve it. */
export const workStep = (jobId: number, step: "start" | "approve") =>
  apiRequest<WorkView>(`/api/jobs/${jobId}/${step}`, { method: "POST" }, AUTH);

export function postNote(
  jobId: number,
  step: NoteStep,
  note: string,
  files: File[],
) {
  const form = new FormData();
  if (note.trim()) form.append("note", note.trim());
  files.forEach((file) => form.append("files", file));
  return apiRequest<WorkView>(
    `/api/jobs/${jobId}/${step}`,
    { method: "POST", body: form },
    AUTH,
  );
}

export const listDisputes = (status: "open" | "resolved", page = 0) =>
  apiRequest<Page<AdminDispute>>(
    `/api/admin/disputes?status=${status}&page=${page}&size=20`,
    {},
    AUTH,
  );

export const decideDispute = (
  disputeId: number,
  outcome: DisputeOutcome,
  note: string,
) =>
  apiRequest<WorkView>(
    `/api/admin/disputes/${disputeId}/decision`,
    jsonBody("POST", { outcome, note }),
    AUTH,
  );
