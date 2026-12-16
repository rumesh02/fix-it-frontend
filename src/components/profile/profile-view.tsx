"use client";

import { useRouter } from "next/navigation";
import { Clock, LogOut, Mail, Phone, Sparkles, UserRound } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useSession } from "@/hooks/use-session";
import { logOut } from "@/services/auth";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

/** The logged-in user's profile. A placeholder until profile features are built. */
export function ProfileView() {
  const user = useSession();
  const router = useRouter();

  if (user === undefined) return <ProfileSkeleton />;

  if (user === null) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-white px-6 py-16 text-center ring-1 ring-stone-200">
        <span className="grid size-16 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
          <UserRound className="size-8" aria-hidden />
        </span>
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900">
          You&apos;re not logged in
        </h1>
        <p className="mt-2 max-w-sm text-stone-600">
          Log in to see your profile, or create a free account.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={ROUTES.login} size="lg">
            Log in
          </ButtonLink>
          <ButtonLink href={ROUTES.register} size="lg" variant="outline">
            Create an account
          </ButtonLink>
        </div>
      </div>
    );
  }

  const isProvider = user.role === "provider";

  async function handleLogOut() {
    await logOut();
    router.push(ROUTES.home);
  }

  return (
    <div className="space-y-6">
      <div className="relative isolate overflow-hidden rounded-3xl bg-stone-950 p-6 text-white sm:p-10">
        <div
          aria-hidden
          className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-brand-600/40 blur-3xl"
        />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <span className="grid size-20 shrink-0 place-items-center rounded-2xl bg-brand-600 text-2xl font-bold">
            {initials(user.name) || <UserRound className="size-9" aria-hidden />}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold tracking-wide text-brand-300 uppercase">
              {isProvider ? "Professional" : "Customer"}
            </p>
            <h1 className="mt-1 truncate text-3xl font-bold tracking-tight sm:text-4xl">
              {user.name}
            </h1>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-white/75">
              <li className="flex items-center gap-2">
                <Mail className="size-4" aria-hidden />
                {user.email}
              </li>
              {user.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="size-4" aria-hidden />
                  {user.phone}
                </li>
              )}
            </ul>
          </div>
          <Button
            variant="outline-light"
            onClick={handleLogOut}
            className="self-start sm:self-center"
          >
            <LogOut aria-hidden />
            Log out
          </Button>
        </div>
      </div>

      {isProvider && (
        <p className="flex items-start gap-3 rounded-2xl bg-amber-50 p-5 text-amber-900 ring-1 ring-amber-200">
          <Clock className="mt-0.5 size-5 shrink-0" aria-hidden />
          <span>
            <span className="block font-semibold">We&apos;re checking your documents</span>
            This usually takes 1–2 working days. We&apos;ll let you know when
            you can start sending quotations.
          </span>
        </p>
      )}

      <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-stone-200 px-6 py-16 text-center">
        <Sparkles className="size-8 text-brand-500" aria-hidden />
        <h2 className="mt-4 text-xl font-bold text-stone-900">
          Your profile is on its way
        </h2>
        <p className="mt-2 max-w-sm text-stone-600">
          {isProvider
            ? "Soon you'll see jobs near you, your quotations and reviews here."
            : "Soon you'll see your jobs, quotations and messages here."}
        </p>
      </div>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div aria-busy className="space-y-6 motion-safe:animate-pulse">
      <span className="sr-only">Loading your profile…</span>
      <div className="h-52 rounded-3xl bg-stone-200" />
      <div className="h-56 rounded-3xl bg-stone-100" />
    </div>
  );
}
