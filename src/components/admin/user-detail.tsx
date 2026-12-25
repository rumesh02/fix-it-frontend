"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { ChevronRight, UserRoundCheck, UserRoundX } from "lucide-react";
import { Busy, FormAlert } from "@/components/forms/controls";
import { JobStatusBadge } from "@/components/jobs/job-card";
import {
  Avatar,
  DetailList,
  SectionCard,
  StatusBadge,
} from "@/components/profile/parts";
import { formatStars } from "@/components/reviews/stars";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  ROUTES,
  adminJobHref,
  adminWorkerHref,
  workerHref,
} from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import Link from "@/i18n/navigation";
import { districtName } from "@/i18n/places";
import {
  ADMIN_LIMITS,
  getUser,
  reactivateUser,
  suspendUser,
} from "@/services/admin";
import type { AdminUserDetail } from "@/types/admin";
import {
  AdminLoad,
  AuditEntries,
  BackButton,
  ReasonForm,
  useAction,
} from "./admin-parts";
import { SuspendedBadge } from "./user-list";

/** /admin/users/[id]: an account, what it has done, and suspending or reactivating it. */
export function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const { result, reload, set } = useApi(() => getUser(id), !!id);
  const { m, L } = useI18n();
  return (
    <div className="space-y-6">
      <BackButton href={ROUTES.adminUsers}>
        {L((m) => m.admin.user.back)}
      </BackButton>
      <AdminLoad
        result={result}
        reload={reload}
        noSuch={m.admin.user.noSuch}
        skeleton="h-[32rem]"
      >
        {(user) => <UserView user={user} onChange={set} />}
      </AdminLoad>
    </div>
  );
}

