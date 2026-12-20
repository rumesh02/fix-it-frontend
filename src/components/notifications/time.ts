import { fmt, type Formatters } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";

type Words = { m: Messages; f: Formatters };

/** "just now", "5 min ago", "3 h ago", "yesterday", or a date: for notifications and chats. */
export function timeAgo(instant: string, { m, f }: Words) {
  const minutes = Math.floor(
    (Date.now() - new Date(instant).getTime()) / 60_000,
  );
  if (minutes < 1) return m.time.justNow;
  if (minutes < 60) return fmt(m.time.minutesAgo, { count: minutes });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return fmt(m.time.hoursAgo, { count: hours });
  if (hours < 48) return m.time.yesterday;
  return f.shortDate(instant);
}

/** "14:05" in the user's time. */
export function clockTime(instant: string, { f }: Pick<Words, "f">) {
  return f.clock(instant);
}

/** "Today", "Yesterday" or "Mon 14 Dec": a day heading in a chat. */
export function dayLabel(instant: string, { m, f }: Words) {
  const date = new Date(instant);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return m.time.today;
  if (date.toDateString() === yesterday.toDateString())
    return m.time.yesterdayHeading;
  return date.getFullYear() === today.getFullYear()
    ? f.weekdayDate(date)
    : f.date(date);
}
