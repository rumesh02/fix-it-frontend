/** Shapes the FixIT API sends for chats between a customer and their confirmed worker. */
import type { JobAttachment, JobStatus } from "@/types/job";

export type ChatParty = {
  name: string;
  photoUrl: string | null;
  role: "customer" | "worker";
  /** A worker's public profile id. */
  profileId: number | null;
};

export type Conversation = {
  jobId: number;
  jobTitle: string;
  jobStatus: JobStatus;
  with: ChatParty;
  lastMessage: {
    text: string | null;
    mine: boolean;
    attachmentCount: number;
    sentAt: string;
  } | null;
  unread: number;
  /** False once the job is cancelled; the chat stays readable. */
  canSend: boolean;
  startedAt: string | null;
};

export type ChatMessage = {
  id: number;
  jobId: number;
  mine: boolean;
  body: string | null;
  /** Photos and PDFs; links work for an hour. */
  attachments: JobAttachment[];
  sentAt: string;
};

export type ChatThread = {
  conversation: Conversation;
  /** Oldest first. */
  messages: ChatMessage[];
  hasOlder: boolean;
  /** The other side has read every message up to this id. */
  otherLastReadId: number;
};
