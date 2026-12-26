"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Ban, Gavel } from "lucide-react";
import { CoordinationCard } from "@/components/coordination/coordination-card";
import { JobStatusBadge } from "@/components/jobs/job-card";
import { formatBudget } from "@/components/jobs/labels";
import { workFieldName } from "@/components/profile/labels";
import { DetailList, SectionCard } from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  ROUTES,
  adminUserHref,
  compareQuotationsHref,
  jobHref,
  progressHref,
  reviewHref,
} from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import Link from "@/i18n/navigation";
import { districtName } from "@/i18n/places";
import { ADMIN_LIMITS, cancelJobAsAdmin, getAdminJob } from "@/services/admin";
import type { AdminJobDetail, AdminJobPerson } from "@/types/admin";
import { AdminLoad, AuditEntries, BackButton, ReasonForm } from "./admin-parts";
import { SuspendedBadge } from "./user-list";

/** /admin/jobs/[id]: who is on a job, its coordination, and cancelling it. */
export function JobAdmin() {
  const { id } = useParams<{ id: string }>();
  const { result, reload, set } = useApi(() => getAdminJob(id), !!id);
  const { m, L } = useI18n();
  return (
    <div className="space-y-6">
      <BackButton href={ROUTES.adminJobs}>
        {L((m) => m.admin.job.back)}
      </BackButton>
      <AdminLoad
        result={result}
        reload={reload}
        noSuch={m.admin.job.noSuch}
        skeleton="h-[32rem]"
      >
        {(data) => <JobAdminView data={data} onChange={set} />}
      </AdminLoad>
    </div>
  );
}

function JobAdminView({
  data,
  onChange,
}: {
  data: AdminJobDetail;
  onChange: (data: AdminJobDetail) => void;
}) {
  const i18n = useI18n();
  const { m, L, t, f } = i18n;
  const x = m.admin.job;
  const { job } = data;
  return (
    <>
      <header className="rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
        <JobStatusBadge status={job.status} />
        <h1 className="mt-3 text-2xl font-bold tracking-tight break-words text-stone-900 sm:text-3xl">
          {job.title}
        </h1>
        <p className="mt-2 text-stone-600">
          {t((m) => m.admin.job.number, {
            id: job.id,
            date: f.date(job.postedAt),
          })}
        </p>
        {job.status === "cancelled" && job.cancelledAt && (
          <p className="mt-3 text-[15px] break-words text-stone-700">
            {t(
              (m) =>
                job.cancelledBy === "admin"
                  ? m.jobs.detail.fixitCancelledOn
                  : m.admin.job.customerCancelledOn,
              { date: f.date(job.cancelledAt) },
            )}
            {job.cancelReason &&
              ` ${t((m) => m.jobs.detail.reason, { reason: job.cancelReason })}`}
          </p>
        )}
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-5">
        <div className="min-w-0 space-y-6 lg:col-span-3">
          <SectionCard title={x.people}>
            <ul className="grid gap-4 sm:grid-cols-2">
              <li>
                <PersonCard label={x.customer} person={data.customer} />
              </li>
              <li>
                {data.worker ? (
                  <PersonCard label={x.worker} person={data.worker} />
                ) : (
                  <div className="h-full rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
                    <p className="text-sm font-medium text-stone-500">
                      {x.worker}
                    </p>
                    <p className="mt-1 text-[15px] text-stone-700">
                      {x.noWorker}
                    </p>
                  </div>
                )}
              </li>
            </ul>
          </SectionCard>
          <CoordinationCard jobId={job.id} you="admin" version={job.status} />
          <SectionCard title={x.look}>
            <DetailList
              rows={[
                { label: x.type, value: workFieldName(m, job.category) },
                {
                  label: x.place,
                  value: `${job.city}, ${districtName(m, job.district)}`,
                },
                { label: x.budget, value: formatBudget(job.budget, i18n) },
                {
                  label: x.price,
                  value:
                    data.price !== null ? f.lkr(data.price) : x.notAgreed,
                },
                { label: x.workers, value: f.number(job.workersNeeded) },
              ]}
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={jobHref(job.id)} variant="outline">
                {L((m) => m.admin.job.posting)}
              </ButtonLink>
              <ButtonLink href={compareQuotationsHref(job.id)} variant="outline">
                {L((m) => m.admin.job.quotations, {
                  count: job.quotationCount ?? 0,
                })}
              </ButtonLink>
              {data.worker && (
                <ButtonLink href={progressHref(job.id)} variant="outline">
                  {L((m) => m.admin.job.progress)}
                </ButtonLink>
              )}
              {job.status === "completed" && (
                <ButtonLink href={reviewHref(job.id)} variant="outline">
                  {L((m) => m.admin.job.review)}
                </ButtonLink>
              )}
            </div>
          </SectionCard>
        </div>

        <div className="min-w-0 space-y-6 lg:col-span-2">
          <CancelCard data={data} onChange={onChange} />
          <SectionCard title={m.admin.shared.history}>
            <AuditEntries items={data.history} />
          </SectionCard>
        </div>
      </div>
    </>
  );
}

function PersonCard({
  label,
  person,
}: {
  label: string;
  person: AdminJobPerson;
}) {
  return (
    <Link
      href={adminUserHref(person.id)}
      className="block h-full rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200 transition hover:ring-brand-300"
    >
      <span className="block text-sm font-medium text-stone-500">{label}</span>
      {/* Anywhere: a long email address must not make the card, and so the page, wider than a phone. */}
      <span className="mt-1 block font-semibold wrap-anywhere text-stone-900">
        {person.name}
      </span>
      <span className="block text-sm wrap-anywhere text-stone-600">
        {person.email}
      </span>
      {person.phone && (
        <span className="block text-sm text-stone-600">{person.phone}</span>
      )}
      {!person.active && (
        <span className="mt-2 block">
          <SuspendedBadge />
        </span>
      )}
    </Link>
  );
}

function CancelCard({
  data,
  onChange,
}: {
  data: AdminJobDetail;
  onChange: (data: AdminJobDetail) => void;
}) {
  const [open, setOpen] = useState(false);
  const { m, L } = useI18n();
  const x = m.admin.job;
  const jobId = data.job.id;
  if (data.openDisputeId !== null) {
    return (
      <SectionCard title={m.work.page.disputeOpen}>
        <p className="text-[15px] text-stone-700">{x.disputed}</p>
        <ButtonLink href={progressHref(jobId)} className="mt-5 w-full">
          <Gavel aria-hidden />
          {L((m) => m.admin.job.openDispute)}
        </ButtonLink>
      </SectionCard>
    );
  }
  if (!data.canCancel) return null;
  return (
    <SectionCard title={x.cancelTitle}>
      <p className="text-[15px] text-stone-700">{x.cancelText}</p>
      <div className="mt-5">
        {open ? (
          <ReasonForm
            label={L((m) => m.admin.job.cancelReason, undefined, "start")}
            hint={x.cancelReasonHint}
            min={ADMIN_LIMITS.reasonMin}
            max={ADMIN_LIMITS.cancelReasonMax}
            submitLabel={L((m) => m.admin.job.cancel)}
            onSubmit={async (reason) =>
              onChange(await cancelJobAsAdmin(jobId, reason))
            }
            onCancel={() => setOpen(false)}
          />
        ) : (
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setOpen(true)}
          >
            <Ban aria-hidden />
            {L((m) => m.admin.job.cancel)}
          </Button>
        )}
      </div>
    </SectionCard>
  );
}
