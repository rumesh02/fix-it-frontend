"use client";

import Link from "@/i18n/navigation";
import { useState } from "react";
import { ChevronRight, Inbox } from "lucide-react";
import { ChipToggle } from "@/components/forms/controls";
import { JobStatusBadge } from "@/components/jobs/job-card";
import { CardSkeleton, LoadFailed } from "@/components/profile/parts";
import { outcomeLabel } from "@/components/work/timeline";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES, progressHref } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { ApiError } from "@/lib/api";
import { listDisputes } from "@/services/work";

const FILTERS = ["open", "resolved"] as const;

/** /admin/disputes: open disputes, longest waiting first, and settled ones. */
export function DisputeList() {
  const [status, setStatus] = useState<"open" | "resolved">("open");
  const [page, setPage] = useState(0);
  const { result, reload } = useApi(() => listDisputes(status, page));
  const { m, L, t, f } = useI18n();
  const x = m.admin.disputes;

  function choose(next: "open" | "resolved") {
    setStatus(next);
    setPage(0);
    reload();
  }

  return (
    <div className="space-y-6">
      <div>
        <ButtonLink href={ROUTES.profile} variant="outline">
          {L((m) => m.admin.myProfile)}
        </ButtonLink>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          {x.title}
        </h1>
        <p className="mt-2 text-lg text-stone-600">{x.intro}</p>
      </div>

      <fieldset>
        <legend className="sr-only">{x.showLegend}</legend>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((value) => (
            <ChipToggle
              key={value}
              type="radio"
              name="status"
              label={L((m) => (value === "open" ? m.admin.disputes.open : m.admin.disputes.settled))}
              checked={status === value}
              onChange={() => choose(value)}
            />
          ))}
        </div>
      </fieldset>

      {result.state === "loading" && <CardSkeleton className="h-64" />}
      {result.state === "failed" &&
        (result.error instanceof ApiError &&
        [401, 403].includes(result.error.status) ? (
          <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
            <p className="text-stone-700">{m.admin.teamOnly}</p>
          </div>
        ) : (
          <LoadFailed onRetry={reload} />
        ))}
      {result.state === "ready" &&
        (result.data.content.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-stone-300 bg-white/60 px-6 py-16 text-center">
            <Inbox className="size-8 text-brand-600" aria-hidden />
            <p className="mt-4 text-lg font-semibold text-stone-900">
              {status === "open" ? x.noneOpen : x.nothing}
            </p>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-stone-100 overflow-hidden rounded-3xl bg-white ring-1 ring-stone-200">
              {result.data.content.map((d) => (
                <li key={d.id}>
                  <Link
                    href={progressHref(d.jobId)}
                    className="flex items-center gap-4 p-5 transition-colors hover:bg-stone-50 sm:px-8"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-stone-900">
                        {d.jobTitle}
                      </span>
                      <span className="block truncate text-sm text-stone-500">
                        {t((m) => m.admin.disputes.row, {
                          customer: d.customerName,
                          worker: d.workerName,
                          name: d.openedBy.name,
                          date: f.date(d.openedAt),
                        })}
                        {d.outcome && ` · ${outcomeLabel(m, d.outcome).toLowerCase()}`}
                      </span>
                    </span>
                    <span className="hidden sm:block">
                      <JobStatusBadge status={d.jobStatus} />
                    </span>
                    <ChevronRight
                      className="size-5 text-stone-500"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
            {result.data.totalPages > 1 && (
              <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  disabled={result.data.first}
                  onClick={() => {
                    setPage(page - 1);
                    reload();
                  }}
                >
                  {L((m) => m.common.previous)}
                </Button>
                <span className="text-sm text-stone-600">
                  {t((m) => m.common.pageOf, {
                    page: result.data.page + 1,
                    total: result.data.totalPages,
                  })}
                </span>
                <Button
                  variant="outline"
                  disabled={result.data.last}
                  onClick={() => {
                    setPage(page + 1);
                    reload();
                  }}
                >
                  {L((m) => m.common.next)}
                </Button>
              </div>
            )}
          </>
        ))}
    </div>
  );
}
