"use client";

import Link from "@/i18n/navigation";
import { useState } from "react";
import {
  BadgeCheck,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CheckCheck,
  CircleX,
  Compass,
  Eye,
  EyeOff,
  Gavel,
  Hammer,
  Handshake,
  MessageSquareQuote,
  MessageSquareText,
  MessagesSquare,
  PackageCheck,
  Reply,
  RotateCcw,
  ShieldAlert,
  Star,
  Undo2,
  UserRoundCheck,
  UserRoundX,
  type LucideIcon,
} from "lucide-react";
import { Busy, FormAlert } from "@/components/forms/controls";
import { JobsFrame, RoleGate } from "@/components/jobs/role-gate";
import { CardSkeleton, LoadFailed } from "@/components/profile/parts";
import { Button } from "@/components/ui/button";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useLiveEvent } from "@/hooks/use-live";
import { useI18n } from "@/i18n/client";
import { setCounts } from "@/lib/live";
import { cn } from "@/lib/cn";
import {
  listNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/services/notifications";
import type { AppNotification, Counts } from "@/types/notification";
import type { Page } from "@/types/profile";
import { notificationText } from "./text";
import { timeAgo } from "./time";

const PAGE_SIZE = 20;

const ICONS: Record<AppNotification["type"], LucideIcon> = {
  new_job: BriefcaseBusiness,
  quotation_received: MessageSquareQuote,
  quotation_withdrawn: Undo2,
  quotation_declined: CircleX,
  quotation_closed: CircleX,
  worker_selected: BadgeCheck,
  selection_undone: Undo2,
  job_confirmed: BadgeCheck,
  worker_declined: CircleX,
  job_assigned: Handshake,
  new_message: MessagesSquare,
  job_completed: CheckCheck,
  review_received: Star,
  review_reply: Reply,
  visit_scheduled: CalendarDays,
  work_started: Hammer,
  work_update: MessageSquareText,
  work_submitted: PackageCheck,
  work_approved: CheckCheck,
  revision_requested: RotateCcw,
  dispute_opened: ShieldAlert,
  dispute_statement: ShieldAlert,
  dispute_decided: Gavel,
  party_suspended: UserRoundX,
  party_reactivated: UserRoundCheck,
  account_reactivated: UserRoundCheck,
  job_cancelled: CircleX,
  review_hidden: EyeOff,
  review_restored: Eye,
  coordination_requested: Compass,
  coordination_assigned: Compass,
  coordination_started: Compass,
  coordination_note: Compass,
  coordination_closed: Compass,
  coordination_update: Compass,
};

/** /notifications: everything that happened on the user's jobs and quotations, newest first. */
export function NotificationsPage() {
  const { m } = useI18n();
  return (
    <RoleGate
      roles={["customer", "provider", "admin"]}
      loggedOut={{
        title: m.notifications.loggedOutTitle,
        text: m.notifications.loggedOutText,
      }}
      wrongRole={null}
    >
      {() => <NotificationsLoader />}
    </RoleGate>
  );
}

function NotificationsLoader() {
  const { result, reload, set } = useApi(() => listNotifications(0, PAGE_SIZE));
  if (result.state === "loading") {
    return (
      <JobsFrame>
        <CardSkeleton className="h-96" />
      </JobsFrame>
    );
  }
  if (result.state === "failed") {
    return (
      <JobsFrame>
        <LoadFailed onRetry={reload} />
      </JobsFrame>
    );
  }
  return <NotificationsView first={result.data} onReplace={set} />;
}

function NotificationsView({
  first,
  onReplace,
}: {
  first: Page<AppNotification>;
  onReplace: (page: Page<AppNotification>) => void;
}) {
  const [items, setItems] = useState(first.content);
  const [page, setPage] = useState(first);
  // Loaded again (the page was shown again, or the connection came back): start from the fresh first page.
  const [shown, setShown] = useState(first);
  if (shown !== first) {
    setShown(first);
    setItems(first.content);
    setPage(first);
  }
  const [loadingMore, setLoadingMore] = useState(false);
  const [markingAll, setMarkingAll] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { m: words, L } = useI18n();
  const x = words.notifications;

  // A new notification (or a chat's, raised again) goes to the top.
  useLiveEvent<{ notification: AppNotification; counts: Counts }>(
    "notification",
    ({ notification }) =>
      setItems((list) => [
        notification,
        ...list.filter((n) => n.id !== notification.id),
      ]),
  );
  // Back from a lost connection: load the first page again.
  useLiveEvent("ready", () =>
    listNotifications(0, PAGE_SIZE).then(onReplace, () => undefined),
  );

  async function loadMore() {
    setLoadingMore(true);
    setProblem(null);
    try {
      const next = await listNotifications(page.page + 1, PAGE_SIZE);
      setPage(next);
      setItems((list) => [
        ...list,
        ...next.content.filter((n) => !list.some((m) => m.id === n.id)),
      ]);
    } catch (error) {
      setProblem(errorMessage(error, x.moreFailed));
    } finally {
      setLoadingMore(false);
    }
  }

  async function markAll() {
    setMarkingAll(true);
    setProblem(null);
    try {
      setCounts(await markAllNotificationsRead());
      setItems((list) => list.map((n) => ({ ...n, read: true })));
    } catch (error) {
      setProblem(errorMessage(error, words.compare.card.failed));
    } finally {
      setMarkingAll(false);
    }
  }

  function open(notification: AppNotification) {
    if (notification.read) return;
    setItems((list) =>
      list.map((n) => (n.id === notification.id ? { ...n, read: true } : n)),
    );
    markNotificationRead(notification.id).then(setCounts, () => undefined);
  }

  const unread = items.some((n) => !n.read);

  return (
    <JobsFrame>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            {x.title}
          </h1>
          <p className="mt-2 text-lg text-stone-600">{x.intro}</p>
        </div>
        {unread && (
          <Button variant="outline" onClick={markAll} disabled={markingAll}>
            {markingAll ? (
              <Busy>{L((m) => m.notifications.marking)}</Busy>
            ) : (
              <>
                <CheckCheck aria-hidden />
                {L((m) => m.notifications.markAll)}
              </>
            )}
          </Button>
        )}
      </div>

      {problem && (
        <div className="mt-6">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}

      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-white p-10 text-center ring-1 ring-stone-200">
          <Bell className="mx-auto size-8 text-stone-400" aria-hidden />
          <p className="mt-3 text-stone-600">{x.empty}</p>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-3">
          {items.map((n) => (
            <NotificationRow key={n.id} notification={n} onOpen={open} />
          ))}
        </ul>
      )}

      {!page.last && items.length > 0 && (
        <div className="mt-6 text-center">
          <Button variant="outline" onClick={loadMore} disabled={loadingMore}>
            {loadingMore ? (
              <Busy>{L((m) => m.common.loading)}</Busy>
            ) : (
              L((m) => m.notifications.older)
            )}
          </Button>
        </div>
      )}
    </JobsFrame>
  );
}

