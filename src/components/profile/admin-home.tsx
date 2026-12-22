"use client";

import { ArrowRight, Gavel, LayoutDashboard, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useI18n } from "@/i18n/client";
import type { SessionUser } from "@/types/auth";
import { ProfileHeader, SectionCard } from "./parts";

export function AdminHome({
  user,
  onLogOut,
}: {
  user: SessionUser;
  onLogOut: () => void;
}) {
  const { m, L } = useI18n();
  const x = m.profile.admin;
  return (
    <div className="space-y-6">
      <ProfileHeader
        roleLabel={m.profile.roles.admin}
        name={user.name}
        email={user.email}
        onLogOut={onLogOut}
      />
      <SectionCard title={x.dashboard}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
            <LayoutDashboard className="size-6" aria-hidden />
          </span>
          <p className="flex-1 text-stone-600">{x.dashboardText}</p>
          <ButtonLink href={ROUTES.admin}>
            {L((m) => m.profile.admin.openDashboard)}
            <ArrowRight aria-hidden />
          </ButtonLink>
        </div>
      </SectionCard>
      <SectionCard title={x.verification}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
            <ShieldCheck className="size-6" aria-hidden />
          </span>
          <p className="flex-1 text-stone-600">{x.verificationText}</p>
          <ButtonLink href={ROUTES.adminVerifications}>
            {L((m) => m.profile.admin.openQueue)}
            <ArrowRight aria-hidden />
          </ButtonLink>
        </div>
      </SectionCard>
      <SectionCard title={x.disputes}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
            <Gavel className="size-6" aria-hidden />
          </span>
          <p className="flex-1 text-stone-600">{x.disputesText}</p>
          <ButtonLink href={ROUTES.adminDisputes}>
            {L((m) => m.profile.admin.seeDisputes)}
            <ArrowRight aria-hidden />
          </ButtonLink>
        </div>
      </SectionCard>
    </div>
  );
}
