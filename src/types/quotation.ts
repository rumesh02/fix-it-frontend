/** Shapes the FixIT API sends and accepts for quotations. */
import type { JobAttachment, JobStatus } from "@/types/job";
import type { Rating } from "@/types/review";

export type QuotationStatus =
  | "pending"
  | "selected"
  /** Both sides confirmed: the job is this worker's. */
  | "accepted"
  | "declined"
  /** The selected worker turned the job down. */
  | "worker_declined"
  | "withdrawn"
  | "closed";

export type DurationUnit = "hours" | "days" | "weeks";

/** The worker behind a quotation, as the customer sees it. `id` is their public profile id. */
export type QuotationWorker = {
  id: number;
  name: string;
  providerType: "person" | "company";
  photoUrl: string | null;
  verified: boolean;
  experience: string | null;
  workFields: string[];
  baseDistrict: string | null;
  baseCity: string | null;
  travelAvailable: boolean;
  portfolioCount: number;
  memberSince: string;
  rating: Rating;
};

export type QuotationJob = {
  id: number;
  title: string;
  category: string;
  district: string;
  city: string;
  status: JobStatus;
};

export type Quotation = {
  id: number;
  job: QuotationJob;
  worker: QuotationWorker;
  /** Whole rupees. */
  price: number;
  durationValue: number;
  durationUnit: DurationUnit;
  /** "YYYY-MM-DD". */
  proposedStartDate: string;
  proposal: string;
  includedServices: string | null;
  excludedServices: string | null;
  additionalRequirements: string | null;
  /** Photos and PDFs; links work for an hour. */
  attachments: JobAttachment[];
  status: QuotationStatus;
  /** Only for the job's customer (and admins). */
  shortlisted?: boolean | null;
  /** The logged-in worker may still change or withdraw it. */
  editable: boolean;
  submittedAt: string;
  revisedAt: string | null;
  statusChangedAt: string | null;
};

/** A quotation in the worker's own list. */
export type QuotationSummary = {
  id: number;
  job: QuotationJob;
  price: number;
  durationValue: number;
  durationUnit: DurationUnit;
  proposedStartDate: string;
  status: QuotationStatus;
  editable: boolean;
  attachmentCount: number;
  submittedAt: string;
  revisedAt: string | null;
};

/** A worker's standing on a job: their quotation, or whether (and why not) they may send one. */
export type MyQuotation = {
  quotation: Quotation | null;
  canQuote: boolean;
  reason: string | null;
};

/** What a worker fills in. Optional texts may be left out. */
export type QuotationDetails = {
  price: number;
  durationValue: number;
  durationUnit: DurationUnit;
  proposedStartDate: string;
  proposal: string;
  includedServices?: string;
  excludedServices?: string;
  additionalRequirements?: string;
};
