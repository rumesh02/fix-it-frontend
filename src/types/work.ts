/** A booked job's progress: the visit, the timeline, inspection and disputes. */
import type { JobAttachment, JobStatus } from "@/types/job";

export type ActorRole = "customer" | "worker" | "admin" | "system";

/** Who did something. Admins show as "FixIT team". */
export type Actor = { name: string; role: ActorRole };

export type ActivityType =
  | "booked"
  | "visit_scheduled"
  | "visit_rescheduled"
  | "work_started"
  | "update"
  | "work_submitted"
  | "revision_requested"
  | "work_approved"
  | "marked_complete"
  | "dispute_opened"
  | "dispute_statement"
  | "dispute_decided"
  | "cancelled_by_admin";

/** Times of day are "HH:mm:ss"; dates "YYYY-MM-DD". */
export type Visit = { date: string; time: string; note: string | null };

export type TimelineEntry = {
  id: number;
  type: ActivityType;
  actor: Actor;
  note: string | null;
  visitDate: string | null;
  visitTime: string | null;
  disputeId: number | null;
  attachments: JobAttachment[];
  at: string;
};

export type DisputeOutcome = "complete" | "revise" | "cancel";

export type Dispute = {
  id: number;
  status: "open" | "resolved";
  openedBy: Actor;
  openedAt: string;
  previousStatus: JobStatus;
  outcome: DisputeOutcome | null;
  decisionNote: string | null;
  decidedAt: string | null;
};

/** What the viewer can do now. The API checks each again. */
export type WorkActions = {
  canSchedule: boolean;
  canStart: boolean;
  canPostUpdate: boolean;
  canSubmit: boolean;
  canApprove: boolean;
  canRequestRevision: boolean;
  canMarkComplete: boolean;
  canDispute: boolean;
  canAddStatement: boolean;
  canDecide: boolean;
};

export type WorkView = {
  jobId: number;
  jobTitle: string;
  jobStatus: JobStatus;
  you: "customer" | "worker" | "admin";
  worker: {
    id: number;
    name: string;
    photoUrl: string | null;
    verified: boolean;
  };
  customerName: string;
  visit: Visit | null;
  startedAt: string | null;
  submittedAt: string | null;
  completedAt: string | null;
  /** The open dispute, else the latest settled one. */
  dispute: Dispute | null;
  timeline: TimelineEntry[];
  actions: WorkActions;
};

/** A dispute in the admins' list. */
export type AdminDispute = {
  id: number;
  jobId: number;
  jobTitle: string;
  jobStatus: JobStatus;
  customerName: string;
  workerName: string;
  openedBy: Actor;
  openedAt: string;
  status: "open" | "resolved";
  outcome: DisputeOutcome | null;
  decidedAt: string | null;
};
