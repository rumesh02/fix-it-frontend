"use client";

import { CardSkeleton } from "@/components/profile/parts";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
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
  const { m, L } = useI18n();
  const g = m.jobs.gate;
  return (
    <RoleGate
      roles={["customer"]}
      loggedOut={{ title: g.postTitle, text: g.postText }}
      wrongRole={
        <Notice
          title={g.postedByCustomers}
          actions={
            <ButtonLink href={ROUTES.findJobs} size="lg" fullWidthOnMobile>
              {L((m) => m.jobs.gate.findInstead)}
            </ButtonLink>
          }
        >
          {g.postedByCustomersText}
        </Notice>
      }
    >
      {() => <CustomerJobForm />}
    </RoleGate>
  );
}
