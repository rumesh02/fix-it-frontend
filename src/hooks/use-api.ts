"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ApiError } from "@/lib/api";

export type Loadable<T> =
  | { state: "loading" }
  | { state: "failed"; error: ApiError | Error }
  | { state: "ready"; data: T };

/**
 * Loads data from the API once `load` is ready to run (`enabled`), and again when `reload` is
 * called. `set` replaces the data with what a change returned, without loading again.
 */
export function useApi<T>(load: () => Promise<T>, enabled = true) {
  const [result, setResult] = useState<Loadable<T>>({ state: "loading" });
  const loadRef = useRef(load);
  useLayoutEffect(() => {
    loadRef.current = load;
  });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    loadRef.current().then(
      (data) => !cancelled && setResult({ state: "ready", data }),
      (error: unknown) =>
        !cancelled &&
        setResult({
          state: "failed",
          error: error instanceof Error ? error : new Error(String(error)),
        }),
    );
    return () => {
      cancelled = true;
    };
  }, [enabled, version]);

  const reload = useCallback(() => {
    setResult({ state: "loading" });
    setVersion((v) => v + 1);
  }, []);
  const set = useCallback((data: T) => setResult({ state: "ready", data }), []);
  return { result, reload, set };
}

/**
 * The API's message for a failed request, or the general one given (already in the page's language).
 * "Request failed with status …" is ours, not the API's: it is never shown.
 */
export function errorMessage(error: unknown, fallback: string) {
  if (
    error instanceof ApiError &&
    error.status < 500 &&
    error.message &&
    !error.message.startsWith("Request failed with status")
  ) {
    return error.message;
  }
  return fallback;
}
