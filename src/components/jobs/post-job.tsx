"use client";

import { CardSkeleton } from "@/components/profile/parts";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { getCustomerProfile } from "@/services/profile";
import { JobForm, emptyJobValues } from "./job-form";
import { JobsFrame, Notice, RoleGate } from "./role-gate";

function CustomerJobForm() {
  // The customer's own district is a good first guess for where the job is.
  const { result } = useApi(getCustomerProfile);
  if (result.state === "loading") {
    return (
      <JobsFrame wide>
        <CardSkeleton className="h-[40rem]" />
      </JobsFrame>
    );
  }
  const initial =
    result.state === "ready"
      ? emptyJobValues(result.data.province, result.data.district)
      : emptyJobValues();
  return <JobForm initial={initial} />;
}

export function PostJob() {
  return (
    <RoleGate
      roles={["customer"]}
      loggedOut={{
        title: "Log in to post a job",
        text: "Posting is free. Log in, or create a customer account in a minute.",
      }}
      wrongRole={
        <Notice
          title="Jobs are posted by customers"
          actions={
            <ButtonLink href={ROUTES.findJobs} size="lg" fullWidthOnMobile>
              Find jobs instead
            </ButtonLink>
          }
        >
          You&apos;re logged in with a professional or admin account. To post a
          job, log in with a customer account.
        </Notice>
      }
    >
      {() => <CustomerJobForm />}
    </RoleGate>
  );
}
