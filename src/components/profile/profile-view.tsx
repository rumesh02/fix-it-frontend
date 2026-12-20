"use client";

import { useRouter } from "@/i18n/navigation";
import { UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useSession } from "@/hooks/use-session";
import { useI18n } from "@/i18n/client";
import { logOut } from "@/services/auth";
import { AdminHome } from "./admin-home";
import { CustomerDashboard } from "./customer-dashboard";
import { WorkerDashboard } from "./worker-dashboard";

/** The logged-in user's profile: a dashboard for their kind of account. */
export function ProfileView() {
  const user = useSession();
  const router = useRouter();
  const { m, L } = useI18n();

  if (user === undefined) return <ProfileSkeleton />;

  if (user === null) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-white px-6 py-16 text-center ring-1 ring-stone-200">
        <span className="grid size-16 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
          <UserRound className="size-8" aria-hidden />
        </span>
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900">
          {m.profile.notLoggedIn}
        </h1>
        <p className="mt-2 max-w-sm text-stone-600">{m.profile.notLoggedInText}</p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={ROUTES.login} size="lg">
            {L((m) => m.nav.logIn)}
          </ButtonLink>
          <ButtonLink href={ROUTES.register} size="lg" variant="outline">
            {L((m) => m.common.createAccount)}
          </ButtonLink>
        </div>
      </div>
    );
  }

  async function handleLogOut() {
    await logOut();
    router.push(ROUTES.home);
  }

  if (user.role === "provider") {
    return <WorkerDashboard user={user} onLogOut={handleLogOut} />;
  }
  if (user.role === "admin") {
    return <AdminHome user={user} onLogOut={handleLogOut} />;
  }
  return <CustomerDashboard user={user} onLogOut={handleLogOut} />;
}

function ProfileSkeleton() {
  const { m } = useI18n();
  return (
    <div aria-busy className="space-y-6 motion-safe:animate-pulse">
      <span className="sr-only">{m.profile.loading}</span>
      <div className="h-52 rounded-3xl bg-stone-200" />
      <div className="h-56 rounded-3xl bg-stone-100" />
    </div>
  );
}
