"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CircleCheckBig, Link2Off, WifiOff } from "lucide-react";
import { AuthMessage } from "@/components/auth/auth-message";
import { CardSkeleton } from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useLinkSecret } from "@/hooks/use-link-secret";
import { useI18n } from "@/i18n/client";
import { ApiError } from "@/lib/api";
import { confirmEmail } from "@/services/account-email";

type Result = "checking" | "done" | "over" | "failed";

/** /verify-email#secret: opened from the email. Confirms the address straight away. */
export function VerifyEmail() {
  const { m, L } = useI18n();
  const x = m.auth.verify;
  const secret = useLinkSecret();
  const [result, setResult] = useState<Result>("checking");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!secret) return;
    let cancelled = false;
    // Opening a link that already worked is fine: the API says yes again.
    confirmEmail(secret).then(
      () => !cancelled && setResult("done"),
      (error: unknown) =>
        !cancelled &&
        setResult(
          error instanceof ApiError && error.status === 400 ? "over" : "failed",
        ),
    );
    return () => {
      cancelled = true;
    };
  }, [secret, attempt]);

  if (result === "done") {
    return (
      <AuthMessage
        icon={CircleCheckBig}
        tone="good"
        title={x.doneTitle}
        fitId="verify.done"
        actions={
          <>
            <ButtonLink href={ROUTES.postJob} size="lg">
              {L((m) => m.auth.verify.postJob)}
              <ArrowRight aria-hidden />
            </ButtonLink>
            <ButtonLink href={ROUTES.profile} variant="outline" size="lg">
              {L((m) => m.auth.verify.toProfile)}
            </ButtonLink>
          </>
        }
      >
        <p>{x.doneText}</p>
      </AuthMessage>
    );
  }
  if (result === "over" || secret === "") {
    return (
      <AuthMessage
        icon={Link2Off}
        tone="bad"
        title={x.overTitle}
        fitId="verify.over"
        actions={
          <ButtonLink href={ROUTES.profile} size="lg">
            {L((m) => m.auth.verify.toProfile)}
            <ArrowRight aria-hidden />
          </ButtonLink>
        }
      >
        <p>{x.overText}</p>
      </AuthMessage>
    );
  }
  if (result === "failed") {
    return (
      <AuthMessage
        icon={WifiOff}
        tone="bad"
        title={x.failedTitle}
        fitId="verify.failed"
        actions={
          <Button
            size="lg"
            onClick={() => {
              setResult("checking");
              setAttempt((n) => n + 1);
            }}
          >
            {L((m) => m.common.tryAgain)}
          </Button>
        }
      >
        <p>{x.failedText}</p>
      </AuthMessage>
    );
  }
  return (
    <div role="status">
      <span className="sr-only">{x.checking}</span>
      <CardSkeleton className="h-80 w-full" />
    </div>
  );
}
