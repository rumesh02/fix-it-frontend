import Image from "next/image";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";

/**
 * Two-panel card used by the log in and sign up pages: a photo panel with
 * a short message on large screens, and the form beside it.
 */
export function AuthShell({
  aside,
  children,
}: {
  aside: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="relative isolate flex-1 overflow-clip bg-stone-50 py-8 sm:py-14">
      {/* Decorative warm glow */}
      <div
        aria-hidden
        className="animate-float-slow absolute -top-40 -right-32 -z-10 size-[32rem] rounded-full bg-brand-200/40 blur-3xl"
      />
      <Container className="max-w-6xl">
        <div className="grid grid-cols-1 overflow-clip rounded-[2rem] bg-white shadow-2xl ring-1 shadow-stone-900/10 ring-stone-200 lg:grid-cols-12">
          <div className="hidden min-h-[40rem] bg-stone-950 lg:col-span-5 lg:block">
            {/* Stays in view beside long forms. 5rem is the site header. (The
                parents use overflow-clip because overflow-hidden stops sticky.) */}
            <div className="sticky top-20 isolate flex h-full max-h-[max(40rem,calc(100svh-5rem))]">
              {aside}
            </div>
          </div>
          <div className="flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-12 lg:col-span-7 lg:px-14">
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Photo panel content: an image with a headline and a few reassuring points. */
export function AuthAside({
  image,
  fitId,
  eyebrow,
  title,
  points,
}: {
  image: string;
  /** Prefix of the data-fit ids that keep the texts one height in both languages. */
  fitId: string;
  eyebrow: string;
  title: string;
  points: string[];
}) {
  return (
    <div className="relative flex w-full flex-col justify-end p-10 text-white">
      <Image
        src={image}
        alt=""
        fill
        sizes="40vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-stone-950/95 via-stone-950/60 to-stone-950/10"
      />
      <span
        aria-hidden
        className="mb-4 block h-1 w-10 rounded-full bg-brand-500"
      />
      <p
        data-fit={`${fitId}.eyebrow`}
        className="text-sm font-semibold tracking-wide text-brand-300 uppercase"
      >
        {eyebrow}
      </p>
      <p
        data-fit={`${fitId}.title`}
        className="mt-2 text-3xl leading-tight font-bold tracking-tight text-balance"
      >
        {title}
      </p>
      <ul className="mt-6 space-y-3">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-white/90">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
              <Check className="size-3.5" strokeWidth={3} aria-hidden />
            </span>
            <span data-fit={`${fitId}.point`} className="min-w-0 flex-1">
              {point}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
