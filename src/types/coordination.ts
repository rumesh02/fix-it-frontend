/** A FixIT admin following a large job with the customer and the booked worker. */
import type { JobStatus } from "@/types/job";

export type CoordinationStatus =
  | "requested"
  | "active"
  | "declined"
  | "withdrawn"
  | "ended";

export type CoordinationView = {
  jobId: number;
  jobTitle: string;
  /** The job is large enough to ask for a coordinator. */
  large: boolean;
  minBudget: number;
  /** The latest request; null if there is none (or none the worker may see). */
  request: {
    id: number;
    status: CoordinationStatus;
    /** Only for the customer and admins, like closeNote. */
    note: string | null;
    /** The admin's name; only for admins. */
    coordinator: string | null;
    mine: boolean;
    requestedAt: string;
    startedAt: string | null;
    closedAt: string | null;
    closeNote: string | null;
  } | null;
  notes: { id: number; body: string; at: string }[];
  actions: {
    canRequest: boolean;
    canWithdraw: boolean;
    canAssign: boolean;
    canPostNote: boolean;
    canClose: boolean;
  };
};

export type CoordinationItem = {
  id: number;
  jobId: number;
  jobTitle: string;
  jobStatus: JobStatus;
  category: string;
  budgetMax: number | null;
  workersNeeded: number;
  customerName: string;
  status: CoordinationStatus;
  note: string | null;
  coordinatorId: number | null;
  coordinatorName: string | null;
  requestedAt: string;
  closedAt: string | null;
};

export type CoordinationAdmin = { id: number; name: string; me: boolean };
