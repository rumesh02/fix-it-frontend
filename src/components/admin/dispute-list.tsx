"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Inbox } from "lucide-react";
import { ChipToggle } from "@/components/forms/controls";
import { JobStatusBadge } from "@/components/jobs/job-card";
import { CardSkeleton, LoadFailed } from "@/components/profile/parts";
import { formatDate } from "@/components/profile/labels";
import { OUTCOME_LABELS } from "@/components/work/timeline";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES, progressHref } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";
import { listDisputes } from "@/services/work";

const FILTERS = [
  { value: "open", label: "Open" },
  { value: "resolved", label: "Settled" },
] as const;

/** /admin/disputes: open disputes, longest waiting first, and settled ones. */
export function DisputeList() {
  const [status, setStatus] = useState<"open" | "resolved">("open");
  const [page, setPage] = useState(0);
  const { result, reload } = useApi(() => listDisputes(status, page));

  function choose(next: "open" | "resolved") {
    setStatus(next);
    setPage(0);
    reload();
  }

  return (
    <div className="space-y-6">
      <div>
        <ButtonLink href={ROUTES.profile} variant="outline">
          My profile
        </ButtonLink>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Disputes
        </h1>
        <p className="mt-2 text-lg text-stone-600">
          Longest waiting first. Open one to read both sides and decide.
        </p>
      </div>

      <fieldset>
        <legend className="sr-only">Show disputes that are</legend>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <ChipToggle
              key={f.value}
              type="radio"
              name="status"
              label={f.label}
              checked={status === f.value}
              onChange={() => choose(f.value)}
            />
          ))}
        </div>
      </fieldset>

      {result.state === "loading" && <CardSkeleton className="h-64" />}
      {result.state === "failed" &&
        (result.error instanceof ApiError &&
        [401, 403].includes(result.error.status) ? (
          <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
            <p className="text-stone-700">
              This page is for the FixIT team only.
            </p>
          </div>
        ) : (
          <LoadFailed onRetry={reload} />
        ))}
      {result.state === "ready" &&
        (result.data.content.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-stone-200 px-6 py-16 text-center">
            <Inbox className="size-8 text-brand-500" aria-hidden />
            <p className="mt-4 text-lg font-semibold text-stone-900">
              {status === "open" ? "No open disputes" : "Nothing here"}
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
                        {d.customerName} and {d.workerName} · opened by{" "}
                        {d.openedBy.name} on {formatDate(d.openedAt)}
                        {d.outcome &&
                          ` · ${OUTCOME_LABELS[d.outcome].toLowerCase()}`}
                      </span>
                    </span>
                    <span className="hidden sm:block">
                      <JobStatusBadge status={d.jobStatus} />
                    </span>
                    <ChevronRight
                      className="size-5 text-stone-400"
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
                  Previous
                </Button>
                <span className="text-sm text-stone-600">
                  Page {result.data.page + 1} of {result.data.totalPages}
                </span>
                <Button
                  variant="outline"
                  disabled={result.data.last}
                  onClick={() => {
                    setPage(page + 1);
                    reload();
                  }}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        ))}
    </div>
  );
}
