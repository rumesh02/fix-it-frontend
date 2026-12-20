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
import { useI18n } from "@/i18n/client";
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
  const { m } = useI18n();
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
      <p className="text-stone-600">{m.jobs.dashboard.jobsFailed}</p>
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
  const { m, L } = useI18n();
  return (
    <SectionCard
      title={m.jobs.dashboard.yourJobs}
      action={
        <div className="flex flex-wrap gap-2">
          <ButtonLink href={ROUTES.myJobs} variant="outline">
            <ClipboardList aria-hidden />
            {L((m) => m.jobs.dashboard.allMyJobs)}
          </ButtonLink>
          <ButtonLink href={ROUTES.postJob}>
            <Plus aria-hidden />
            {L((m) => m.jobs.my.post)}
          </ButtonLink>
        </div>
      }
    >
      <Preview
        load={() => listMyJobs("active", 0, 3)}
        empty={m.jobs.dashboard.noActive}
        showStatus
      />
    </SectionCard>
  );
}

/** The newest open jobs in the worker's own work and districts, on their dashboard. */
export function WorkerJobsCard() {
  const { m, L } = useI18n();
  return (
    <SectionCard
      title={m.jobs.dashboard.newJobs}
      action={
        <ButtonLink href={ROUTES.findJobs} variant="outline">
          <Search aria-hidden />
          {L((m) => m.jobs.gate.findJobs)}
          <ArrowRight aria-hidden />
        </ButtonLink>
      }
    >
      <Preview
        load={(): Promise<Page<JobSummary>> =>
          searchJobs({ forMe: true, size: 3 })
        }
        empty={m.jobs.dashboard.noOpen}
      />
    </SectionCard>
  );
}

/** The worker's quotations still waiting or chosen, on their dashboard. */
export function WorkerQuotationsCard() {
  const { result } = useApi(() => listMyQuotations("active", 0, 3));
  const { m, L } = useI18n();
  return (
    <SectionCard
      title={m.jobs.dashboard.yourQuotations}
      action={
        <ButtonLink href={ROUTES.myQuotations} variant="outline">
          <ListChecks aria-hidden />
          {L((m) => m.jobs.dashboard.allQuotations)}
        </ButtonLink>
      }
    >
      {result.state === "loading" ? (
        <div
          aria-hidden
          className="h-24 rounded-2xl bg-stone-100 motion-safe:animate-pulse"
        />
      ) : result.state === "failed" ? (
        <p className="text-stone-600">{m.jobs.dashboard.quotationsFailed}</p>
      ) : result.data.content.length === 0 ? (
        <p className="text-stone-600">{m.jobs.dashboard.noQuotations}</p>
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
