import { apiRequest, jsonBody } from "@/lib/api";
import type { Page } from "@/types/profile";
import type {
  MyQuotation,
  Quotation,
  QuotationDetails,
  QuotationSummary,
} from "@/types/quotation";

const AUTH = { auth: true } as const;

/** Limits the API also checks. */
export const QUOTATION_LIMITS = {
  files: 3,
  fileMb: 10,
  minPrice: 100,
  maxPrice: 100_000_000,
  proposalMin: 30,
  proposalMax: 3000,
  textMax: 1000,
  durationMax: 365,
} as const;

function filesForm(files: File[]) {
  const form = new FormData();
  files.forEach((file) => form.append("files", file));
  return form;
}

// Workers

export const getMyQuotation = (jobId: number | string) =>
  apiRequest<MyQuotation>(`/api/jobs/${jobId}/quotations/mine`, {}, AUTH);

export function sendQuotation(
  jobId: number,
  details: QuotationDetails,
  files: File[],
) {
  const form = filesForm(files);
  Object.entries(details).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      form.append(key, String(value));
    }
  });
  return apiRequest<Quotation>(
    `/api/jobs/${jobId}/quotations`,
    { method: "POST", body: form },
    AUTH,
  );
}

export const updateQuotation = (id: number, details: QuotationDetails) =>
  apiRequest<Quotation>(
    `/api/quotations/${id}`,
    jsonBody("PUT", details),
    AUTH,
  );

export const addQuotationFiles = (id: number, files: File[]) =>
  apiRequest<Quotation>(
    `/api/quotations/${id}/attachments`,
    { method: "POST", body: filesForm(files) },
    AUTH,
  );

export const removeQuotationFile = (id: number, attachmentId: number) =>
  apiRequest<Quotation>(
    `/api/quotations/${id}/attachments/${attachmentId}`,
    { method: "DELETE" },
    AUTH,
  );

export const withdrawQuotation = (id: number) =>
  apiRequest<Quotation>(
    `/api/quotations/${id}/withdraw`,
    { method: "POST" },
    AUTH,
  );

export const listMyQuotations = (
  show: "active" | "past",
  page = 0,
  size = 10,
) =>
  apiRequest<Page<QuotationSummary>>(
    `/api/workers/me/quotations?show=${show}&page=${page}&size=${size}`,
    {},
    AUTH,
  );

// Customers

export const listJobQuotations = (jobId: number | string) =>
  apiRequest<Quotation[]>(`/api/jobs/${jobId}/quotations`, {}, AUTH);

export const setShortlisted = (id: number, shortlisted: boolean) =>
  apiRequest<Quotation>(
    `/api/quotations/${id}/shortlist`,
    { method: shortlisted ? "PUT" : "DELETE" },
    AUTH,
  );

export const declineQuotation = (id: number) =>
  apiRequest<Quotation>(
    `/api/quotations/${id}/decline`,
    { method: "POST" },
    AUTH,
  );

export const selectQuotation = (id: number) =>
  apiRequest<Quotation>(
    `/api/quotations/${id}/select`,
    { method: "POST" },
    AUTH,
  );

export const unselectQuotation = (id: number) =>
  apiRequest<Quotation>(
    `/api/quotations/${id}/unselect`,
    { method: "POST" },
    AUTH,
  );
