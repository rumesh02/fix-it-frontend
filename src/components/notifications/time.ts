/** "just now", "5 min ago", "3 h ago", "yesterday", or a date: for notifications and chats. */
export function timeAgo(instant: string) {
  const minutes = Math.floor(
    (Date.now() - new Date(instant).getTime()) / 60_000,
  );
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  if (hours < 48) return "yesterday";
  return new Date(instant).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

/** "14:05" in the user's time. */
export function clockTime(instant: string) {
  return new Date(instant).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** "Today", "Yesterday" or "Mon 14 Dec": a day heading in a chat. */
export function dayLabel(instant: string) {
  const date = new Date(instant);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: date.getFullYear() === today.getFullYear() ? undefined : "numeric",
  });
}
