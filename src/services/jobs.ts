import { apiRequest, jsonBody } from "@/lib/api";
import type { Page } from "@/types/profile";
import type {
  Job,
  JobDetails,
  JobFiles,
  JobSearch,
  JobSummary,
} from "@/types/job";

const AUTH = { auth: true } as const;

/** Limits the API also checks. */
export const JOB_LIMITS = {
  photos: 8,
  documents: 3,
  photoMb: 10,
  documentMb: 10,
  voiceMb: 5,
  voiceSeconds: 120,
} as const;

function appendFiles(form: FormData, files: Partial<JobFiles>) {
  files.photos?.forEach((file) => form.append("photos", file));
  files.documents?.forEach((file) => form.append("documents", file));
  if (files.voiceNote) form.append("voiceNote", files.voiceNote);
}

export function postJob(details: JobDetails, files: JobFiles) {
  const form = new FormData();
  Object.entries(details).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      form.append(key, String(value));
    }
  });
  appendFiles(form, files);
  return apiRequest<Job>("/api/jobs", { method: "POST", body: form }, AUTH);
}

export const getJob = (id: number | string) =>
  apiRequest<Job>(`/api/jobs/${id}`, {}, AUTH);

export const updateJob = (id: number, details: JobDetails) =>
  apiRequest<Job>(`/api/jobs/${id}`, jsonBody("PUT", details), AUTH);

export const cancelJob = (id: number, reason?: string) =>
  apiRequest<Job>(
    `/api/jobs/${id}/cancel`,
    jsonBody("POST", { reason: reason?.trim() || null }),
    AUTH,
  );

export function addJobFiles(id: number, files: Partial<JobFiles>) {
  const form = new FormData();
  appendFiles(form, files);
  return apiRequest<Job>(
    `/api/jobs/${id}/attachments`,
    { method: "POST", body: form },
    AUTH,
  );
}

export const removeJobFile = (id: number, attachmentId: number) =>
  apiRequest<Job>(
    `/api/jobs/${id}/attachments/${attachmentId}`,
    { method: "DELETE" },
    AUTH,
  );

export const listMyJobs = (show: "active" | "past", page = 0, size = 10) =>
  apiRequest<Page<JobSummary>>(
    `/api/customers/me/jobs?show=${show}&page=${page}&size=${size}`,
    {},
    AUTH,
  );

export function searchJobs(search: JobSearch) {
  const params = new URLSearchParams();
  Object.entries(search).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== null &&
      value !== "" &&
      value !== false
    ) {
      params.set(key, String(value));
    }
  });
  return apiRequest<Page<JobSummary>>(`/api/jobs?${params}`, {}, AUTH);
}
