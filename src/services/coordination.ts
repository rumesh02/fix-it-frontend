import { apiRequest, jsonBody } from "@/lib/api";
import type {
  CoordinationAdmin,
  CoordinationItem,
  CoordinationView,
} from "@/types/coordination";
import type { Page } from "@/types/profile";

const AUTH = { auth: true } as const;

/** Limits the API also checks. */
export const COORDINATION_LIMITS = {
  askMax: 1000,
  noteMin: 2,
  noteMax: 2000,
  closeMin: 10,
  closeMax: 1000,
} as const;

export const getCoordination = (jobId: number | string) =>
  apiRequest<CoordinationView>(`/api/jobs/${jobId}/coordination`, {}, AUTH);

export const askForCoordination = (jobId: number, note: string) =>
  apiRequest<CoordinationView>(
    `/api/jobs/${jobId}/coordination`,
    jsonBody("POST", { note: note.trim() || null }),
    AUTH,
  );

export const withdrawCoordination = (jobId: number) =>
  apiRequest<CoordinationView>(
    `/api/jobs/${jobId}/coordination/withdraw`,
    { method: "POST" },
    AUTH,
  );

// --- Admins

export type CoordinationFilter = "new" | "active" | "mine" | "closed";

export const listCoordination = (show: CoordinationFilter, page = 0) =>
  apiRequest<Page<CoordinationItem>>(
    `/api/admin/coordination?show=${show}&page=${page}&size=20`,
    {},
    AUTH,
  );

/** The admins a job can be given to. */
export const listCoordinators = () =>
  apiRequest<CoordinationAdmin[]>("/api/admin/coordination/admins", {}, AUTH);

export const assignCoordinator = (requestId: number, adminId: number) =>
  apiRequest<CoordinationView>(
    `/api/admin/coordination/${requestId}/assign`,
    jsonBody("POST", { adminId }),
    AUTH,
  );

export const postCoordinationNote = (requestId: number, body: string) =>
  apiRequest<CoordinationView>(
    `/api/admin/coordination/${requestId}/notes`,
    jsonBody("POST", { body }),
    AUTH,
  );

export const closeCoordination = (requestId: number, note: string) =>
  apiRequest<CoordinationView>(
    `/api/admin/coordination/${requestId}/close`,
    jsonBody("POST", { note }),
    AUTH,
  );
