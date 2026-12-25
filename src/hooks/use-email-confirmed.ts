import { useEffect } from "react";
import { useApi } from "@/hooks/use-api";
import { getMe } from "@/services/account-email";

/**
 * The logged-in customer's account. While their email address isn't confirmed, looks again each time they come back
 * to this tab: they may have just opened the link in another one, or on their phone.
 */
export function useEmailConfirmed() {
  const { result, set } = useApi(getMe);
  const me = result.state === "ready" ? result.data : null;
  const waiting = me?.emailVerified === false;

  useEffect(() => {
    if (!waiting) return;
    const look = () => {
      if (document.visibilityState !== "visible") return;
      // If this fails, the next look may work: nothing to tell the person.
      getMe().then(set, () => {});
    };
    window.addEventListener("focus", look);
    document.addEventListener("visibilitychange", look);
    return () => {
      window.removeEventListener("focus", look);
      document.removeEventListener("visibilitychange", look);
    };
  }, [waiting, set]);

  return { loading: result.state === "loading", me, waiting, set };
}
