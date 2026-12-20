import type { I18n } from "@/i18n/core";
import type { Budget } from "@/types/job";

/*
 * Names for job values are in the dictionaries: m.labels.duration, schedule, budgetType and status.
 * Amounts use f.lkr ("LKR 15,000" / "රු. 15,000").
 */

type Texts = Pick<I18n, "m" | "f" | "t">;

/** The budget as a customer or worker reads it. */
export function formatBudget(budget: Budget, { m, f, t }: Texts) {
  const b = m.labels.budget;
  switch (budget.type) {
    case "fixed":
      return budget.amount ? f.lkr(budget.amount) : b.fixed;
    case "range":
      return budget.min && budget.max
        ? t((m) => m.labels.budget.rangeAmount, {
            min: f.lkr(budget.min),
            max: f.number(budget.max),
          })
        : b.range;
    case "negotiable":
      return budget.amount
        ? t((m) => m.labels.budget.negotiableAmount, { amount: f.lkr(budget.amount) })
        : b.negotiable;
    default:
      return b.open;
  }
}

/** "2026-12-17T10:00:00Z" → "today", "yesterday", "3 days ago" or a date. */
export function postedAgo(instant: string, { m, f, p }: Pick<I18n, "m" | "f" | "p">) {
  const days = Math.floor(
    (Date.now() - new Date(instant).getTime()) / (24 * 60 * 60 * 1000),
  );
  if (days <= 0) return m.labels.posted.today;
  if (days === 1) return m.labels.posted.yesterday;
  if (days < 30) return p((m) => m.labels.posted.daysAgo, days);
  return f.date(instant);
}
