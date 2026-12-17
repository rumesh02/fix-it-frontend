"use client";

import Image from "next/image";
import { useState } from "react";
import { FileText, ImagePlus, Paperclip, X } from "lucide-react";
import { FilePickerButton } from "@/components/forms/controls";
import { formatSize } from "@/components/profile/labels";

const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Previews of chosen photos, each with a remove button. */
function PhotoPreview({
  file,
  onRemove,
}: {
  file: File;
  onRemove: () => void;
}) {
  // Made once; released as soon as the picture has drawn (the same as the portfolio previews).
  const [url] = useState(() => URL.createObjectURL(file));
  return (
    <li className="relative aspect-square overflow-hidden rounded-xl bg-stone-100 ring-1 ring-stone-200">
      <Image
        src={url}
        alt={file.name}
        fill
        unoptimized
        className="object-cover"
        onLoad={() => URL.revokeObjectURL(url)}
      />
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${file.name}`}
        className="absolute top-1.5 right-1.5 grid size-8 place-items-center rounded-full bg-stone-900/70 text-white hover:bg-stone-900"
      >
        <X className="size-4" aria-hidden />
      </button>
    </li>
  );
}

/**
 * Chooses photos (JPG, PNG or WebP) up to `max` in all, counting `existing` ones already on the
 * job. Wrong types and files that are too big are refused with a message.
 */
export function PhotoPicker({
  files,
  onChange,
  max,
  maxMb,
  existing = 0,
  error,
  limitMessage,
}: {
  files: File[];
  onChange: (files: File[]) => void;
  max: number;
  maxMb: number;
  existing?: number;
  error?: string;
  /** What to say when more files are picked than there is room for. */
  limitMessage?: string;
}) {
  const [problem, setProblem] = useState<string | null>(null);
  const room = max - existing - files.length;

  function pick(picked: File[]) {
    const ok = picked.filter(
      (f) => PHOTO_TYPES.includes(f.type) && f.size <= maxMb * 1024 * 1024,
    );
    const taken = ok.slice(0, Math.max(0, room));
    setProblem(
      ok.length < picked.length
        ? `Some files were left out: photos must be JPG, PNG or WebP, up to ${maxMb} MB each.`
        : taken.length < ok.length
          ? (limitMessage ?? `A job can have at most ${max} photos.`)
          : null,
    );
    onChange([...files, ...taken]);
  }

  const message = problem ?? error;
  return (
    <div>
      {files.length > 0 && (
        <ul className="mb-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {files.map((file, i) => (
            <PhotoPreview
              key={`${file.name}-${file.lastModified}-${i}`}
              file={file}
              onRemove={() => onChange(files.filter((_, j) => j !== i))}
            />
          ))}
        </ul>
      )}
      {room > 0 && (
        <FilePickerButton
          accept="image/jpeg,image/png,image/webp"
          multiple
          onPick={pick}
        >
          <ImagePlus aria-hidden />
          {files.length + existing ? "Add more photos" : "Choose photos"}
        </FilePickerButton>
      )}
      {message && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-700">
          {message}
        </p>
      )}
    </div>
  );
}

/** Chooses PDF documents, up to `max` in all (counting `existing` ones on the job). */
export function DocumentPicker({
  files,
  onChange,
  max,
  maxMb,
  existing = 0,
  error,
  limitMessage,
}: {
  files: File[];
  onChange: (files: File[]) => void;
  max: number;
  maxMb: number;
  existing?: number;
  error?: string;
  /** What to say when more files are picked than there is room for. */
  limitMessage?: string;
}) {
  const [problem, setProblem] = useState<string | null>(null);
  const room = max - existing - files.length;

  function pick(picked: File[]) {
    const ok = picked.filter(
      (f) =>
        (f.type === "application/pdf" ||
          f.name.toLowerCase().endsWith(".pdf")) &&
        f.size <= maxMb * 1024 * 1024,
    );
    const taken = ok.slice(0, Math.max(0, room));
    setProblem(
      ok.length < picked.length
        ? `Some files were left out: documents must be PDFs of up to ${maxMb} MB.`
        : taken.length < ok.length
          ? (limitMessage ?? `A job can have at most ${max} documents.`)
          : null,
    );
    onChange([...files, ...taken]);
  }

  const message = problem ?? error;
  return (
    <div>
      {files.length > 0 && (
        <ul className="mb-3 space-y-2">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${file.lastModified}-${i}`}
              className="flex items-center gap-3 rounded-xl bg-stone-50 px-3 py-2 ring-1 ring-stone-200"
            >
              <FileText
                className="size-5 shrink-0 text-stone-500"
                aria-hidden
              />
              <span className="min-w-0 flex-1 truncate text-[15px] text-stone-900">
                {file.name}
              </span>
              <span className="text-sm text-stone-500">
                {formatSize(file.size)}
              </span>
              <button
                type="button"
                onClick={() => onChange(files.filter((_, j) => j !== i))}
                aria-label={`Remove ${file.name}`}
                className="grid size-9 place-items-center rounded-full text-stone-500 hover:bg-stone-200 hover:text-stone-900"
              >
                <X className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      {room > 0 && (
        <FilePickerButton accept="application/pdf,.pdf" multiple onPick={pick}>
          <Paperclip aria-hidden />
          {files.length + existing ? "Add another PDF" : "Choose PDFs"}
        </FilePickerButton>
      )}
      {message && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-700">
          {message}
        </p>
      )}
    </div>
  );
}
