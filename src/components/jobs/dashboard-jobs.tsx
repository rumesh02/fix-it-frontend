"use client";

import {
  ArrowRight,
  ClipboardList,
  ListChecks,
  Plus,
  Search,
} from "lucide-react";
import { SectionCard } from "@/components/profile/parts";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { listMyJobs, searchJobs } from "@/services/jobs";
import { listMyQuotations } from "@/services/quotations";
import { QuotationRow } from "@/components/quotations/my-quotations";
import type { JobSummary } from "@/types/job";
import type { Page } from "@/types/profile";
import { JobCard } from "./job-card";

function Preview({
  load,
  empty,
  showStatus,
}: {
  load: () => Promise<{ content: JobSummary[] }>;
  empty: string;
  showStatus?: boolean;
}) {
  const { result } = useApi(load);
  if (result.state === "loading") {
    return (
      <div
        aria-hidden
        className="h-24 rounded-2xl bg-stone-100 motion-safe:animate-pulse"
      />
    );
  }
  if (result.state === "failed") {
    return (
      <p className="text-stone-600">
        We couldn&apos;t load your jobs just now.
      </p>
    );
  }
  if (result.data.content.length === 0)
    return <p className="text-stone-600">{empty}</p>;
  return (
    <ul className="space-y-3">
      {result.data.content.map((job) => (
        <JobCard key={job.id} job={job} showStatus={showStatus} />
      ))}
    </ul>
  );
}

/** The customer's latest active jobs, on their dashboard. */
export function CustomerJobsCard() {
  return (
    <SectionCard
      title="Your jobs"
      action={
        <div className="flex flex-wrap gap-2">
          <ButtonLink href={ROUTES.myJobs} variant="outline">
            <ClipboardList aria-hidden />
            All my jobs
          </ButtonLink>
          <ButtonLink href={ROUTES.postJob}>
            <Plus aria-hidden />
            Post a job
          </ButtonLink>
        </div>
      }
    >
      <Preview
        load={() => listMyJobs("active", 0, 3)}
        empty="No active jobs. Post one and professionals near you will send quotations."
        showStatus
      />
    </SectionCard>
  );
}

/** The newest open jobs in the worker's own work and districts, on their dashboard. */
export function WorkerJobsCard() {
  return (
    <SectionCard
      title="New jobs for you"
      action={
        <ButtonLink href={ROUTES.findJobs} variant="outline">
          <Search aria-hidden />
          Find jobs
          <ArrowRight aria-hidden />
        </ButtonLink>
      }
    >
      <Preview
        load={(): Promise<Page<JobSummary>> =>
          searchJobs({ forMe: true, size: 3 })
        }
        empty="No open jobs in your types of work and districts right now. Try Find jobs to see them all."
      />
    </SectionCard>
  );
}

/** The worker's quotations still waiting or chosen, on their dashboard. */
export function WorkerQuotationsCard() {
  const { result } = useApi(() => listMyQuotations("active", 0, 3));
  return (
    <SectionCard
      title="Your quotations"
      action={
        <ButtonLink href={ROUTES.myQuotations} variant="outline">
          <ListChecks aria-hidden />
          All my quotations
        </ButtonLink>
      }
    >
      {result.state === "loading" ? (
        <div
          aria-hidden
          className="h-24 rounded-2xl bg-stone-100 motion-safe:animate-pulse"
        />
      ) : result.state === "failed" ? (
        <p className="text-stone-600">
          We couldn&apos;t load your quotations just now.
        </p>
      ) : result.data.content.length === 0 ? (
        <p className="text-stone-600">
          No quotations waiting. Find a job below and send your price.
        </p>
      ) : (
        <ul className="space-y-3">
          {result.data.content.map((q) => (
            <QuotationRow key={q.id} quotation={q} />
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
