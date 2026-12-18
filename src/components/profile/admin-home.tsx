"use client";

import { ArrowRight, Gavel, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import type { SessionUser } from "@/types/auth";
import { ProfileHeader, SectionCard } from "./parts";

export function AdminHome({
  user,
  onLogOut,
}: {
  user: SessionUser;
  onLogOut: () => void;
}) {
  return (
    <div className="space-y-6">
      <ProfileHeader
        roleLabel="FixIT team"
        name={user.name}
        email={user.email}
        onLogOut={onLogOut}
      />
      <SectionCard title="Worker verification">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
            <ShieldCheck className="size-6" aria-hidden />
          </span>
          <p className="flex-1 text-stone-600">
            Check new professionals&apos; documents and decide who gets
            verified.
          </p>
          <ButtonLink href={ROUTES.adminVerifications}>
            Open the queue
            <ArrowRight aria-hidden />
          </ButtonLink>
        </div>
      </SectionCard>
      <SectionCard title="Disputes">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
            <Gavel className="size-6" aria-hidden />
          </span>
          <p className="flex-1 text-stone-600">
            Read both sides of a dispute on a job and decide what happens.
          </p>
          <ButtonLink href={ROUTES.adminDisputes}>
            See disputes
            <ArrowRight aria-hidden />
          </ButtonLink>
        </div>
      </SectionCard>
    </div>
  );
}
