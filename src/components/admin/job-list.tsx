"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { SelectInput } from "@/components/forms/controls";
import { JobStatusBadge } from "@/components/jobs/job-card";
import { formatBudget } from "@/components/jobs/labels";
import { workFieldName } from "@/components/profile/labels";
import { adminJobHref } from "@/constants/routes";
import { WORK_FIELDS } from "@/constants/work-fields";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import Link from "@/i18n/navigation";
import { districtName } from "@/i18n/places";
import { listJobs } from "@/services/admin";
import type { JobStatus } from "@/types/job";
import {
  AdminHeading,
  AdminLoad,
  EmptyList,
  Pager,
  SearchBox,
  adminList,
} from "./admin-parts";

/** Groups of statuses the API knows, then each status. */
const GROUPS = ["unbooked", "booked", "finished"] as const;
const STATUSES: JobStatus[] = [
  "open",
  "applications_received",
  "awaiting_confirmation",
  "assigned",
  "scheduled",
  "in_progress",
  "awaiting_inspection",
  "revision_requested",
  "disputed",
  "completed",
  "cancelled",
];

/** /admin/jobs: every job. ?status= chooses what it starts with. */
export function JobList() {
  const params = useSearchParams();
  const status = params.get("status") ?? "";
  const known = [...GROUPS, ...STATUSES].some((s) => s === status);
  return (
    <JobListView key={params.toString()} firstStatus={known ? status : ""} />
  );
}

function JobListView({ firstStatus }: { firstStatus: string }) {
  const [status, setStatus] = useState(firstStatus);
  const [category, setCategory] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const { result, reload } = useApi(() =>
    listJobs({ status, category, q }, page),
  );
  const i18n = useI18n();
  const { m, L, t, f } = i18n;
  const x = m.admin.jobs;

  /** Applies a filter and starts again from the first page. */
  function change(apply: () => void) {
    apply();
    setPage(0);
    reload();
  }

  return (
    <div className="space-y-6">
      <AdminHeading title={x.title} intro={x.intro} />
      <SearchBox
        label={x.searchLabel}
        onSearch={(next) => change(() => setQ(next))}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectInput
          label={L((m) => m.admin.jobs.statusLabel, undefined, "start")}
          placeholder={x.all}
          value={status}
          onChange={(next) => change(() => setStatus(next))}
          options={[
            ...GROUPS.map((value) => ({ value, label: x[value] })),
            ...STATUSES.map((value) => ({
              value,
              label: m.labels.status[value],
            })),
          ]}
        />
        <SelectInput
          label={L((m) => m.admin.jobs.categoryLabel, undefined, "start")}
          placeholder={x.anyCategory}
          value={category}
          onChange={(next) => change(() => setCategory(next))}
          options={WORK_FIELDS.map((w) => ({
            value: w.slug,
            label: m.workFields[w.slug],
          }))}
        />
      </div>
      <AdminLoad result={result} reload={reload}>
        {(jobs) =>
          jobs.content.length === 0 ? (
            <EmptyList filtered />
          ) : (
            <>
              <ul className={adminList}>
                {jobs.content.map((job) => (
                  <li key={job.id}>
                    <Link
                      href={adminJobHref(job.id)}
                      className="flex items-center gap-4 p-5 transition-colors hover:bg-stone-50 sm:px-8"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-stone-900">
                          <span className="font-normal text-stone-500">
                            #{job.id}
                          </span>{" "}
                          {job.title}
                        </span>
                        <span className="block truncate text-sm text-stone-500">
                          {t(
                            (m) =>
                              job.workerName
                                ? m.admin.jobs.rowWorker
                                : m.admin.jobs.row,
                            {
                              customer: job.customerName,
                              worker: job.workerName ?? "",
                              district: districtName(m, job.district),
                              date: f.date(job.postedAt),
                            },
                          )}
                        </span>
                        <span className="block truncate text-sm text-stone-500">
                          {workFieldName(m, job.category)} ·{" "}
                          {job.price !== null
                            ? f.lkr(job.price)
                            : formatBudget(job.budget, i18n)}
                        </span>
                        <span className="mt-2 block sm:hidden">
                          <JobStatusBadge status={job.status} />
                        </span>
                      </span>
                      <span className="hidden sm:block">
                        <JobStatusBadge status={job.status} />
                      </span>
                      <ChevronRight
                        className="size-5 shrink-0 text-stone-500"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <Pager
                page={jobs}
                onPage={(next) => {
                  setPage(next);
                  reload();
                }}
              />
            </>
          )
        }
      </AdminLoad>
    </div>
  );
}
