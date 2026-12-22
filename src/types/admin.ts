/** Shapes the FixIT API sends to admins. */
import type { AccountRole } from "@/types/auth";
import type { Budget, Job, JobStatus } from "@/types/job";
import type { VerificationStatus } from "@/types/profile";
import type { Rating } from "@/types/review";

export const AUDIT_ACTIONS = [
  "worker_verified",
  "worker_rejected",
  "worker_info_requested",
  "user_suspended",
  "user_reactivated",
  "job_cancelled",
  "dispute_decided",
  "review_hidden",
  "review_restored",
  "reply_hidden",
  "reply_restored",
  "category_disabled",
  "category_enabled",
  "settings_changed",
  "coordination_assigned",
  "coordination_closed",
] as const;

export type AuditAction = (typeof AUDIT_ACTIONS)[number];

export type AuditItem = {
  id: number;
  action: AuditAction;
  adminId: number;
  adminName: string;
  targetType: "user" | "job" | "category" | "settings";
  /** The user's or job's id; null for categories and settings. */
  targetId: number | null;
  /** The user's name, the job's title or the category's slug. */
  targetLabel: string;
  detail: string | null;
  at: string;
};

export type AdminUserItem = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: AccountRole;
  active: boolean;
  suspendedAt: string | null;
  /** Workers only. */
  verificationStatus: VerificationStatus | null;
  createdAt: string;
};

export type AdminUserDetail = AdminUserItem & {
  /** It is the admin's own account. */
  you: boolean;
  suspendReason: string | null;
  photoUrl: string | null;
  district: string | null;
  providerType: "person" | "company" | null;
  rating: Rating | null;
  /** `posted` is jobs for a customer, quotations for a worker. */
  activity: {
    posted: number;
    booked: number;
    completed: number;
    cancelled: number;
    disputes: number;
  };
  bookedJobs: {
    id: number;
    title: string;
    status: JobStatus;
    with: string;
    bookedAt: string;
  }[];
  history: AuditItem[];
  canSuspend: boolean;
};

export type AdminJobItem = {
  id: number;
  title: string;
  category: string;
  district: string;
  city: string;
  status: JobStatus;
  customerName: string;
  /** Null before booking, like the price. */
  workerName: string | null;
  budget: Budget;
  price: number | null;
  postedAt: string;
};

export type AdminJobPerson = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  active: boolean;
};

export type AdminJobDetail = {
  job: Job;
  customer: AdminJobPerson;
  worker: AdminJobPerson | null;
  price: number | null;
  openDisputeId: number | null;
  canCancel: boolean;
  history: AuditItem[];
};

export type AdminReviewItem = {
  id: number;
  jobId: number;
  jobTitle: string;
  workerId: number;
  workerName: string;
  customerId: number;
  customerName: string;
  overall: number;
  comment: string | null;
  postedAt: string;
  editedAt: string | null;
  reply: string | null;
  repliedAt: string | null;
  hiddenAt: string | null;
  hiddenReason: string | null;
  replyHiddenAt: string | null;
  replyHiddenReason: string | null;
};

export type ReviewPart = "review" | "reply";

export type AdminCategory = {
  code: string;
  active: boolean;
  openJobs: number;
  workers: number;
  changedAt: string | null;
};

export type AdminSettings = {
  coordinationMinBudget: number;
  updatedAt: string;
  /** An admin's email, or "system" if nobody has changed them. */
  updatedBy: string;
};

/** A day, or the first day of a month. */
export type ChartPoint = { date: string; posted: number; completed: number };

export type Dashboard = {
  waiting: {
    verifications: number;
    disputes: number;
    coordination: number;
    suspendedWithJobs: number;
  };
  now: {
    customers: number;
    workers: number;
    verifiedWorkers: number;
    suspended: number;
    openJobs: number;
    bookedJobs: number;
    completedJobs: number;
  };
  jobsByStatus: { code: JobStatus; count: number }[];
  days: ChartPoint[];
  latest: AuditItem[];
};

export type ReportRow = {
  code: string;
  posted: number;
  booked: number;
  completed: number;
  cancelled: number;
  completedValue: number;
};

export type Report = {
  from: string;
  to: string;
  summary: {
    newCustomers: number;
    newWorkers: number;
    workersVerified: number;
    jobsPosted: number;
    quotationsSent: number;
    jobsBooked: number;
    jobsCompleted: number;
    jobsCancelled: number;
    completedValue: number;
    disputesOpened: number;
    disputesSettled: number;
    reviews: number;
    averageRating: number;
  };
  step: "day" | "month";
  series: ChartPoint[];
  categories: ReportRow[];
  districts: ReportRow[];
};
