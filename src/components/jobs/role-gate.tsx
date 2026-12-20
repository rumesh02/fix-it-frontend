"use client";

import type { ReactNode } from "react";
import { LogIn } from "lucide-react";
import { CardSkeleton } from "@/components/profile/parts";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ROUTES } from "@/constants/routes";
import { useSession } from "@/hooks/use-session";
import { useI18n } from "@/i18n/client";
import type { AccountRole, SessionUser } from "@/types/auth";

/** The page frame jobs pages share (same as the profile pages). */
export function JobsFrame({
  children,
  wide = false,
}: {
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <section className="flex-1 bg-stone-50 py-10 sm:py-16">
      <Container className={wide ? "max-w-6xl" : "max-w-5xl"}>
        {children}
      </Container>
    </section>
  );
}

/** A centred card with a message and up to two links. */
export function Notice({
  title,
  children,
  actions,
}: {
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200 sm:p-10">
      <h1 className="text-2xl font-bold tracking-tight text-stone-900">
        {title}
      </h1>
      {children && <div className="mt-3 text-stone-600">{children}</div>}
      {actions && (
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          {actions}
        </div>
      )}
    </div>
  );
}

/**
 * Shows `children` only to a logged-in user with one of `roles`; others get a short explanation.
 * The API checks the same rules: this only saves people a request that would be refused.
 */
export function RoleGate({
  roles,
  wrongRole,
  loggedOut,
  children,
}: {
  roles: AccountRole[];
  /** What to tell a logged-in user with another role. */
  wrongRole: ReactNode;
  /** What to tell someone who is not logged in. */
  loggedOut: { title: string; text: string };
  children: (user: SessionUser) => ReactNode;
}) {
  const user = useSession();
  const { L } = useI18n();
  if (user === undefined) {
    return (
      <JobsFrame>
        <CardSkeleton className="h-96" />
      </JobsFrame>
    );
  }
  if (user === null) {
    return (
      <JobsFrame>
        <Notice
          title={loggedOut.title}
          actions={
            <>
              <ButtonLink href={ROUTES.login} size="lg" fullWidthOnMobile>
                <LogIn aria-hidden />
                {L((m) => m.nav.logIn)}
              </ButtonLink>
              <ButtonLink
                href={ROUTES.register}
                variant="outline"
                size="lg"
                fullWidthOnMobile
              >
                {L((m) => m.common.createAccount)}
              </ButtonLink>
            </>
          }
        >
          {loggedOut.text}
        </Notice>
      </JobsFrame>
    );
  }
  if (!roles.includes(user.role)) {
    return <JobsFrame>{wrongRole}</JobsFrame>;
  }
  return <>{children(user)}</>;
}
