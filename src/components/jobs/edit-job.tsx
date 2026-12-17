"use client";

import { useParams } from "next/navigation";
import { CardSkeleton, LoadFailed } from "@/components/profile/parts";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES, jobHref } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { ApiError } from "@/lib/api";
import { getJob } from "@/services/jobs";
import { JobForm, jobToValues } from "./job-form";
import { JobsFrame, Notice, RoleGate } from "./role-gate";

function EditLoader({ id }: { id: string }) {
  const { result, reload } = useApi(() => getJob(id));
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
            title="We couldn't find this job"
            actions={
              <ButtonLink href={ROUTES.myJobs}>Go to my jobs</ButtonLink>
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
          title="This job can't be changed now"
          actions={
            <ButtonLink href={jobHref(job.id)}>Back to the job</ButtonLink>
          }
        >
          {job.status === "cancelled"
            ? "It's cancelled."
            : "Professionals have already responded to it."}
        </Notice>
      </JobsFrame>
    );
  }
  // The page reloads the job each time it is shown; a changed job starts a fresh form.
  return <JobForm key={job.updatedAt} initial={jobToValues(job)} job={job} />;
}

export function EditJob() {
  const { id } = useParams<{ id: string }>();
  return (
    <RoleGate
      roles={["customer"]}
      loggedOut={{
        title: "Log in to edit your job",
        text: "Only the customer who posted a job can change it.",
      }}
      wrongRole={
        <Notice title="Only the customer who posted a job can change it" />
      }
    >
      {() => <EditLoader id={id} />}
    </RoleGate>
  );
}
