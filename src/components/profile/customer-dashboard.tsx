"use client";

import { useState } from "react";
import { Camera, Pencil, Trash2 } from "lucide-react";
import { ConfirmEmailCard } from "@/components/auth/confirm-email-card";
import { CustomerJobsCard } from "@/components/jobs/dashboard-jobs";
import { Busy, FilePickerButton, FormAlert } from "@/components/forms/controls";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useEmailConfirmed } from "@/hooks/use-email-confirmed";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { districtName, provinceName } from "@/i18n/places";
import {
  getCustomerProfile,
  removeCustomerPhoto,
  setCustomerPhoto,
} from "@/services/profile";
import type { SessionUser } from "@/types/auth";
import {
  CardSkeleton,
  DetailList,
  LoadFailed,
  ProfileHeader,
  SectionCard,
} from "./parts";

const PHOTO_TYPES = "image/jpeg,image/png,image/webp";

export function CustomerDashboard({
  user,
  onLogOut,
}: {
  user: SessionUser;
  onLogOut: () => void;
}) {
  const { result, reload, set } = useApi(getCustomerProfile);
  const email = useEmailConfirmed();
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const profile = result.state === "ready" ? result.data : null;
  const { m, L, t, f } = useI18n();
  const x = m.profile.customer;

  async function changePhoto(run: () => ReturnType<typeof getCustomerProfile>) {
    setPhotoBusy(true);
    setPhotoError(null);
    try {
      set(await run());
    } catch (error) {
      setPhotoError(errorMessage(error, m.profile.photoFailed));
    } finally {
      setPhotoBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <ProfileHeader
        roleLabel={m.profile.roles.customer}
        name={profile?.name ?? user.name}
        email={user.email}
        phone={profile?.phone ?? user.phone}
        photoUrl={profile?.photoUrl}
        onLogOut={onLogOut}
      />

      {email.waiting && email.me && (
        <ConfirmEmailCard me={email.me} onChange={email.set} />
      )}
      {result.state === "loading" && <CardSkeleton />}
      {result.state === "failed" && <LoadFailed onRetry={reload} />}
      {profile && (
        <SectionCard
          title={x.details}
          action={
            <ButtonLink href={ROUTES.profileEdit} variant="outline">
              <Pencil aria-hidden />
              {L((m) => m.profile.customer.editDetails)}
            </ButtonLink>
          }
        >
          <DetailList
            rows={[
              {
                label: x.name,
                value: t((m) => m.profile.customer.fullName, {
                  title: (m.register.titles as Record<string, string>)[profile.title] ?? profile.title,
                  first: profile.firstName,
                  last: profile.lastName,
                }),
              },
              { label: x.mobile, value: profile.phone },
              {
                label: x.location,
                value: t((m) => m.profile.customer.place, {
                  district: districtName(m, profile.district),
                  province: fmt(m.places.province, { name: provinceName(m, profile.province) }),
                }),
              },
              { label: x.landmark, value: profile.landmark },
              { label: x.business, value: profile.businessName },
              {
                label: x.otherContact,
                value: profile.otherContact
                  ? `${profile.otherContact.name} · ${profile.otherContact.phone}`
                  : null,
              },
              { label: x.memberSince, value: f.date(profile.memberSince) },
            ]}
          />
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-6">
            <FilePickerButton
              accept={PHOTO_TYPES}
              disabled={photoBusy}
              onPick={([file]) => changePhoto(() => setCustomerPhoto(file))}
            >
              {photoBusy ? (
                <Busy>{L((m) => m.common.saving)}</Busy>
              ) : (
                <>
                  <Camera aria-hidden />
                  {L((m) => (profile.photoUrl ? m.profile.changePhoto : m.profile.addPhoto))}
                </>
              )}
            </FilePickerButton>
            {profile.photoUrl && (
              <Button
                variant="outline"
                disabled={photoBusy}
                onClick={() => changePhoto(removeCustomerPhoto)}
              >
                <Trash2 aria-hidden />
                {L((m) => m.profile.removePhoto)}
              </Button>
            )}
            <p className="text-sm text-stone-500">{m.profile.photoTypes}</p>
          </div>
          {photoError && (
            <div className="mt-4">
              <FormAlert>{photoError}</FormAlert>
            </div>
          )}
        </SectionCard>
      )}

      <CustomerJobsCard />
    </div>
  );
}
