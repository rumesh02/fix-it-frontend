/*
 * Live updates from the API (chat messages, read ticks, notifications), over one server-sent event stream per
 * tab: GET /api/events.
 *
 * - The stream is read with fetch, not EventSource, so the access token goes in the Authorization header and
 *   never in a URL.
 * - It is open only while something listens and someone is logged in. When it ends (the server closes it every
 *   15 minutes, or the network drops), it opens again, waiting longer after each failure.
 * - A "ready" event comes each time it (re)connects: listeners catch up on what they may have missed then.
 * - The header counts (unread notifications and chat messages) are kept here too, so every part of the page
 *   shows the same numbers.
 */
import { env } from "@/config/env";
import {
  getAccessToken,
  refreshSession,
  subscribeToSession,
} from "@/lib/session";
import type { Counts } from "@/types/notification";

type Listener = (data: unknown) => void;

const listeners = new Map<string, Set<Listener>>();
let running = false;
let controller: AbortController | null = null;
let wakeUp: (() => void) | null = null;
let unsubscribeSession: (() => void) | null = null;

/** Calls `listener` with each event called `event` (its JSON data) until the returned function is called. */
export function subscribeLive(event: string, listener: Listener) {
  let set = listeners.get(event);
  if (!set) {
    set = new Set();
    listeners.set(event, set);
  }
  set.add(listener);
  start();
  return () => {
    set.delete(listener);
    if (set.size === 0) listeners.delete(event);
    if (listeners.size === 0) stop();
  };
}

function emit(event: string, data: unknown) {
  listeners.get(event)?.forEach((listener) => {
    try {
      listener(data);
    } catch (error) {
      console.error(`A listener for "${event}" failed`, error);
    }
  });
}

function start() {
  if (running || typeof window === "undefined") return;
  running = true;
  // Logging in or out: drop the stream, so it opens again for the new user (or not at all).
  unsubscribeSession = subscribeToSession(() => {
    controller?.abort();
    wakeUp?.();
  });
  void loop();
}

function stop() {
  running = false;
  unsubscribeSession?.();
  unsubscribeSession = null;
  controller?.abort();
  wakeUp?.();
}

/** Waits `ms`, or less if the session changes or the stream is stopped. */
function pause(ms: number) {
  return new Promise<void>((resolve) => {
    const timer = setTimeout(done, ms);
    function done() {
      clearTimeout(timer);
      wakeUp = null;
      resolve();
    }
    wakeUp = done;
  });
}

async function loop() {
  let failures = 0;
  while (running) {
    const token = getAccessToken();
    if (!token) {
      // Not logged in (or not known yet): wait for the session to change.
      await pause(60_000);
      continue;
    }
    controller = new AbortController();
    let connected = false;
    try {
      const response = await fetch(`${env.apiUrl}/api/events`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "text/event-stream",
        },
        cache: "no-store",
        signal: controller.signal,
      });
      if (response.status === 401) {
        await refreshSession();
      } else if (response.ok && response.body) {
        connected = true;
        failures = 0;
        await read(response.body);
      }
    } catch {
      // Network error, or aborted on purpose: decided below.
    }
    if (!running) return;
    if (!connected) failures++;
    // A stream that ended normally reconnects at once; failures back off up to 30 seconds.
    await pause(connected ? 300 : Math.min(1000 * 2 ** failures, 30_000));
  }
}

/** Reads server-sent events until the stream ends. */
async function read(body: ReadableStream<Uint8Array>) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return;
    buffer += decoder.decode(value, { stream: true }).replace(/\r\n?/g, "\n");
    let end: number;
    while ((end = buffer.indexOf("\n\n")) >= 0) {
      dispatch(buffer.slice(0, end));
      buffer = buffer.slice(end + 2);
    }
  }
}

function dispatch(block: string) {
  let event = "message";
  const data: string[] = [];
  for (const line of block.split("\n")) {
    if (line.startsWith(":")) continue; // a comment: the keep-alive ping
    const colon = line.indexOf(":");
    const field = colon < 0 ? line : line.slice(0, colon);
    const value = colon < 0 ? "" : line.slice(colon + 1).replace(/^ /, "");
    if (field === "event") event = value;
    else if (field === "data") data.push(value);
  }
  if (data.length === 0) return;
  try {
    emit(event, JSON.parse(data.join("\n")));
  } catch {
    // Not JSON: nothing we know how to use.
  }
}

// --- Header counts -------------------------------------------------------------------------------------------

let counts: Counts | null = null;
const countListeners = new Set<() => void>();

export function readCounts() {
  return counts;
}

/** Replaces the counts (e.g. with what marking something read returned). */
export function setCounts(next: Counts | null) {
  if (
    next?.notifications === counts?.notifications &&
    next?.messages === counts?.messages
  ) {
    return;
  }
  counts = next;
  countListeners.forEach((listener) => listener());
}

export function subscribeToCounts(listener: () => void) {
  countListeners.add(listener);
  return () => {
    countListeners.delete(listener);
  };
}