function UserView({
  user: u,
  onChange,
}: {
  user: AdminUserDetail;
  onChange: (user: AdminUserDetail) => void;
}) {
  const { m, L, t, p, f } = useI18n();
  const x = m.admin.user;
  const isWorker = u.role === "provider";
  const a = u.activity;
  const activity = [
    { label: isWorker ? x.quoted : x.posted, value: a.posted },
    { label: x.booked, value: a.booked },
    { label: x.completed, value: a.completed },
    { label: x.cancelled, value: a.cancelled },
    { label: x.disputes, value: a.disputes },
  ];
  return (
    <>
      <div className="flex flex-col gap-5 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:flex-row sm:items-center sm:p-8">
        <Avatar name={u.name} photoUrl={u.photoUrl} />
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold tracking-tight break-words text-stone-900 sm:text-3xl">
            {u.name}
          </h1>
          <p className="mt-1 break-words text-stone-600">
            {[m.profile.roles[u.role], u.email, u.phone]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!u.active && <SuspendedBadge />}
          {u.verificationStatus && <StatusBadge status={u.verificationStatus} />}
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-5">
        <div className="min-w-0 space-y-6 lg:col-span-3">
          <SectionCard title={x.details}>
            <DetailList
              rows={[
                { label: x.number, value: `#${u.id}` },
                { label: x.joined, value: f.date(u.createdAt) },
                {
                  label: x.kind,
                  value: [
                    m.profile.roles[u.role],
                    u.providerType && x[u.providerType],
                  ]
                    .filter(Boolean)
                    .join(", "),
                },
                {
                  label: x.district,
                  value: u.district && districtName(m, u.district),
                },
                {
                  label: x.rating,
                  value:
                    isWorker &&
                    (u.rating && u.rating.count > 0
                      ? t((m) => m.admin.user.ratingOf, {
                          average: formatStars(u.rating.average),
                          count: p((m) => m.reviews.count, u.rating.count),
                        })
                      : x.noRating),
                },
              ].filter((row) => row.value !== false)}
            />
            {isWorker && (
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={adminWorkerHref(u.id)} variant="outline">
                  {L((m) => m.admin.user.openVerification)}
                </ButtonLink>
                {u.active && (
                  <ButtonLink href={workerHref(u.id)} variant="outline">
                    {L((m) => m.admin.user.publicProfile)}
                  </ButtonLink>
                )}
              </div>
            )}
          </SectionCard>

          {u.role !== "admin" && (
            <SectionCard title={x.activity}>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
                {activity.map(({ label, value }) => (
                  <div key={label} className="flex flex-col-reverse justify-end">
                    <dt className="text-sm text-stone-600">{label}</dt>
                    <dd className="text-2xl font-bold tracking-tight text-stone-900">
                      {f.number(value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </SectionCard>
          )}

          {u.bookedJobs.length > 0 && (
            <SectionCard title={x.bookedJobs}>
              {!u.active && (
                <p className="mb-4 rounded-2xl bg-amber-50 p-4 text-[15px] text-amber-900 ring-1 ring-amber-200">
                  {x.decideEach}
                </p>
              )}
              <ul className="divide-y divide-stone-100">
                {u.bookedJobs.map((job) => (
                  <li key={job.id}>
                    <Link
                      href={adminJobHref(job.id)}
                      className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl py-3 transition-colors hover:bg-stone-50"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold break-words text-stone-900">
                          {job.title}
                        </span>
                        <span className="block text-sm text-stone-500">
                          {t((m) => m.admin.user.with, { name: job.with })} ·{" "}
                          {f.date(job.bookedAt)}
                        </span>
                      </span>
                      <JobStatusBadge status={job.status} />
                      <ChevronRight
                        className="size-5 text-stone-500"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </SectionCard>
          )}
        </div>

        <div className="min-w-0 space-y-6 lg:col-span-2">
          <AccountAccess user={u} onChange={onChange} />
          <SectionCard title={m.admin.shared.history}>
            <AuditEntries items={u.history} />
          </SectionCard>
        </div>
      </div>
    </>
  );
}

function AccountAccess({
  user,
  onChange,
}: {
  user: AdminUserDetail;
  onChange: (user: AdminUserDetail) => void;
}) {
  const [open, setOpen] = useState(false);
  const { busy, problem, run } = useAction();
  const { m, L, t, f } = useI18n();
  const x = m.admin.user;

  if (!user.active) {
    return (
      <SectionCard
        title={t((m) => m.admin.user.suspendedTitle, {
          date: f.date(user.suspendedAt ?? user.createdAt),
        })}
      >
        {user.suspendReason && (
          <p className="text-[15px] break-words whitespace-pre-line text-stone-800">
            {user.suspendReason}
          </p>
        )}
        <p className="mt-3 text-[15px] text-stone-600">{x.reactivateText}</p>
        {problem && (
          <div className="mt-4">
            <FormAlert>{problem}</FormAlert>
          </div>
        )}
        <Button
          className="mt-5 w-full"
          disabled={!!busy}
          onClick={() =>
            run("reactivate", async () => onChange(await reactivateUser(user.id)))
          }
        >
          {busy ? (
            <Busy>{L((m) => m.common.saving)}</Busy>
          ) : (
            <>
              <UserRoundCheck aria-hidden />
              {L((m) => m.admin.user.reactivate)}
            </>
          )}
        </Button>
      </SectionCard>
    );
  }
  if (!user.canSuspend) {
    return (
      <SectionCard title={x.suspendTitle}>
        <p className="text-[15px] text-stone-600">{x.yours}</p>
      </SectionCard>
    );
  }
  return (
    <SectionCard title={x.suspendTitle}>
      <p className="text-[15px] text-stone-700">
        {user.role === "customer"
          ? x.suspendCustomer
          : user.role === "provider"
            ? x.suspendWorker
            : x.suspendAdmin}
      </p>
      <div className="mt-5">
        {open ? (
          <ReasonForm
            label={L((m) => m.admin.user.suspendReason, undefined, "start")}
            hint={x.suspendReasonHint}
            min={ADMIN_LIMITS.reasonMin}
            max={ADMIN_LIMITS.reasonMax}
            submitLabel={L((m) => m.admin.user.suspend)}
            onSubmit={async (reason) => {
              onChange(await suspendUser(user.id, reason));
              setOpen(false);
            }}
            onCancel={() => setOpen(false)}
          />
        ) : (
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setOpen(true)}
          >
            <UserRoundX aria-hidden />
            {L((m) => m.admin.user.suspend)}
          </Button>
        )}
      </div>
    </SectionCard>
  );
}
