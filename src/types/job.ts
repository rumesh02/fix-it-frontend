/** Shapes the FixIT API sends and accepts for jobs. */
import type { QuotationStatus } from "@/types/quotation";

export type JobStatus =
  | "open"
  | "applications_received"
  | "awaiting_confirmation"
  | "assigned"
  | "scheduled"
  | "in_progress"
  | "awaiting_inspection"
  | "revision_requested"
  | "completed"
  | "disputed"
  | "cancelled";

export type ScheduleType = "fixed" | "flexible";

export type JobDuration =
  | "few_hours"
  | "one_day"
  | "few_days"
  | "one_week"
  | "few_weeks"
  | "over_month"
  | "not_sure";

export type BudgetType = "not_specified" | "fixed" | "range" | "negotiable";

export type AttachmentKind = "photo" | "document" | "voice";

/** Whole rupees. "fixed" and "negotiable" use amount; "range" uses min and max. */
export type Budget = {
  type: BudgetType;
  amount: number | null;
  min: number | null;
  max: number | null;
};

/** `url` is a private link that works for an hour; load the job again for fresh links. */
export type JobAttachment = {
  id: number;
  kind: AttachmentKind;
  filename: string | null;
  contentType: string | null;
  sizeBytes: number;
  url: string;
};

/** A job in a list. Dates are "YYYY-MM-DD"; times of day ISO instants. */
export type JobSummary = {
  id: number;
  title: string;
  category: string;
  subcategory: string | null;
  province: string;
  district: string;
  city: string;
  preferredStartDate: string;
  scheduleType: ScheduleType;
  expectedDuration: JobDuration;
  budget: Budget;
  status: JobStatus;
  photoCount: number;
  documentCount: number;
  hasVoiceNote: boolean;
  coverPhotoUrl: string | null;
  postedAt: string;
  /** For the job's customer: quotations still in the running. */
  quotationCount?: number | null;
  /** For a worker: the status of their own quotation for it, if they sent one. */
  myQuotation?: QuotationStatus | null;
};

export type Job = {
  id: number;
  title: string;
  category: string;
  subcategory: string | null;
  description: string;
  province: string;
  district: string;
  city: string;
  areaDescription: string | null;
  preferredStartDate: string;
  /** "HH:mm" or "HH:mm:ss". */
  preferredStartTime: string | null;
  scheduleType: ScheduleType;
  expectedDuration: JobDuration;
  workersNeeded: number;
  requiredSkills: string | null;
  toolsEquipment: string | null;
  extraInstructions: string | null;
  budget: Budget;
  status: JobStatus;
  attachments: JobAttachment[];
  postedBy: { firstName: string; memberSince: string };
  postedAt: string;
  updatedAt: string;
  /** The job belongs to the logged-in customer. */
  mine: boolean;
  /** The logged-in customer can still change it. */
  editable: boolean;
  /** Only for the job's customer and admins. */
  cancelledAt: string | null;
  cancelReason: string | null;
  cancelledBy: "customer" | "admin" | null;
  /** Quotations still in the running; only for the job's customer and admins. */
  quotationCount?: number | null;
};

/** What a customer fills in. Optional text fields may be left out. */
export type JobDetails = {
  title: string;
  category: string;
  subcategory?: string;
  description: string;
  province: string;
  district: string;
  city: string;
  areaDescription?: string;
  preferredStartDate: string;
  preferredStartTime?: string;
  scheduleType: ScheduleType;
  expectedDuration: JobDuration;
  workersNeeded?: number;
  requiredSkills?: string;
  toolsEquipment?: string;
  extraInstructions?: string;
  budgetType: BudgetType;
  budgetAmount?: number;
  budgetMin?: number;
  budgetMax?: number;
  /** Only when posting a large job: ask for a FixIT coordinator, and what for. */
  requestCoordination?: boolean;
  coordinationNote?: string;
};

export type JobFiles = {
  photos: File[];
  documents: File[];
  voiceNote: File | null;
};

export type JobSearch = {
  q?: string;
  category?: string;
  district?: string;
  minBudget?: number;
  forMe?: boolean;
  sort?: "newest" | "start_date" | "budget";
  page?: number;
  size?: number;
};
