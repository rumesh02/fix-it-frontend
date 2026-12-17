"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  FileText,
  LoaderCircle,
  MessagesSquare,
  Paperclip,
  Send,
  X,
} from "lucide-react";
import { Busy, FormAlert } from "@/components/forms/controls";
import { JobsFrame, Notice, RoleGate } from "@/components/jobs/role-gate";
import { clockTime, dayLabel, timeAgo } from "@/components/notifications/time";
import { formatSize } from "@/components/profile/labels";
import { Avatar, CardSkeleton, LoadFailed } from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  ROUTES,
  chatHref,
  confirmationHref,
  workerHref,
} from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useLiveEvent } from "@/hooks/use-live";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/cn";
import { setCounts } from "@/lib/live";
import {
  CHAT_LIMITS,
  getThread,
  listChats,
  markChatRead,
  sendMessage,
} from "@/services/chat";
import type { ChatMessage, ChatThread, Conversation } from "@/types/chat";

const ACCEPT = "image/jpeg,image/png,image/webp,application/pdf";

/** /messages: the user's chats. On wide screens the first one opens beside the list. */
export function MessagesPage() {
  return (
    <ChatGate>
      <MessagesLayout jobId={null} />
    </ChatGate>
  );
}

/** /messages/[jobId]: one chat (with the list beside it on wide screens). */
export function ChatPage() {
  const { jobId } = useParams<{ jobId: string }>();
  return (
    <ChatGate>
      <MessagesLayout jobId={jobId} />
    </ChatGate>
  );
}

function ChatGate({ children }: { children: ReactNode }) {
  return (
    <RoleGate
      roles={["customer", "provider"]}
      loggedOut={{
        title: "Log in to see your messages",
        text: "Your chats with customers and professionals are here once you log in.",
      }}
      wrongRole={
        <Notice title="Chats are private">
          Only a job&apos;s customer and its confirmed professional can see
          their chat.
        </Notice>
      }
    >
      {() => children}
    </RoleGate>
  );
}

function MessagesLayout({ jobId }: { jobId: string | null }) {
  return (
    <JobsFrame wide>
      <h1
        className={cn(
          "text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl",
          jobId && "sr-only lg:not-sr-only",
        )}
      >
        Messages
      </h1>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[22rem_1fr]">
        <div className={cn(jobId && "hidden lg:block")}>
          <ConversationList activeJobId={jobId} />
        </div>
        <div className={cn(!jobId && "hidden lg:block")}>
          {jobId ? (
            <ThreadLoader key={jobId} jobId={jobId} />
          ) : (
            <div className="grid h-[32rem] place-items-center rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
              <div>
                <MessagesSquare
                  className="mx-auto size-8 text-stone-400"
                  aria-hidden
                />
                <p className="mt-3 text-stone-600">Choose a chat to read it.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </JobsFrame>
  );
}

// --- The list of chats ----------------------------------------------------------------------------------------

function ConversationList({ activeJobId }: { activeJobId: string | null }) {
  const { result, reload, set } = useApi(listChats);
  const refresh = useCallback(
    () => listChats().then(set, () => undefined),
    [set],
  );
  useLiveEvent("message", refresh);
  useLiveEvent("read", refresh);
  useLiveEvent("ready", refresh);
  // Opening a chat marks it read: the list's unread numbers follow.
  useLiveEvent("counts", refresh);

  if (result.state === "loading") return <CardSkeleton className="h-96" />;
  if (result.state === "failed") return <LoadFailed onRetry={reload} />;
  const chats = result.data;
  if (chats.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
        <MessagesSquare className="mx-auto size-8 text-stone-400" aria-hidden />
        <p className="mt-3 text-stone-600">
          No chats yet. A chat opens when you and the other side have both
          confirmed a job.
        </p>
      </div>
    );
  }
  return (
    <ul className="overflow-hidden rounded-3xl bg-white ring-1 ring-stone-200">
      {chats.map((chat) => (
        <ConversationRow
          key={chat.jobId}
          chat={chat}
          active={String(chat.jobId) === activeJobId}
        />
      ))}
    </ul>
  );
}

function ConversationRow({
  chat,
  active,
}: {
  chat: Conversation;
  active: boolean;
}) {
  const last = chat.lastMessage;
  let preview = "No messages yet. Say hello!";
  if (last) {
    const what =
      last.text ??
      (last.attachmentCount === 1
        ? "Sent a file"
        : `Sent ${last.attachmentCount} files`);
    preview = last.mine ? `You: ${what}` : what;
  }
  return (
    <li className="border-b border-stone-100 last:border-b-0">
      <Link
        href={chatHref(chat.jobId)}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex gap-3 p-4 transition focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-500",
          active ? "bg-brand-50" : "hover:bg-stone-50",
        )}
      >
        <Avatar
          name={chat.with.name}
          photoUrl={chat.with.photoUrl}
          className="size-12 rounded-xl text-base"
        />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span
              className={cn(
                "truncate text-[15px] text-stone-900",
                chat.unread > 0 ? "font-bold" : "font-semibold",
              )}
            >
              {chat.with.name}
            </span>
            {last && (
              <span className="shrink-0 text-xs text-stone-500">
                {timeAgo(last.sentAt)}
              </span>
            )}
          </span>
          <span className="block truncate text-sm text-brand-700">
            {chat.jobTitle}
          </span>
          <span className="mt-0.5 flex items-center justify-between gap-2">
            <span
              className={cn(
                "truncate text-sm",
                chat.unread > 0
                  ? "font-semibold text-stone-900"
                  : "text-stone-500",
              )}
            >
              {preview}
            </span>
            {chat.unread > 0 && (
              <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-brand-600 px-1.5 text-xs font-bold text-white">
                {chat.unread}
                <span className="sr-only"> unread</span>
              </span>
            )}
          </span>
        </span>
      </Link>
    </li>
  );
}

