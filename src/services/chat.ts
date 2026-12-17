import { apiRequest, jsonBody } from "@/lib/api";
import type { ChatMessage, ChatThread, Conversation } from "@/types/chat";
import type { Counts } from "@/types/notification";

const AUTH = { auth: true } as const;

/** Limits the API also checks. */
export const CHAT_LIMITS = { files: 3, fileMb: 10, length: 2000 } as const;

export const listChats = () =>
  apiRequest<Conversation[]>("/api/chats", {}, AUTH);

/** The newest messages, or those `before` an id (scrolling back) or `after` one (catching up). */
export function getThread(
  jobId: number | string,
  options: { before?: number; after?: number } = {},
) {
  const query = new URLSearchParams();
  if (options.before) query.set("before", String(options.before));
  if (options.after !== undefined) query.set("after", String(options.after));
  const suffix = query.size ? `?${query}` : "";
  return apiRequest<ChatThread>(
    `/api/jobs/${jobId}/messages${suffix}`,
    {},
    AUTH,
  );
}

export function sendMessage(jobId: number, body: string, files: File[]) {
  const form = new FormData();
  if (body.trim()) form.append("body", body);
  files.forEach((file) => form.append("files", file));
  return apiRequest<ChatMessage>(
    `/api/jobs/${jobId}/messages`,
    { method: "POST", body: form },
    AUTH,
  );
}

export const markChatRead = (jobId: number, lastReadMessageId: number) =>
  apiRequest<Counts>(
    `/api/jobs/${jobId}/messages/read`,
    jsonBody("POST", { lastReadMessageId }),
    AUTH,
  );
