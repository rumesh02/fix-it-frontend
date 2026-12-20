"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import {
  BadgeCheck,
  Clock,
  FileWarning,
  LogOut,
  Mail,
  Phone,
  ShieldX,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import type { VerificationStatus } from "@/types/profile";
import { initials } from "./labels";

/** A user-uploaded picture from the API (served as is, not resized by Next). */
export function Avatar({
  name,
  photoUrl,
  className,
}: {
  name: string;
  photoUrl?: string | null;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-brand-600 text-2xl font-bold text-white",
        className,
      )}
    >
      {photoUrl ? (
        <Image
          src={photoUrl}
          alt=""
          fill
          unoptimized
          className="object-cover"
        />
      ) : (
        initials(name) || <UserRound className="size-9" aria-hidden />
      )}
    </span>
  );
}

/** The dark card at the top of the profile page. */
export function ProfileHeader({
  roleLabel,
  name,
  email,
  phone,
  photoUrl,
  onLogOut,
  actions,
}: {
  roleLabel: string;
  name: string;
  email: string;
  phone?: string | null;
  photoUrl?: string | null;
  onLogOut: () => void;
  actions?: ReactNode;
}) {
  const { L } = useI18n();
  return (
    <div className="relative isolate overflow-hidden rounded-3xl bg-stone-950 p-6 text-white sm:p-10">
      <div
        aria-hidden
        className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-brand-600/40 blur-3xl"
      />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <Avatar name={name} photoUrl={photoUrl} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold tracking-wide text-brand-300 uppercase">
            {roleLabel}
          </p>
          <h1 className="mt-1 truncate text-3xl font-bold tracking-tight sm:text-4xl">
            {name}
          </h1>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-white/75">
            <li className="flex items-center gap-2">
              <Mail className="size-4" aria-hidden />
              {email}
            </li>
            {phone && (
              <li className="flex items-center gap-2">
                <Phone className="size-4" aria-hidden />
                {phone}
              </li>
            )}
          </ul>
        </div>
        <div className="flex flex-wrap gap-3 self-start sm:flex-col sm:self-center">
          {actions}
          <Button variant="outline-light" onClick={onLogOut}>
            <LogOut aria-hidden />
            {L((m) => m.common.logOut)}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** A white card with a heading and an optional action beside it. */
export function SectionCard({
  title,
  action,
  children,
  className,
}: {
  title: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold tracking-tight text-stone-900">
          {title}
        </h2>
        {action}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

/** Label/value rows. Rows with no value are left out. */
export function DetailList({
  rows,
}: {
  rows: { label: string; value: ReactNode }[];
}) {
  return (
    <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {rows
        .filter(
          (row) =>
            row.value !== null && row.value !== undefined && row.value !== "",
        )
        .map((row) => (
          <div key={row.label} className="min-w-0">
            <dt className="text-sm font-medium text-stone-500">{row.label}</dt>
            <dd className="mt-1 break-words text-[15px] text-stone-900">
              {row.value}
            </dd>
          </div>
        ))}
    </dl>
  );
}

const STATUS_STYLE: Record<
  VerificationStatus,
  { icon: typeof Clock; className: string }
> = {
  not_submitted: {
    icon: FileWarning,
    className: "bg-amber-50 text-amber-800 ring-amber-200",
  },
  pending: {
    icon: Clock,
    className: "bg-amber-50 text-amber-800 ring-amber-200",
  },
  verified: {
    icon: BadgeCheck,
    className: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  },
  rejected: { icon: ShieldX, className: "bg-red-50 text-red-800 ring-red-200" },
  needs_more_info: {
    icon: FileWarning,
    className: "bg-amber-50 text-amber-800 ring-amber-200",
  },
};

export function StatusBadge({ status }: { status: VerificationStatus }) {
  const { L } = useI18n();
  const { icon: Icon, className } = STATUS_STYLE[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ring-1",
        className,
      )}
    >
      <Icon className="size-4" aria-hidden />
      {L((m) => m.labels.verification[status])}
    </span>
  );
}

export function LoadFailed({ onRetry }: { onRetry: () => void }) {
  const { m, L } = useI18n();
  return (
    <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
      <p className="text-stone-700">{m.labels.loadFailed}</p>
      <Button variant="outline" className="mt-4" onClick={onRetry}>
        {L((m) => m.common.tryAgain)}
      </Button>
    </div>
  );
}

export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "h-48 rounded-3xl bg-stone-100 motion-safe:animate-pulse",
        className,
      )}
    />
  );
}
