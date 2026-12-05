"use client";

import { Camera, X } from "lucide-react";
import { FieldError, describedBy } from "@/components/ui/form-field";
import { cn } from "@/lib/cn";

export type PhotoUpload = {
  file: File;
  /** Object URL for the on-screen preview. Revoke it when the photo is replaced. */
  previewUrl: string;
};

type NicPhotoInputProps = {
  id: string;
  name: string;
  label: string;
  side: "front" | "back";
  photo: PhotoUpload | null;
  onSelect: (file: File) => void;
  onRemove: () => void;
  error?: string;
};

/**
 * Large tap target for adding a photo of one side of the NIC. On phones the
 * system picker lets people take a photo or choose one they already have.
 */
export function NicPhotoInput({
  id,
  name,
  label,
  side,
  photo,
  onSelect,
  onRemove,
  error,
}: NicPhotoInputProps) {
  const labelId = `${id}-label`;
  const errorId = `${id}-error`;

  return (
    <div>
      <p id={labelId} className="text-[15px] font-semibold text-stone-900">
        {label}
      </p>
      <div className="relative mt-2">
        <label
          htmlFor={id}
          className={cn(
            "relative flex aspect-[1.6] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl px-4 text-center transition-colors has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-brand-500",
            photo
              ? "bg-stone-900"
              : error
                ? "border-2 border-dashed border-red-400 bg-red-50/50"
                : "border-2 border-dashed border-stone-300 bg-stone-50 hover:border-brand-400 hover:bg-brand-50/60",
          )}
        >
          <input
            id={id}
            name={name}
            type="file"
            accept="image/*"
            aria-labelledby={labelId}
            aria-invalid={!!error}
            aria-describedby={describedBy(error && errorId)}
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onSelect(file);
              // Allow choosing the same file again after removing it.
              event.target.value = "";
            }}
          />
          {photo ? (
            <>
              {/* A local blob preview, so next/image's optimiser doesn't apply. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.previewUrl}
                alt={`Your photo of the ${side} of your NIC`}
                className="absolute inset-0 size-full object-cover"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-stone-950/75 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
                <Camera className="size-4" aria-hidden />
                Change photo
              </span>
            </>
          ) : (
            <>
              <NicIllustration side={side} />
              <span className="mt-3 inline-flex items-center gap-2 font-semibold text-brand-700">
                <Camera className="size-5" aria-hidden />
                Tap to add photo
              </span>
              <span className="mt-0.5 text-sm text-stone-500">
                Take a photo or choose one
              </span>
            </>
          )}
        </label>
        {photo && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove photo of the ${side} of your NIC`}
            className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-white/95 text-stone-800 shadow-md transition-colors hover:bg-white hover:text-red-700"
          >
            <X className="size-5" aria-hidden />
          </button>
        )}
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

/** A tiny drawing of an ID card, so it's clear which side to photograph. */
function NicIllustration({ side }: { side: "front" | "back" }) {
  return (
    <span
      aria-hidden
      className="flex h-14 w-22 flex-col justify-between rounded-lg bg-white p-2 shadow-sm ring-1 ring-stone-300"
    >
      {side === "front" ? (
        <span className="flex h-full gap-1.5">
          <span className="w-7 rounded-sm bg-brand-100" />
          <span className="flex flex-1 flex-col justify-center gap-1">
            <span className="h-1 rounded-full bg-stone-300" />
            <span className="h-1 w-3/4 rounded-full bg-stone-300" />
            <span className="h-1 w-1/2 rounded-full bg-stone-300" />
          </span>
        </span>
      ) : (
        <>
          <span className="flex flex-col gap-1">
            <span className="h-1 rounded-full bg-stone-300" />
            <span className="h-1 w-2/3 rounded-full bg-stone-300" />
          </span>
          <span className="h-3 rounded-sm bg-[repeating-linear-gradient(90deg,var(--color-stone-500)_0_2px,transparent_2px_4px)]" />
        </>
      )}
    </span>
  );
}
