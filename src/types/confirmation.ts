/** Shapes the FixIT API sends and accepts for confirming a selected worker. */
import type { JobStatus } from "@/types/job";
import type { DurationUnit } from "@/types/quotation";

/** The terms both sides confirm: the selected quotation, as the worker sent it. */
export type ConfirmationTerms = {
  quotationId: number;
  price: number;
  durationValue: number;
  durationUnit: DurationUnit;
  proposedStartDate: string;
  proposal: string;
  includedServices: string | null;
  excludedServices: string | null;
  additionalRequirements: string | null;
};

export type JobAddress = { exactAddress: string; accessNotes: string | null };

export type Contact = {
  name: string;
  phone: string | null;
  email: string | null;
  otherContactName: string | null;
  otherContactPhone: string | null;
};

export type Confirmation = {
  jobId: number;
  jobTitle: string;
  jobStatus: JobStatus;
  status: "awaiting" | "assigned" | "cancelled";
  you: "customer" | "worker" | "admin";
  terms: ConfirmationTerms;
  /** `id` is their public profile id. */
  worker: {
    id: number;
    name: string;
    photoUrl: string | null;
    verified: boolean;
  };
  /** First name only for the worker until both have confirmed. */
  customerName: string;
  customerConfirmedAt: string | null;
  workerConfirmedAt: string | null;
  assignedAt: string | null;
  /** For the customer, what they gave; for the worker, only once both have confirmed. */
  address: JobAddress | null;
  /** Both sides' contacts, once both have confirmed. */
  contacts: {
    customer: Contact;
    worker: Contact;
    address: JobAddress | null;
  } | null;
  canConfirm: boolean;
  canDecline: boolean;
  canUndo: boolean;
};
