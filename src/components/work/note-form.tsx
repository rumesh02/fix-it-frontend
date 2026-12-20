"use client";

import { useState, type ReactNode } from "react";
import { Paperclip, X } from "lucide-react";
import {
  Busy,
  FilePickerButton,
  FormAlert,
  TextArea,
} from "@/components/forms/controls";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { ApiError } from "@/lib/api";
import { WORK_LIMITS, postNote, type NoteStep } from "@/services/work";
import type { WorkView } from "@/types/work";

const ACCEPT = "image/jpeg,image/png,image/webp,application/pdf";

/**
 * A note with photos or PDFs, for one step: an update, the finished work, a request for changes, or a dispute
 * statement. With `minLength` the note is required; without, a note or a file is enough.
 */
export function NoteForm({
  jobId,
  step,
  label,
  hint,
  minLength,
  filesLabel,
  submitLabel,
  icon,
  onDone,
  onCancel,
}: {
  jobId: number;
  step: NoteStep;
  label: ReactNode;
  hint?: ReactNode;
  minLength?: number;
  filesLabel?: ReactNode;
  submitLabel: ReactNode;
  icon: ReactNode;
  onDone: (view: WorkView) => void;
  onCancel?: () => void;
}) {
  const [note, setNote] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string>();
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L, t } = useI18n();
  const x = m.work.note;

  function pick(picked: File[]) {
    setProblem(null);
    const tooBig = picked.find(
      (f) => f.size > WORK_LIMITS.fileMb * 1024 * 1024,
    );
    if (tooBig) {
      setProblem(t((m) => m.work.note.tooBig, { name: tooBig.name, mb: WORK_LIMITS.fileMb }));
      return;
    }
    const next = [...files, ...picked];
    if (next.length > WORK_LIMITS.files) {
      setProblem(t((m) => m.work.note.tooMany, { max: WORK_LIMITS.files }));
      return;
    }
    setFiles(next);
  }

  async function send() {
    const text = note.trim();
    if (minLength && text.length < minLength) {
      setError(text ? t((m) => m.work.note.minChars, { min: minLength }) : x.required);
      return;
    }
    if (!minLength && !text && files.length === 0) {
      setError(x.writeOrAdd);
      return;
    }
    setError(undefined);
    setSaving(true);
    setProblem(null);
    try {
      onDone(await postNote(jobId, step, text, files));
      setNote("");
      setFiles([]);
    } catch (e) {
      const fieldError =
        e instanceof ApiError
          ? (e.fieldErrors.note ?? e.fieldErrors.files)
          : null;
      if (fieldError) {
        setError(
          fieldError.charAt(0).toUpperCase() + fieldError.slice(1) + ".",
        );
      } else {
        setProblem(errorMessage(e, x.failed));
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <TextArea
        label={label}
        hint={hint}
        optional={!minLength}
        rows={4}
        maxLength={WORK_LIMITS.noteMax}
        value={note}
        onChange={(value) => {
          setNote(value);
          setError(undefined);
        }}
        error={error}
      />
      {files.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${i}`}
              className="flex items-center gap-1.5 rounded-full bg-stone-100 py-1 pr-1 pl-3 text-sm text-stone-800"
            >
              <span className="max-w-48 truncate">{file.name}</span>
              <button
                type="button"
                onClick={() => setFiles(files.filter((_, j) => j !== i))}
                aria-label={t((m) => m.common.removeFile, { name: file.name })}
                className="grid size-7 place-items-center rounded-full hover:bg-stone-200"
              >
                <X className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-sm text-stone-500">
        {t((m) => m.work.note.filesHint, { max: WORK_LIMITS.files, mb: WORK_LIMITS.fileMb })}
      </p>
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      <div className="mt-4 flex flex-col gap-3">
        <FilePickerButton
          accept={ACCEPT}
          multiple
          disabled={saving || files.length >= WORK_LIMITS.files}
          onPick={pick}
        >
          <Paperclip aria-hidden />
          {filesLabel ?? L((m) => m.work.note.addPhotos)}
        </FilePickerButton>
        <Button onClick={send} disabled={saving}>
          {saving ? (
            <Busy>{L((m) => m.work.note.sending)}</Busy>
          ) : (
            <>
              {icon}
              {submitLabel}
            </>
          )}
        </Button>
        {onCancel && (
          <Button variant="outline" onClick={onCancel} disabled={saving}>
            {L((m) => m.common.cancel)}
          </Button>
        )}
      </div>
    </div>
  );
}