// --- One chat -------------------------------------------------------------------------------------------------

function ThreadLoader({ jobId }: { jobId: string }) {
  const { result, reload } = useApi(() => getThread(jobId));
  if (result.state === "loading") return <CardSkeleton className="h-[32rem]" />;
  if (result.state === "failed") {
    const notFound =
      result.error instanceof ApiError &&
      [403, 404].includes(result.error.status);
    return notFound ? (
      <Notice
        title="We couldn't find this chat"
        actions={
          <ButtonLink href={ROUTES.messages} size="lg" fullWidthOnMobile>
            All messages
          </ButtonLink>
        }
      >
        A chat opens once both sides have confirmed a job, and only they can see
        it.
      </Notice>
    ) : (
      <LoadFailed onRetry={reload} />
    );
  }
  return <ThreadView initial={result.data} />;
}

function ThreadView({ initial }: { initial: ChatThread }) {
  const chat = initial.conversation;
  const jobId = chat.jobId;
  const [messages, setMessages] = useState(initial.messages);
  const [hasOlder, setHasOlder] = useState(initial.hasOlder);
  const [otherRead, setOtherRead] = useState(initial.otherLastReadId);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  /** Where to scroll after the next render: the bottom, or keep the view still after adding older ones. */
  const pendingScroll = useRef<"bottom" | { keepFrom: number } | null>(
    "bottom",
  );
  const lastMarked = useRef(0);

  // Loaded again (the page was shown again): start from the fresh copy.
  const [shown, setShown] = useState(initial);
  if (shown !== initial) {
    setShown(initial);
    setMessages(initial.messages);
    setHasOlder(initial.hasOlder);
    setOtherRead(initial.otherLastReadId);
  }
  // A fresh copy starts at the newest message.
  useLayoutEffect(() => {
    const box = scroller.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [initial]);

  useLayoutEffect(() => {
    const box = scroller.current;
    const pending = pendingScroll.current;
    if (!box || !pending) return;
    if (pending === "bottom") box.scrollTop = box.scrollHeight;
    else box.scrollTop = box.scrollHeight - pending.keepFrom;
    pendingScroll.current = null;
  });

  const markRead = useCallback(() => {
    const last = messages.at(-1);
    if (!last || last.id <= lastMarked.current) return;
    if (document.visibilityState !== "visible") return;
    lastMarked.current = last.id;
    markChatRead(jobId, last.id).then(setCounts, () => {
      lastMarked.current = 0;
    });
  }, [messages, jobId]);

  // Read what's on screen: now, after each new message, and when the tab comes back.
  useEffect(() => {
    markRead();
    document.addEventListener("visibilitychange", markRead);
    return () => document.removeEventListener("visibilitychange", markRead);
  }, [markRead]);

  const add = useCallback((incoming: ChatMessage[]) => {
    if (incoming.length === 0) return;
    const box = scroller.current;
    const nearBottom =
      !box || box.scrollHeight - box.scrollTop - box.clientHeight < 120;
    if (nearBottom || incoming.some((m) => m.mine))
      pendingScroll.current = "bottom";
    setMessages((list) => {
      const known = new Set(list.map((m) => m.id));
      const fresh = incoming.filter((m) => !known.has(m.id));
      return fresh.length
        ? [...list, ...fresh].sort((a, b) => a.id - b.id)
        : list;
    });
  }, []);

  useLiveEvent<ChatMessage>("message", (message) => {
    if (message.jobId === jobId) add([message]);
  });
  useLiveEvent<{ jobId: number; lastReadMessageId: number }>("read", (read) => {
    if (read.jobId === jobId)
      setOtherRead((current) => Math.max(current, read.lastReadMessageId));
  });
  // Back from a lost connection: fetch what came meanwhile.
  useLiveEvent("ready", () => {
    const after = messages.at(-1)?.id ?? 0;
    getThread(jobId, { after }).then(
      (thread) => {
        add(thread.messages);
        setOtherRead((current) => Math.max(current, thread.otherLastReadId));
      },
      () => undefined,
    );
  });

  async function loadOlder() {
    const first = messages[0];
    if (!first) return;
    setLoadingOlder(true);
    try {
      const older = await getThread(jobId, { before: first.id });
      const box = scroller.current;
      if (box)
        pendingScroll.current = { keepFrom: box.scrollHeight - box.scrollTop };
      setMessages((list) => [...older.messages, ...list]);
      setHasOlder(older.hasOlder);
    } catch {
      // The button stays; trying again is enough.
    } finally {
      setLoadingOlder(false);
    }
  }

  // The newest of my messages the other side has read gets the "Seen" mark.
  const seenId = messages.filter((m) => m.mine && m.id <= otherRead).at(-1)?.id;

  return (
    <section
      aria-label={`Chat with ${chat.with.name}`}
      className="flex h-[min(44rem,calc(100dvh-9rem))] min-h-[28rem] flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-stone-200"
    >
      <header className="flex items-center gap-3 border-b border-stone-200 p-4">
        <Link
          href={ROUTES.messages}
          aria-label="All messages"
          className="grid size-11 shrink-0 place-items-center rounded-full text-stone-700 hover:bg-stone-100 lg:hidden"
        >
          <ArrowLeft className="size-5" aria-hidden />
        </Link>
        <Avatar
          name={chat.with.name}
          photoUrl={chat.with.photoUrl}
          className="size-11 rounded-xl text-base"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-bold text-stone-900">
            {chat.with.profileId ? (
              <Link
                href={workerHref(chat.with.profileId)}
                className="hover:underline"
              >
                {chat.with.name}
              </Link>
            ) : (
              chat.with.name
            )}
          </p>
          <Link
            href={confirmationHref(jobId)}
            className="block truncate text-sm text-brand-700 hover:underline"
          >
            {chat.jobTitle}
          </Link>
        </div>
      </header>

      <div
        ref={scroller}
        className="flex-1 overflow-y-auto bg-stone-50 px-4 py-5"
        aria-live="polite"
        aria-relevant="additions"
      >
        {hasOlder && (
          <div className="mb-4 text-center">
            <Button
              variant="outline"
              onClick={loadOlder}
              disabled={loadingOlder}
            >
              {loadingOlder ? <Busy>Loading…</Busy> : "Show earlier messages"}
            </Button>
          </div>
        )}
        {messages.length === 0 ? (
          <p className="mt-16 text-center text-stone-500">
            No messages yet. Say hello and agree on the details.
          </p>
        ) : (
          <ol className="space-y-2">
            {messages.map((m, i) => {
              const day = dayLabel(m.sentAt);
              const newDay =
                i === 0 || dayLabel(messages[i - 1].sentAt) !== day;
              return (
                <li key={m.id}>
                  {newDay && (
                    <p className="my-4 text-center text-xs font-semibold tracking-wide text-stone-500 uppercase">
                      {day}
                    </p>
                  )}
                  <Bubble message={m} seen={m.id === seenId} />
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {chat.canSend ? (
        <Composer jobId={jobId} onSent={(m) => add([m])} />
      ) : (
        <p className="border-t border-stone-200 p-4 text-center text-[15px] text-stone-600">
          This job was cancelled, so the chat is closed. You can still read it.
        </p>
      )}
    </section>
  );
}

function Bubble({ message: m, seen }: { message: ChatMessage; seen: boolean }) {
  const photos = m.attachments.filter((a) => a.kind === "photo");
  const documents = m.attachments.filter((a) => a.kind !== "photo");
  return (
    <div className={cn("flex flex-col", m.mine ? "items-end" : "items-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-2.5 sm:max-w-[70%]",
          m.mine
            ? "rounded-br-md bg-brand-600 text-white"
            : "rounded-bl-md bg-white text-stone-900 ring-1 ring-stone-200",
        )}
      >
        {photos.length > 0 && (
          <div className="mb-1.5 flex flex-wrap gap-2 pt-1.5">
            {photos.map((a) => (
              <a
                key={a.id}
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block size-36 overflow-hidden rounded-xl bg-stone-200"
              >
                <Image
                  src={a.url}
                  alt={a.filename ?? "Photo"}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </a>
            ))}
          </div>
        )}
        {documents.map((a) => (
          <a
            key={a.id}
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "my-1.5 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold",
              m.mine
                ? "bg-white/15 hover:bg-white/25"
                : "bg-stone-100 hover:bg-stone-200",
            )}
          >
            <FileText className="size-4 shrink-0" aria-hidden />
            <span className="truncate">{a.filename ?? "Document"}</span>
            <span
              className={cn(
                "shrink-0 font-normal",
                m.mine ? "text-white/80" : "text-stone-500",
              )}
            >
              {formatSize(a.sizeBytes)}
            </span>
          </a>
        ))}
        {m.body && (
          <p className="text-[15px] break-words whitespace-pre-line">
            {m.body}
          </p>
        )}
      </div>
      <p className="mt-1 flex items-center gap-1 px-1 text-xs text-stone-500">
        {clockTime(m.sentAt)}
        {m.mine &&
          (seen ? (
            <>
              <CheckCheck className="size-3.5 text-brand-600" aria-hidden />
              Seen
            </>
          ) : (
            <Check className="size-3.5" aria-label="Sent" />
          ))}
      </p>
    </div>
  );
}

function Composer({
  jobId,
  onSent,
}: {
  jobId: number;
  onSent: (message: ChatMessage) => void;
}) {
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  function pick(picked: File[]) {
    setProblem(null);
    const tooBig = picked.find(
      (f) => f.size > CHAT_LIMITS.fileMb * 1024 * 1024,
    );
    if (tooBig) {
      setProblem(`${tooBig.name} is over ${CHAT_LIMITS.fileMb} MB.`);
      return;
    }
    const next = [...files, ...picked];
    if (next.length > CHAT_LIMITS.files) {
      setProblem(
        `You can send up to ${CHAT_LIMITS.files} files in one message.`,
      );
      return;
    }
    setFiles(next);
  }

  async function send() {
    if (sending || (!text.trim() && files.length === 0)) return;
    setSending(true);
    setProblem(null);
    try {
      onSent(await sendMessage(jobId, text, files));
      setText("");
      setFiles([]);
    } catch (error) {
      setProblem(
        errorMessage(error, "Your message wasn't sent. Please try again."),
      );
    } finally {
      setSending(false);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter sends; Shift+Enter starts a new line.
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      void send();
    }
  }

  return (
    <div className="border-t border-stone-200 p-3 sm:p-4">
      {problem && (
        <div className="mb-3">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      {files.length > 0 && (
        <ul className="mb-3 flex flex-wrap gap-2">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${i}`}
              className="flex items-center gap-1.5 rounded-full bg-stone-100 py-1 pr-1 pl-3 text-sm text-stone-800"
            >
              <span className="max-w-48 truncate">{file.name}</span>
              <button
                type="button"
                onClick={() => setFiles(files.filter((_, j) => j !== i))}
                aria-label={`Remove ${file.name}`}
                className="grid size-7 place-items-center rounded-full hover:bg-stone-200"
              >
                <X className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-end gap-2">
        <label
          className={cn(
            "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-stone-300 bg-white text-stone-700 hover:bg-stone-50 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
            (sending || files.length >= CHAT_LIMITS.files) &&
              "pointer-events-none opacity-50",
          )}
        >
          <input
            type="file"
            accept={ACCEPT}
            multiple
            disabled={sending || files.length >= CHAT_LIMITS.files}
            className="sr-only"
            onChange={(e) => {
              const picked = Array.from(e.target.files ?? []);
              e.target.value = "";
              if (picked.length) pick(picked);
            }}
          />
          <Paperclip className="size-5" aria-hidden />
          <span className="sr-only">Attach photos or PDFs</span>
        </label>
        <label className="sr-only" htmlFor={`chat-input-${jobId}`}>
          Message
        </label>
        <textarea
          id={`chat-input-${jobId}`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          rows={1}
          maxLength={CHAT_LIMITS.length}
          placeholder="Write a message"
          className="max-h-40 min-h-11 flex-1 resize-none rounded-3xl border border-stone-300 bg-white px-4 py-2.5 text-[15px] text-stone-900 placeholder:text-stone-400 focus:border-brand-500 focus:outline-2 focus:outline-brand-500/30 field-sizing-content"
        />
        <button
          type="button"
          onClick={send}
          disabled={sending || (!text.trim() && files.length === 0)}
          aria-label="Send"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-600 text-white shadow-sm shadow-brand-900/20 transition-colors hover:bg-brand-700 disabled:pointer-events-none disabled:opacity-50"
        >
          {sending ? (
            <LoaderCircle
              className="size-5 motion-safe:animate-spin"
              aria-hidden
            />
          ) : (
            <Send className="size-5" aria-hidden />
          )}
        </button>
      </div>
    </div>
  );
}
