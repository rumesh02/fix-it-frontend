"use client";

import { useState } from "react";
import { ClipboardList, Plus } from "lucide-react";
import { CardSkeleton, LoadFailed } from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { cn } from "@/lib/cn";
import { listMyJobs } from "@/services/jobs";
import type { JobSummary } from "@/types/job";
import { JobCard } from "./job-card";
import { JobsFrame, Notice, RoleGate } from "./role-gate";

const PAGE_SIZE = 10;
type Show = "active" | "past";

function JobList({ show }: { show: Show }) {
  const [more, setMore] = useState<JobSummary[]>([]);
  const [page, setPage] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const { result, reload } = useApi(() => listMyJobs(show, 0, PAGE_SIZE));

  if (result.state === "loading") {
    return (
      <div className="space-y-4">
        <CardSkeleton className="h-36" />
        <CardSkeleton className="h-36" />
      </div>
    );
  }
  if (result.state === "failed") return <LoadFailed onRetry={reload} />;

  const first = result.data;
  const jobs = [...first.content, ...more];
  if (jobs.length === 0) {
    return show === "active" ? (
      <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-stone-200 px-6 py-16 text-center">
        <ClipboardList className="size-8 text-brand-500" aria-hidden />
        <h2 className="mt-4 text-xl font-bold text-stone-900">No jobs yet</h2>
        <p className="mt-2 max-w-sm text-stone-600">
          Post a job and professionals near you will send their quotations.
        </p>
        <ButtonLink href={ROUTES.postJob} className="mt-6">
          <Plus aria-hidden />
          Post a job
        </ButtonLink>
      </div>
    ) : (
      <p className="rounded-3xl bg-white p-8 text-center text-stone-600 ring-1 ring-stone-200">
        Completed and cancelled jobs will show here.
      </p>
    );
  }

  const hasMore = jobs.length < first.totalElements;
  async function loadMore() {
    setLoadingMore(true);
    try {
      const next = await listMyJobs(show, page + 1, PAGE_SIZE);
      setMore((m) => [...m, ...next.content]);
      setPage((p) => p + 1);
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <>
      <ul className="space-y-4">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} showStatus />
        ))}
      </ul>
      {hasMore && (
        <div className="mt-6 text-center">
          <Button variant="outline" onClick={loadMore} disabled={loadingMore}>
            {loadingMore ? "Loading…" : "Show more"}
          </Button>
        </div>
      )}
    </>
  );
}

function MyJobsView() {
  const [show, setShow] = useState<Show>("active");
  return (
    <JobsFrame>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            My jobs
          </h1>
          <p className="mt-2 text-lg text-stone-600">
            The jobs you&apos;ve posted.
          </p>
        </div>
        <ButtonLink href={ROUTES.postJob}>
          <Plus aria-hidden />
          Post a job
        </ButtonLink>
      </div>
      <div
        role="tablist"
        aria-label="Which jobs"
        className="mt-8 mb-6 flex gap-2"
      >
        {(
          [
            ["active", "Active"],
            ["past", "Completed & cancelled"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={show === value}
            onClick={() => setShow(value)}
            className={cn(
              "min-h-11 rounded-full px-4 text-[15px] font-semibold ring-1 transition",
              show === value
                ? "bg-brand-600 text-white ring-brand-600"
                : "bg-white text-stone-700 ring-stone-200 hover:ring-stone-300",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <JobList key={show} show={show} />
    </JobsFrame>
  );
}

export function MyJobs() {
  return (
    <RoleGate
      roles={["customer"]}
      loggedOut={{
        title: "Log in to see your jobs",
        text: "Your jobs and the quotations for them are here once you log in.",
      }}
      wrongRole={
        <Notice
          title="This page is for customers"
          actions={
            <ButtonLink href={ROUTES.findJobs} size="lg" fullWidthOnMobile>
              Find jobs
            </ButtonLink>
          }
        >
          Professionals find work on the Find Jobs page.
        </Notice>
      }
    >
      {() => <MyJobsView />}
    </RoleGate>
  );
}
