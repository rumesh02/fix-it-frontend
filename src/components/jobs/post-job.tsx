"use client";

import { useSearchParams } from "next/navigation";
import { ConfirmEmailCard } from "@/components/auth/confirm-email-card";
import { CardSkeleton } from "@/components/profile/parts";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { WORK_FIELDS } from "@/constants/work-fields";
import { useApi } from "@/hooks/use-api";
import { useEmailConfirmed } from "@/hooks/use-email-confirmed";
import { useI18n } from "@/i18n/client";
import { getCustomerProfile } from "@/services/profile";
import { JobForm, emptyJobValues } from "./job-form";
import { JobsFrame, Notice, RoleGate } from "./role-gate";

function CustomerJobForm() {
  // The customer's own district is a good first guess for where the job is.
  const { result } = useApi(getCustomerProfile);
  const email = useEmailConfirmed();
  const { m } = useI18n();
  // From a service's page: /post-job?service=plumbing
  const service = useSearchParams().get("service");
  if (result.state === "loading" || email.loading) {
    return (
      <JobsFrame wide>
        <CardSkeleton className="h-[40rem]" />
      </JobsFrame>
    );
  }
  if (email.waiting && email.me) {
    return (
      <JobsFrame>
        <ConfirmEmailCard
          me={email.me}
          onChange={email.set}
          title={m.auth.confirmCard.gateTitle}
        />
      </JobsFrame>
    );
  }
  const initial =
    result.state === "ready"
      ? emptyJobValues(result.data.province, result.data.district)
      : emptyJobValues();
  if (WORK_FIELDS.some((field) => field.slug === service))
    initial.category = service!;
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
