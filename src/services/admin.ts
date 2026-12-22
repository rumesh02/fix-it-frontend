import { apiBlob, apiRequest, jsonBody } from "@/lib/api";
import type {
  AdminCategory,
  AdminJobDetail,
  AdminJobItem,
  AdminReviewItem,
  AdminSettings,
  AdminUserDetail,
  AdminUserItem,
  AuditAction,
  AuditItem,
  Dashboard,
  Report,
  ReviewPart,
} from "@/types/admin";
import type { AccountRole } from "@/types/auth";
import type {
  AdminWorkerDetail,
  AdminWorkerSummary,
  Page,
  VerificationDecision,
  VerificationStatus,
} from "@/types/profile";

const AUTH = { auth: true } as const;

/** Limits the API also checks. */
export const ADMIN_LIMITS = {
  reasonMin: 10,
  reasonMax: 500,
  cancelReasonMax: 300,
  /** The longest period a report can cover, in days. */
  reportDays: 366,
} as const;

/** "?a=1&b=2" from the values that are set. */
function query(values: Record<string, string | number | undefined | null>) {
  const params = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });
  const text = params.toString();
  return text && `?${text}`;
}

const get = <T>(path: string) => apiRequest<T>(`/api/admin/${path}`, {}, AUTH);

const send = <T>(path: string, body?: unknown, method = "POST") =>
  apiRequest<T>(
    `/api/admin/${path}`,
    body === undefined ? { method } : jsonBody(method, body),
    AUTH,
  );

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

// --- Dashboard, reports and the audit log

export const getDashboard = () => get<Dashboard>("dashboard");

/** Days are "YYYY-MM-DD", both included. */
export type Period = { from: string; to: string };

export const getReport = (period: Period) =>
  get<Report>(`reports${query(period)}`);

/** The jobs posted in the period, as a CSV file. */
export const downloadJobsCsv = (period: Period) =>
  apiBlob(`/api/admin/reports/jobs.csv${query(period)}`);

export const listAudit = (
  search: {
    action?: AuditAction | "";
    adminId?: string;
    from?: string;
    to?: string;
  },
  page = 0,
) => get<Page<AuditItem>>(`audit${query({ ...search, page, size: 20 })}`);

// --- Accounts

export const listUsers = (
  search: {
    role?: AccountRole | "";
    status?: "active" | "suspended" | "";
    q?: string;
  },
  page = 0,
  size = 20,
) => get<Page<AdminUserItem>>(`users${query({ ...search, page, size })}`);

export const getUser = (id: number | string) =>
  get<AdminUserDetail>(`users/${encodeURIComponent(String(id))}`);

export const suspendUser = (id: number, reason: string) =>
  send<AdminUserDetail>(`users/${id}/suspend`, { reason });

export const reactivateUser = (id: number) =>
  send<AdminUserDetail>(`users/${id}/reactivate`);

// --- Jobs

export const listJobs = (
  search: { status?: string; category?: string; q?: string },
  page = 0,
) => get<Page<AdminJobItem>>(`jobs${query({ ...search, page, size: 20 })}`);

export const getAdminJob = (id: number | string) =>
  get<AdminJobDetail>(`jobs/${encodeURIComponent(String(id))}`);

export const cancelJobAsAdmin = (id: number, reason: string) =>
  send<AdminJobDetail>(`jobs/${id}/cancel`, { reason });

// --- Reviews

export const listReviews = (
  show: "all" | "low" | "hidden",
  q = "",
  page = 0,
) => get<Page<AdminReviewItem>>(`reviews${query({ show, q, page, size: 20 })}`);

export const hideReview = (id: number, part: ReviewPart, reason: string) =>
  send<AdminReviewItem>(`reviews/${id}/hide`, { part, reason });

export const restoreReview = (id: number, part: ReviewPart) =>
  send<AdminReviewItem>(`reviews/${id}/restore`, { part });

// --- Categories and settings

export const listCategories = () => get<AdminCategory[]>("categories");

/** Returns all the categories. */
export const setCategory = (code: string, active: boolean) =>
  send<AdminCategory[]>(
    `categories/${encodeURIComponent(code)}`,
    { active },
    "PUT",
  );

export const getSettings = () => get<AdminSettings>("settings");

export const saveSettings = (coordinationMinBudget: number) =>
  send<AdminSettings>("settings", { coordinationMinBudget }, "PUT");
