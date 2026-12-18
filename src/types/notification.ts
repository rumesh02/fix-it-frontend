/** In-app notifications and the header counts. */
export type AppNotification = {
  id: number;
  type:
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
    | "review_reply";
  title: string;
  body: string | null;
  /** A page of this website to open. */
  link: string | null;
  jobId: number | null;
  read: boolean;
  notifiedAt: string;
};

/** What is waiting: unread notifications and unread chat messages. */
export type Counts = { notifications: number; messages: number };