function NotificationRow({
  notification: n,
  onOpen,
}: {
  notification: AppNotification;
  onOpen: (notification: AppNotification) => void;
}) {
  const Icon = ICONS[n.type] ?? Bell;
  const i18n = useI18n();
  const { m, f } = i18n;
  const { title, body } = notificationText(n, i18n);
  const content = (
    <>
      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-2xl",
          n.read ? "bg-stone-100 text-stone-500" : "bg-brand-50 text-brand-700",
        )}
      >
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block break-words text-[15px] text-stone-900",
            n.read ? "font-medium" : "font-bold",
          )}
        >
          {title}
        </span>
        {body && (
          <span className="mt-0.5 block break-words text-[15px] text-stone-600">
            {body}
          </span>
        )}
        <span className="mt-1 block text-sm text-stone-500">
          {timeAgo(n.notifiedAt, { m, f })}
        </span>
      </span>
      {!n.read && (
        <span
          className="mt-2 size-2.5 shrink-0 rounded-full bg-brand-600"
          aria-label={m.notifications.unread}
        />
      )}
    </>
  );
  const className = cn(
    "flex gap-4 rounded-3xl p-5 ring-1 transition",
    n.read ? "bg-white ring-stone-200" : "bg-brand-50/40 ring-brand-200",
  );
  return (
    <li>
      {n.link ? (
        <Link
          href={n.link}
          onClick={() => onOpen(n)}
          className={cn(
            className,
            "hover:ring-brand-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
          )}
        >
          {content}
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => onOpen(n)}
          className={cn(className, "w-full text-left")}
        >
          {content}
        </button>
      )}
    </li>
  );
}
