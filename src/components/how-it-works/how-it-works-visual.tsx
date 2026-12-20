import Image from "next/image";
import { Check, LockKeyhole } from "lucide-react";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";

/** Which of howPage.visual.progress are ticked. */
const DONE = [true, true, true, false];

/**
 * Decorative hero visual for the How It Works page: a photo with a small
 * progress checklist and a privacy note. Hidden from assistive technology
 * because the page text covers the same points.
 */
export async function HowItWorksVisual({ className }: { className?: string }) {
  const { L } = await getI18n();
  return (
    <div aria-hidden className={cn("relative select-none", className)}>
      <div className="relative isolate aspect-4/5 overflow-hidden rounded-3xl bg-stone-200 shadow-2xl shadow-stone-900/15 sm:aspect-5/4 lg:aspect-4/5">
        <Image
          src="/images/service-painting.jpg"
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 28rem, (min-width: 640px) 28rem, 100vw"
          className="-z-10 object-cover object-[55%_center]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-stone-950/30 via-transparent to-transparent" />
      </div>

      {/* Privacy note */}
      <div className="absolute top-5 -right-3 flex items-center gap-2.5 rounded-2xl bg-stone-950/60 py-2.5 pr-4 pl-2.5 text-sm font-semibold text-white shadow-xl ring-1 ring-white/15 backdrop-blur-md sm:-right-6">
        <span className="grid size-8 place-items-center rounded-lg bg-brand-600">
          <LockKeyhole className="size-4" />
        </span>
        {L((m) => m.howPage.visual.private, undefined, "start")}
      </div>

      {/* Progress checklist */}
      <div className="absolute -bottom-8 -left-3 w-60 rounded-2xl bg-white p-4 shadow-2xl ring-1 shadow-stone-900/15 ring-stone-200 sm:-left-8 sm:w-64 sm:p-5">
        <p className="text-xs font-semibold tracking-wide text-stone-500 uppercase">
          {L((m) => m.howPage.visual.yourJob, undefined, "start")}
        </p>
        <ol className="mt-3 space-y-3">
          {DONE.map((done, index) => (
            <li key={index} className="flex items-center gap-3 text-[15px]">
              {done ? (
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
              ) : (
                <span className="relative grid size-6 shrink-0 place-items-center rounded-full ring-2 ring-brand-300">
                  <span className="absolute size-2 rounded-full bg-brand-500 motion-safe:animate-ping" />
                  <span className="size-2 rounded-full bg-brand-600" />
                </span>
              )}
              <span
                className={cn(
                  "font-medium",
                  done ? "text-stone-900" : "text-stone-500",
                )}
              >
                {L((m) => m.howPage.visual.progress[index], undefined, "start")}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
