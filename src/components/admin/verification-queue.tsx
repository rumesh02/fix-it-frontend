"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Inbox } from "lucide-react";
import { ChipToggle } from "@/components/forms/controls";
import {
  CardSkeleton,
  LoadFailed,
  StatusBadge,
} from "@/components/profile/parts";
import { VERIFICATION_LABELS, formatDate } from "@/components/profile/labels";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES, adminWorkerHref } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";
import { listWorkersForReview } from "@/services/admin";
import type { VerificationStatus } from "@/types/profile";

const FILTERS: VerificationStatus[] = [
  "pending",
  "needs_more_info",
  "rejected",
  "verified",
];

export function VerificationQueue() {
  const [status, setStatus] = useState<VerificationStatus>("pending");
  const [page, setPage] = useState(0);
  const { result, reload } = useApi(() => listWorkersForReview(status, page));

  function choose(next: VerificationStatus) {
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
          Worker verification
        </h1>
        <p className="mt-2 text-lg text-stone-600">
          Longest waiting first. Open a worker to check their documents.
        </p>
      </div>

      <fieldset>
        <legend className="sr-only">Show workers who are</legend>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <ChipToggle
              key={f}
              type="radio"
              name="status"
              label={VERIFICATION_LABELS[f]}
              checked={status === f}
              onChange={() => choose(f)}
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
              Nobody here
            </p>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-stone-100 overflow-hidden rounded-3xl bg-white ring-1 ring-stone-200">
              {result.data.content.map((w) => (
                <li key={w.id}>
                  <Link
                    href={adminWorkerHref(w.id)}
                    className="flex items-center gap-4 p-5 transition-colors hover:bg-stone-50 sm:px-8"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-stone-900">
                        {w.name}
                      </span>
                      <span className="block truncate text-sm text-stone-500">
                        {w.providerType === "company" ? "Company" : "Person"} ·{" "}
                        {w.email} · {w.documentCount} documents · since{" "}
                        {formatDate(w.statusSince)}
                      </span>
                    </span>
                    <span className="hidden sm:block">
                      <StatusBadge status={w.verificationStatus} />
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
