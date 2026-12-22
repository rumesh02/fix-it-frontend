"use client";

import {
  ArrowRight,
  Compass,
  Gavel,
  ShieldCheck,
  UserRoundX,
  type LucideIcon,
} from "lucide-react";
import { SectionCard } from "@/components/profile/parts";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import Link from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { getDashboard } from "@/services/admin";
import type { Dashboard } from "@/types/admin";
import { AdminHeading, AdminLoad, AuditEntries } from "./admin-parts";
import { ActivityChart, BarList } from "./charts";

/** /admin: what is waiting for an admin, and the platform in numbers. */
export function AdminDashboard() {
  const { result, reload } = useApi(getDashboard);
  const { m } = useI18n();
  return (
    <div className="space-y-6">
      <AdminHeading
        title={m.admin.dashboard.title}
        intro={m.admin.dashboard.intro}
      />
      <AdminLoad result={result} reload={reload} skeleton="h-[32rem]">
        {(data) => <DashboardView data={data} />}
      </AdminLoad>
    </div>
  );
}

type WaitingKey = keyof Dashboard["waiting"];

const WAITING: { key: WaitingKey; icon: LucideIcon; href: string }[] = [
  {
    key: "verifications",
    icon: ShieldCheck,
    href: ROUTES.adminVerifications,
  },
  { key: "disputes", icon: Gavel, href: ROUTES.adminDisputes },
  { key: "coordination", icon: Compass, href: ROUTES.adminCoordination },
  {
    key: "suspendedWithJobs",
    icon: UserRoundX,
    href: `${ROUTES.adminUsers}?status=suspended`,
  },
];

function DashboardView({ data }: { data: Dashboard }) {
  const { m, L, t, f } = useI18n();
  const x = m.admin.dashboard;
  const now = data.now;
  const totals = [
    {
      label: x.customers,
      value: now.customers,
      href: `${ROUTES.adminUsers}?role=customer`,
    },
    {
      label: x.workers,
      value: now.workers,
      note: t((m) => m.admin.dashboard.verifiedOf, {
        count: f.number(now.verifiedWorkers),
      }),
      href: `${ROUTES.adminUsers}?role=provider`,
    },
    {
      label: x.openJobs,
      value: now.openJobs,
      href: `${ROUTES.adminJobs}?status=unbooked`,
    },
    {
      label: x.bookedJobs,
      value: now.bookedJobs,
      href: `${ROUTES.adminJobs}?status=booked`,
    },
    {
      label: x.completedJobs,
      value: now.completedJobs,
      href: `${ROUTES.adminJobs}?status=completed`,
    },
    {
      label: x.suspended,
      value: now.suspended,
      href: `${ROUTES.adminUsers}?status=suspended`,
    },
  ];
  return (
    <>
      <section aria-labelledby="waiting">
        <h2 id="waiting" className="text-xl font-bold tracking-tight text-stone-900">
          {x.waiting}
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WAITING.map(({ key, icon: Icon, href }) => {
            const count = data.waiting[key];
            return (
              <li key={key}>
                <Link
                  href={href}
                  className={cn(
                    "flex h-full items-center gap-4 rounded-3xl bg-white p-5 ring-1 transition hover:ring-brand-300",
                    count > 0 ? "ring-brand-300" : "ring-stone-200",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-12 shrink-0 place-items-center rounded-2xl ring-1",
                      count > 0
                        ? "bg-brand-50 text-brand-600 ring-brand-100"
                        : "bg-stone-50 text-stone-500 ring-stone-200",
                    )}
                  >
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-3xl font-bold tracking-tight text-stone-900">
                      {f.number(count)}
                    </span>
                    <span className="block text-sm text-stone-600">
                      {x[key]}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <SectionCard title={x.now}>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {totals.map((total) => (
            <li key={total.label}>
              <Link href={total.href} className="group block">
                <span className="block text-3xl font-bold tracking-tight text-stone-900 group-hover:text-brand-700">
                  {f.number(total.value)}
                </span>
                <span className="block text-sm text-stone-600">
                  {total.label}
                </span>
                {total.note && (
                  <span className="block text-sm text-stone-500">
                    {total.note}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard title={x.chartTitle}>
        <ActivityChart points={data.days} />
      </SectionCard>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <SectionCard title={x.statusTitle}>
          {data.jobsByStatus.length === 0 ? (
            <p className="text-stone-600">{x.noJobs}</p>
          ) : (
            <BarList
              rows={data.jobsByStatus.map(({ code, count }) => ({
                key: code,
                label: m.labels.status[code],
                value: count,
                href: `${ROUTES.adminJobs}?status=${code}`,
              }))}
            />
          )}
        </SectionCard>
        <SectionCard title={x.latest}>
          <AuditEntries items={data.latest} />
          <ButtonLink
            href={ROUTES.adminAudit}
            variant="outline"
            className="mt-5"
          >
            {L((m) => m.admin.dashboard.seeAll)}
            <ArrowRight aria-hidden />
          </ButtonLink>
        </SectionCard>
      </div>
    </>
  );
}
