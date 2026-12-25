/** In-app notifications and the header counts. */
export type AppNotification = {
  id: number;
  type:
    | "new_job"
    | "quotation_received"
    | "quotation_withdrawn"
    | "quotation_declined"
    | "quotation_closed"
    | "worker_selected"
    | "selection_undone"
    | "job_confirmed"
    | "worker_declined"
    | "job_assigned"
    | "new_message"
    | "job_completed"
    | "review_received"
    | "review_reply"
    | "visit_scheduled"
    | "work_started"
    | "work_update"
    | "work_submitted"
    | "work_approved"
    | "revision_requested"
    | "dispute_opened"
    | "dispute_statement"
    | "dispute_decided"
    | "party_suspended"
    | "party_reactivated"
    | "account_reactivated"
    | "job_cancelled"
    | "review_hidden"
    | "review_restored"
    | "coordination_requested"
    | "coordination_assigned"
    | "coordination_started"
    | "coordination_note"
    | "coordination_closed"
    | "coordination_update";
  /** What it says, to write in the page's language; null for old notifications. */
  message: NotificationMessage | null;
  /** The same in English. */
  title: string;
  body: string | null;
  /** A page of this website to open. */
  link: string | null;
  jobId: number | null;
  read: boolean;
  notifiedAt: string;
};

/** Phrases (keys of `notifications.phrases`) and the values in them. */
export type NotificationMessage = {
  title: string;
  body: string[];
  values: {
    job?: string;
    worker?: string;
    customer?: string;
    name?: string;
    note?: string;
    /** Whole rupees. */
    price?: number;
    /** Sri Lankan date and time, "2026-12-28T09:30". */
    visit?: string;
    stars?: number;
    files?: number;
  };
};

/** What is waiting: unread notifications and unread chat messages. */
export type Counts = { notifications: number; messages: number };
