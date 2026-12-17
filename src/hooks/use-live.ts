"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import {
  readCounts,
  setCounts,
  subscribeLive,
  subscribeToCounts,
} from "@/lib/live";
import { getCounts } from "@/services/notifications";
import type { AppNotification, Counts } from "@/types/notification";

/** Calls `handler` with each live event called `event` while the component is shown (and `enabled`). */
export function useLiveEvent<T>(
  event: string,
  handler: (data: T) => void,
  enabled = true,
) {
  const ref = useRef(handler);
  useLayoutEffect(() => {
    ref.current = handler;
  });
  useEffect(() => {
    if (!enabled) return;
    return subscribeLive(event, (data) => ref.current(data as T));
  }, [event, enabled]);
}

/** Unread notifications and chat messages; null until known or when logged out. */
export function useCounts(): Counts | null {
  return useSyncExternalStore(subscribeToCounts, readCounts, () => null);
}

/**
 * Keeps the counts up to date while someone is logged in: loads them, then follows the live events (and loads
 * them again after a reconnect, in case something was missed). Used once, by the header.
 */
export function useCountsSync(loggedIn: boolean) {
  useEffect(() => {
    if (!loggedIn) {
      setCounts(null);
      return;
    }
    let cancelled = false;
    const load = () =>
      getCounts().then(
        (counts) => !cancelled && setCounts(counts),
        () => {
          // Keep what we have; the next event or reconnect tries again.
        },
      );
    void load();
    const stops = [
      subscribeLive("ready", () => void load()),
      subscribeLive("counts", (data) => setCounts(data as Counts)),
      subscribeLive("notification", (data) =>
        setCounts(
          (data as { notification: AppNotification; counts: Counts }).counts,
        ),
      ),
    ];
    return () => {
      cancelled = true;
      stops.forEach((stop) => stop());
    };
  }, [loggedIn]);
}
