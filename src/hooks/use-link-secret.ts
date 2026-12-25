import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

/**
 * The secret at the end of a link from one of our emails: what follows "#" in the address. Undefined until the page
 * runs in the browser, since the server never sees it; "" when there is none.
 */
export function useLinkSecret(): string | undefined {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => undefined,
  );
}

/** Takes a used secret out of the address bar and the browser's history. */
export function forgetLinkSecret() {
  window.history.replaceState(
    window.history.state,
    "",
    window.location.pathname + window.location.search,
  );
}
