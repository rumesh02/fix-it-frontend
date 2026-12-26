import { env } from "@/config/env";
import type { SessionUser } from "@/types/auth";

/*
 * Browser-side session, kept in memory only.
 *
 * - The access token (a short-lived JWT) lives in this module's memory: never in localStorage, so a script
 *   injected into the page cannot read it from storage, and it is gone when the tab closes.
 * - The refresh token is an httpOnly cookie set by the API. This code never sees it; the browser sends it to
 *   /api/auth/* when we call with credentials: "include".
 * - On page load the session is restored by calling /api/auth/refresh. Until that answers, the session is
 *   "unknown" (readSessionRaw returns undefined), so pages show their loading state instead of "logged out".
 * - The access token is renewed shortly before it expires. Logging in or out in one tab tells the others.
 */

/** What the API returns from register, login and refresh (the `data` field). */
export type AuthPayload = {
  user: SessionUser;
  accessToken: string;
  tokenType: "Bearer";
  /** Seconds until accessToken expires. */
  expiresIn: number;
};

/** Fired in this tab when the session changes. */
const CHANGE_EVENT = "fixit:session-change";
/** Tells other tabs of this site that the session changed. */
const CHANNEL_NAME = "fixit-session";
/** Renew the access token this long before it expires. */
const RENEW_EARLY_MS = 60_000;
/** A refresh that lost a race with another tab, or the page before this one, is tried once more after this pause. */
const RETRY_DELAY_MS = 800;
/** Left over from the mock login; removed so no old user data stays in the browser. */
const LEGACY_KEYS = ["fixit.session", "fixit.mock-accounts"];

/** undefined = not known yet; null = logged out. */
let currentUser: SessionUser | null | undefined;
/** The JSON of currentUser, so useSyncExternalStore gets the same string until it changes. */
let currentRaw: string | null | undefined;
let accessToken: string | null = null;
let renewTimer: ReturnType<typeof setTimeout> | undefined;
let refreshInFlight: Promise<SessionUser | null> | null = null;
let channel: BroadcastChannel | null = null;
let started = false;
/** Goes up with every login, logout or refresh, so a slow refresh answer cannot undo a newer change. */
let generation = 0;

export function readSessionRaw(): string | null | undefined {
  return currentRaw;
}

export function parseSession(raw: string | null): SessionUser | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}

/** The access token for API calls, or null when logged out. */
export function getAccessToken(): string | null {
  return accessToken;
}

/** The access token, once it's known: a page that just opened first waits for the session to be restored. */
export async function restoredAccessToken(): Promise<string | null> {
  if (currentUser === undefined) await refreshSession();
  return accessToken;
}

/** Starts a session from a register, login or refresh answer. */
export function saveSession(payload: AuthPayload) {
  generation++;
  accessToken = payload.accessToken;
  scheduleRenewal(payload.expiresIn);
  setUser(payload.user);
}

/** Forgets the session in this tab (the caller ends it on the server). */
export function clearSession() {
  generation++;
  accessToken = null;
  if (renewTimer) clearTimeout(renewTimer);
  renewTimer = undefined;
  setUser(null);
}

/** Tells other open tabs to re-check the session (after logging in or out here). */
export function announceSessionChange() {
  channel?.postMessage("changed");
}

export function subscribeToSession(callback: () => void) {
  start();
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
}

/**
 * Asks the API for a new access token using the refresh cookie. Resolves to the user, or null when there is
 * no valid login. Calls made while one is running share it.
 */
export function refreshSession(): Promise<SessionUser | null> {
  refreshInFlight ??= requestRefresh().finally(() => {
    refreshInFlight = null;
  });
  return refreshInFlight;
}

async function requestRefresh(retried = false): Promise<SessionUser | null> {
  const startedAt = generation;
  let response: Response;
  try {
    response = await fetch(`${env.apiUrl}/api/auth/refresh`, {
      method: "POST",
      credentials: "include",
      // Leaving the page must not cancel this: the API has swapped the cookie by then and refuses the old one, so
      // the browser has to get the new one even if nobody is waiting for the answer any more.
      keepalive: true,
    });
  } catch {
    // API unreachable: keep what we have rather than logging the user out.
    if (currentUser === undefined) setUser(null);
    return currentUser ?? null;
  }
  // The user logged in or out while this was running: that answer is newer than this one.
  if (startedAt !== generation) return currentUser ?? null;

  if (response.ok) {
    const body = (await response.json()) as { data: AuthPayload };
    saveSession(body.data);
    return body.data.user;
  }
  if (response.status === 401 && !retried) {
    // Another tab, or the page before this one, may have just used the same cookie and received a new one: try once
    // more. Unless the user logged in or out meanwhile: then this is settled.
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    if (startedAt !== generation) return currentUser ?? null;
    return requestRefresh(true);
  }
  clearSession();
  return null;
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  try {
    LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Storage blocked: nothing to clean up.
  }
  if ("BroadcastChannel" in window) {
    channel = new BroadcastChannel(CHANNEL_NAME);
    channel.onmessage = () => void refreshSession();
  }
  void refreshSession();
}

function scheduleRenewal(expiresInSeconds: number) {
  if (renewTimer) clearTimeout(renewTimer);
  const delay = Math.max(expiresInSeconds * 1000 - RENEW_EARLY_MS, 5_000);
  renewTimer = setTimeout(() => void refreshSession(), delay);
}

function setUser(user: SessionUser | null) {
  const raw = user ? JSON.stringify(user) : null;
  currentUser = user;
  if (raw === currentRaw) return;
  currentRaw = raw;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
