"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Mic, Square, Trash2, Upload } from "lucide-react";
import { FilePickerButton } from "@/components/forms/controls";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";
import { JOB_LIMITS } from "@/services/jobs";

const AUDIO_ACCEPT =
  "audio/webm,audio/mp4,audio/x-m4a,audio/mpeg,audio/ogg,audio/wav,.webm,.m4a,.mp3,.ogg,.wav";

/** The recording type this browser supports, with the file extension the API expects for it. */
function recorderFormat() {
  if (typeof MediaRecorder === "undefined") return null;
  const options = [
    { mimeType: "audio/webm;codecs=opus", extension: "webm" },
    { mimeType: "audio/webm", extension: "webm" },
    { mimeType: "audio/mp4", extension: "m4a" },
  ];
  return options.find((o) => MediaRecorder.isTypeSupported(o.mimeType)) ?? null;
}

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/**
 * Records a voice note in the browser (up to two minutes), or takes an audio file, and plays it
 * back before it is sent. `value` is the chosen file; `onChange(null)` removes it.
 */
export function VoiceNoteInput({
  value,
  onChange,
  error,
}: {
  value: File | null;
  onChange: (file: File | null) => void;
  error?: string;
}) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L, t, p } = useI18n();
  const recorder = useRef<MediaRecorder | null>(null);
  const timer = useRef<number | null>(null);

  // One address per chosen file, for playing it back. (It is kept until the page closes, so the
  // player can still seek; a voice note is small.)
  const preview = useMemo(
    () => (value ? URL.createObjectURL(value) : null),
    [value],
  );

  // Stop the microphone if the person leaves the page mid-recording.
  useEffect(
    () => () => {
      if (timer.current) window.clearInterval(timer.current);
      recorder.current?.stream.getTracks().forEach((t) => t.stop());
    },
    [],
  );

  function stop() {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    if (recorder.current?.state === "recording") recorder.current.stop();
  }

  async function start() {
    setProblem(null);
    const format = recorderFormat();
    if (!format || !navigator.mediaDevices?.getUserMedia) {
      setProblem(m.voice.cantRecord);
      return;
    }
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setProblem(m.voice.noMic);
      return;
    }
    const chunks: Blob[] = [];
    const rec = new MediaRecorder(stream, { mimeType: format.mimeType });
    rec.ondataavailable = (e) => e.data.size > 0 && chunks.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      setRecording(false);
      const blob = new Blob(chunks, { type: format.mimeType });
      if (blob.size === 0) return;
      onChange(
        new File([blob], `voice-note.${format.extension}`, {
          type: format.mimeType,
        }),
      );
    };
    recorder.current = rec;
    rec.start(1000);
    setRecording(true);
    setSeconds(0);
    const startedAt = Date.now();
    timer.current = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      setSeconds(elapsed);
      if (elapsed >= JOB_LIMITS.voiceSeconds) stop();
    }, 250);
  }

  function pick(files: File[]) {
    const file = files[0];
    setProblem(null);
    if (file.size > JOB_LIMITS.voiceMb * 1024 * 1024) {
      setProblem(t((m) => m.voice.tooBig, { mb: JOB_LIMITS.voiceMb }));
      return;
    }
    onChange(file);
  }

  const message = problem ?? error;

  return (
    <div className="rounded-2xl p-4 ring-1 ring-stone-200">
      {recording ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p
            aria-live="polite"
            className="flex items-center gap-3 text-[15px] font-semibold text-stone-900"
          >
            <span
              className="size-3 rounded-full bg-red-500 motion-safe:animate-pulse"
              aria-hidden
            />
            {t((m) => m.voice.recording, {
              time: clock(seconds),
              max: clock(JOB_LIMITS.voiceSeconds),
            })}
          </p>
          <Button onClick={stop}>
            <Square aria-hidden />
            {L((m) => m.voice.stop)}
          </Button>
        </div>
      ) : value && preview ? (
        <div className="flex flex-wrap items-center gap-3">
          <audio controls src={preview} className="h-11 min-w-0 flex-1" />
          <Button variant="outline" onClick={() => onChange(null)}>
            <Trash2 aria-hidden />
            {L((m) => m.voice.remove)}
          </Button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" onClick={start}>
            <Mic aria-hidden />
            {L((m) => m.voice.record)}
          </Button>
          <FilePickerButton accept={AUDIO_ACCEPT} onPick={pick}>
            <Upload aria-hidden />
            {L((m) => m.voice.upload)}
          </FilePickerButton>
          <span className="text-sm text-stone-500">
            {p((m) => m.voice.limit, JOB_LIMITS.voiceSeconds / 60)}
          </span>
        </div>
      )}
      {message && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-700">
          {message}
        </p>
      )}
    </div>
  );
}
