"use client";

import { useState } from "react";
import { Camera, Pencil, Sparkles, Trash2 } from "lucide-react";
import { Busy, FilePickerButton, FormAlert } from "@/components/forms/controls";
import { Button, ButtonLink } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import {
  getCustomerProfile,
  removeCustomerPhoto,
  setCustomerPhoto,
} from "@/services/profile";
import type { SessionUser } from "@/types/auth";
import { formatDate } from "./labels";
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
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const profile = result.state === "ready" ? result.data : null;

  async function changePhoto(run: () => ReturnType<typeof getCustomerProfile>) {
    setPhotoBusy(true);
    setPhotoError(null);
    try {
      set(await run());
    } catch (error) {
      setPhotoError(
        errorMessage(error, "We couldn't save your photo. Please try again."),
      );
    } finally {
      setPhotoBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <ProfileHeader
        roleLabel="Customer"
        name={profile?.name ?? user.name}
        email={user.email}
        phone={profile?.phone ?? user.phone}
        photoUrl={profile?.photoUrl}
        onLogOut={onLogOut}
      />

      {result.state === "loading" && <CardSkeleton />}
      {result.state === "failed" && <LoadFailed onRetry={reload} />}
      {profile && (
        <SectionCard
          title="Your details"
          action={
            <ButtonLink href={ROUTES.profileEdit} variant="outline">
              <Pencil aria-hidden />
              Edit details
            </ButtonLink>
          }
        >
          <DetailList
            rows={[
              {
                label: "Name",
                value: `${profile.title} ${profile.firstName} ${profile.lastName}`,
              },
              { label: "Mobile number", value: profile.phone },
              {
                label: "Location",
                value: `${profile.district}, ${profile.province} Province`,
              },
              { label: "Landmark", value: profile.landmark },
              { label: "Business", value: profile.businessName },
              {
                label: "Other contact",
                value: profile.otherContact
                  ? `${profile.otherContact.name} · ${profile.otherContact.phone}`
                  : null,
              },
              { label: "Member since", value: formatDate(profile.memberSince) },
            ]}
          />
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-6">
            <FilePickerButton
              accept={PHOTO_TYPES}
              disabled={photoBusy}
              onPick={([file]) => changePhoto(() => setCustomerPhoto(file))}
            >
              {photoBusy ? (
                <Busy>Saving…</Busy>
              ) : (
                <>
                  <Camera aria-hidden />
                  {profile.photoUrl ? "Change photo" : "Add a photo"}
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
                Remove photo
              </Button>
            )}
            <p className="text-sm text-stone-500">
              JPG, PNG or WebP, up to 10 MB.
            </p>
          </div>
          {photoError && (
            <div className="mt-4">
              <FormAlert>{photoError}</FormAlert>
            </div>
          )}
        </SectionCard>
      )}

      <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-stone-200 px-6 py-16 text-center">
        <Sparkles className="size-8 text-brand-500" aria-hidden />
        <h2 className="mt-4 text-xl font-bold text-stone-900">
          Your jobs will show here
        </h2>
        <p className="mt-2 max-w-sm text-stone-600">
          Soon you&apos;ll see your jobs, quotations and messages here.
        </p>
      </div>
    </div>
  );
}
