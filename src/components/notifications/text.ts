import { formatVisit } from "@/components/work/timeline";
import type { I18n } from "@/i18n/core";
import { fmt } from "@/i18n/format";
import type { AppNotification } from "@/types/notification";

/**
 * What a notification says, in the page's language. The server sends which phrases it is made of and their
 * values; names, job titles and notes stay as people wrote them. A notification from before the server did
 * that, or with a phrase this version doesn't know, keeps the server's English text.
 */
export function notificationText(
  { message, title, body }: Pick<AppNotification, "message" | "title" | "body">,
  { m, f, p, t }: Pick<I18n, "m" | "f" | "p" | "t">,
): { title: string; body: string | null } {
  const phrases: Record<string, string | undefined> = m.notifications.phrases;
  if (!message || [message.title, ...message.body].some((key) => !phrases[key]))
    return { title, body };

  const { price, visit, stars, files, ...written } = message.values;
  const values: Record<string, string> = { ...written };
  if (price !== undefined) values.price = f.lkr(price);
  if (visit !== undefined) {
    const [date, time] = visit.split("T");
    values.visit = formatVisit(date, time, { m, f });
  }
  if (stars !== undefined) values.stars = p((m) => m.reviews.starsRow, stars);
  if (files !== undefined)
    values.files =
      files === 1
        ? m.chat.sentFile
        : t((m) => m.chat.sentFiles, { count: files });

  const say = (key: string) => fmt(phrases[key] ?? "", values);
  return {
    title: say(message.title),
    body: message.body.map(say).join(" ") || null,
  };
}
