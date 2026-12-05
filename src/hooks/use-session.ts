"use client";

import { useMemo, useSyncExternalStore } from "react";
import { parseSession, readSessionRaw, subscribeToSession } from "@/lib/session";
import type { SessionUser } from "@/types/auth";

/**
 * The logged-in user, or null when logged out.
 * Returns undefined while it is not known yet (on the server and during hydration).
 */
export function useSession(): SessionUser | null | undefined {
  const raw = useSyncExternalStore<string | null | undefined>(
    subscribeToSession,
    readSessionRaw,
    () => undefined,
  );
  return useMemo(() => (raw === undefined ? undefined : parseSession(raw)), [raw]);
}
