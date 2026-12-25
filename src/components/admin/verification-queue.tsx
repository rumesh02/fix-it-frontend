"use client";

import Link from "@/i18n/navigation";
import { useState } from "react";
import { ChevronRight, Inbox } from "lucide-react";
import { ChipToggle } from "@/components/forms/controls";
import {
  CardSkeleton,
  LoadFailed,
  StatusBadge,
} from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES, adminWorkerHref } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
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
  const { m, L, t, p, f } = useI18n();
  const x = m.admin.queue;

  function choose(next: VerificationStatus) {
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
              label={L((m) => m.labels.verification[value])}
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
              {x.nobody}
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
                        {w.providerType === "company" ? x.company : x.person} ·{" "}
                        {w.email} · {p((m) => m.admin.queue.documents, w.documentCount)} ·{" "}
                        {t((m) => m.admin.queue.since, { date: f.date(w.statusSince) })}
                      </span>
                    </span>
                    <span className="hidden sm:block">
                      <StatusBadge status={w.verificationStatus} />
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
