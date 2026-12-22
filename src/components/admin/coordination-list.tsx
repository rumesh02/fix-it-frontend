"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { JobStatusBadge } from "@/components/jobs/job-card";
import { workFieldName } from "@/components/profile/labels";
import { adminJobHref } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import Link from "@/i18n/navigation";
import {
  listCoordination,
  type CoordinationFilter,
} from "@/services/coordination";
import {
  AdminHeading,
  AdminLoad,
  EmptyList,
  FilterChips,
  Pager,
  adminList,
} from "./admin-parts";

const FILTERS: CoordinationFilter[] = ["new", "active", "mine", "closed"];

/** /admin/coordination: customers' requests for a coordinator, longest waiting first, and the jobs that have one. */
export function CoordinationList() {
  const [show, setShow] = useState<CoordinationFilter>("new");
  const [page, setPage] = useState(0);
  const { result, reload } = useApi(() => listCoordination(show, page));
  const { m, L, t, p, f } = useI18n();
  const x = m.admin.coordination;
  return (
    <div className="space-y-6">
      <AdminHeading title={x.title} intro={x.intro} />
      <FilterChips
        legend={m.admin.shared.show}
        name="show"
        value={show}
        options={FILTERS.map((value) => ({
          value,
          label: L((m) => m.admin.coordination[value]),
        }))}
        onChange={(next) => {
          setShow(next);
          setPage(0);
          reload();
        }}
      />
      <AdminLoad result={result} reload={reload}>
        {(requests) =>
          requests.content.length === 0 ? (
            <EmptyList />
          ) : (
            <>
              <ul className={adminList}>
                {requests.content.map((request) => (
                  <li key={request.id}>
                    <Link
                      href={adminJobHref(request.jobId)}
                      className="flex items-center gap-4 p-5 transition-colors hover:bg-stone-50 sm:px-8"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-stone-900">
                          {request.jobTitle}
                        </span>
                        <span className="block text-sm text-stone-500">
                          {t((m) => m.admin.coordination.row, {
                            customer: request.customerName,
                            date: f.date(request.requestedAt),
                          })}
                        </span>
                        <span className="block text-sm text-stone-500">
                          {[
                            workFieldName(m, request.category),
                            request.budgetMax !== null &&
                              t((m) => m.admin.coordination.upTo, {
                                amount: f.lkr(request.budgetMax),
                              }),
                            p(
                              (m) => m.admin.coordination.workers,
                              request.workersNeeded,
                            ),
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                        {request.note && (
                          <span className="mt-2 line-clamp-2 text-[15px] break-words text-stone-700">
                            {request.note}
                          </span>
                        )}
                        {request.coordinatorName && (
                          <span className="mt-1 block text-sm font-medium text-stone-700">
                            {t((m) => m.admin.coordination.coordinator, {
                              name: request.coordinatorName,
                            })}
                          </span>
                        )}
                        <span className="mt-2 block sm:hidden">
                          <JobStatusBadge status={request.jobStatus} />
                        </span>
                      </span>
                      <span className="hidden sm:block">
                        <JobStatusBadge status={request.jobStatus} />
                      </span>
                      <ChevronRight
                        className="size-5 shrink-0 text-stone-400"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <Pager
                page={requests}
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
