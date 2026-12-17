import type {
  Budget,
  BudgetType,
  JobDuration,
  JobStatus,
  ScheduleType,
} from "@/types/job";

export const DURATION_LABELS: Record<JobDuration, string> = {
  few_hours: "A few hours",
  one_day: "About a day",
  few_days: "2–3 days",
  one_week: "About a week",
  few_weeks: "2–4 weeks",
  over_month: "Over a month",
  not_sure: "Not sure",
};

export const SCHEDULE_LABELS: Record<ScheduleType, string> = {
  fixed: "Must start that day",
  flexible: "Flexible",
};

export const BUDGET_TYPE_LABELS: Record<BudgetType, string> = {
  fixed: "Fixed amount",
  range: "A range",
  negotiable: "Negotiable",
  not_specified: "Not sure yet",
};

export const STATUS_LABELS: Record<JobStatus, string> = {
  open: "Open",
  applications_received: "Quotations received",
  awaiting_confirmation: "Awaiting confirmation",
  assigned: "Assigned",
  scheduled: "Scheduled",
  in_progress: "In progress",
  awaiting_inspection: "Awaiting inspection",
  revision_requested: "Revision requested",
  completed: "Completed",
  disputed: "Disputed",
  cancelled: "Cancelled",
};

const lkr = new Intl.NumberFormat("en-LK", { maximumFractionDigits: 0 });

/** 15000 → "LKR 15,000". */
export const formatLkr = (amount: number) => `LKR ${lkr.format(amount)}`;

/** The budget as a customer or worker reads it. */
export function formatBudget(budget: Budget) {
  switch (budget.type) {
    case "fixed":
      return budget.amount ? formatLkr(budget.amount) : "Fixed";
    case "range":
      return budget.min && budget.max
        ? `${formatLkr(budget.min)} – ${lkr.format(budget.max)}`
        : "A range";
    case "negotiable":
      return budget.amount
        ? `${formatLkr(budget.amount)}, negotiable`
        : "Negotiable";
    default:
      return "Open to quotes";
  }
}

/** "2026-12-17T10:00:00Z" → "today", "yesterday", "3 days ago" or a date. */
export function postedAgo(instant: string) {
  const days = Math.floor(
    (Date.now() - new Date(instant).getTime()) / (24 * 60 * 60 * 1000),
  );
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  return new Date(instant).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
