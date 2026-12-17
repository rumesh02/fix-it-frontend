import { apiRequest, jsonBody } from "@/lib/api";
import type {
  CustomerProfile,
  CustomerProfileInput,
  DocumentType,
  PublicWorker,
  WorkerProfile,
  WorkerProfileInput,
} from "@/types/profile";

const AUTH = { auth: true } as const;

function photoForm(photo: File) {
  const form = new FormData();
  form.append("photo", photo);
  return form;
}

/* Customers --------------------------------------------------------- */

export const getCustomerProfile = () =>
  apiRequest<CustomerProfile>("/api/customers/me/profile", {}, AUTH);

export const updateCustomerProfile = (input: CustomerProfileInput) =>
  apiRequest<CustomerProfile>(
    "/api/customers/me/profile",
    jsonBody("PUT", input),
    AUTH,
  );

export const setCustomerPhoto = (photo: File) =>
  apiRequest<CustomerProfile>(
    "/api/customers/me/photo",
    { method: "PUT", body: photoForm(photo) },
    AUTH,
  );

export const removeCustomerPhoto = () =>
  apiRequest<CustomerProfile>(
    "/api/customers/me/photo",
    { method: "DELETE" },
    AUTH,
  );

/* Workers ----------------------------------------------------------- */

export const getWorkerProfile = () =>
  apiRequest<WorkerProfile>("/api/workers/me/profile", {}, AUTH);

export const updateWorkerProfile = (input: WorkerProfileInput) =>
  apiRequest<WorkerProfile>(
    "/api/workers/me/profile",
    jsonBody("PUT", input),
    AUTH,
  );

export const setWorkerPhoto = (photo: File) =>
  apiRequest<WorkerProfile>(
    "/api/workers/me/photo",
    { method: "PUT", body: photoForm(photo) },
    AUTH,
  );

export function uploadWorkerDocuments(type: DocumentType, files: File[]) {
  const form = new FormData();
  form.append("type", type);
  files.forEach((file) => form.append("files", file));
  return apiRequest<WorkerProfile>(
    "/api/workers/me/documents",
    { method: "POST", body: form },
    AUTH,
  );
}

/** A verified worker's public profile. Throws ApiError 404 for anyone else. */
export const getPublicWorker = (id: number | string) =>
  apiRequest<PublicWorker>(`/api/workers/${encodeURIComponent(String(id))}`);
