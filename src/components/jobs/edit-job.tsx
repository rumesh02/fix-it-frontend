"use client";

import { useParams } from "next/navigation";
import { CardSkeleton, LoadFailed } from "@/components/profile/parts";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES, jobHref } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { ApiError } from "@/lib/api";
import { getJob } from "@/services/jobs";
import { JobForm, jobToValues } from "./job-form";
import { JobsFrame, Notice, RoleGate } from "./role-gate";

function EditLoader({ id }: { id: string }) {
  const { result, reload } = useApi(() => getJob(id));
  const { m, L } = useI18n();
  if (result.state === "loading") {
    return (
      <JobsFrame wide>
        <CardSkeleton className="h-[40rem]" />
      </JobsFrame>
    );
  }
  if (result.state === "failed") {
    return (
      <JobsFrame>
        {result.error instanceof ApiError && result.error.status === 404 ? (
          <Notice
            title={m.jobs.edit.notFound}
            actions={
              <ButtonLink href={ROUTES.myJobs}>
                {L((m) => m.jobs.gate.goToMyJobs)}
              </ButtonLink>
            }
          />
        ) : (
          <LoadFailed onRetry={reload} />
        )}
      </JobsFrame>
    );
  }
  const job = result.data;
  if (!job.editable) {
    return (
      <JobsFrame>
        <Notice
          title={m.jobs.edit.lockedTitle}
          actions={
            <ButtonLink href={jobHref(job.id)}>
              {L((m) => m.jobs.edit.backToJob)}
            </ButtonLink>
          }
        >
          {job.status === "cancelled" ? m.jobs.edit.cancelled : m.jobs.edit.responded}
        </Notice>
      </JobsFrame>
    );
  }
  // The page reloads the job each time it is shown; a changed job starts a fresh form.
  return <JobForm key={job.updatedAt} initial={jobToValues(job)} job={job} />;
}

export function EditJob() {
  const { id } = useParams<{ id: string }>();
  const { m } = useI18n();
  const g = m.jobs.gate;
  return (
    <RoleGate
      roles={["customer"]}
      loggedOut={{ title: g.editTitle, text: g.ownerOnly }}
      wrongRole={<Notice title={g.ownerOnly} />}
    >
      {() => <EditLoader id={id} />}
    </RoleGate>
  );
}
