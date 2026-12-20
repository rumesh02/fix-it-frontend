import {
  ArrowUpRight,
  BadgeCheck,
  LifeBuoy,
  LockKeyhole,
  MessagesSquare,
  Scale,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ROUTES } from "@/constants/routes";
import { getI18n } from "@/i18n/server";

/** One icon per feature; the texts are in home.why.features, in the same order. */
const ICONS: LucideIcon[] = [
  BadgeCheck,
  LockKeyhole,
  Scale,
  MessagesSquare,
  ThumbsUp,
  LifeBuoy,
];

export async function WhyFixItSection() {
  const { m, L } = await getI18n();
  return (
    <section
      aria-labelledby="why-fixit-heading"
      className="relative isolate overflow-hidden bg-stone-950 py-16 text-white sm:py-20"
    >
      {/* Soft brand glow in the background */}
      <div
        aria-hidden
        className="animate-float-slow absolute -top-40 -left-40 -z-10 size-[32rem] rounded-full bg-brand-600/20 blur-3xl"
      />

      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5 lg:self-center">
          <SectionHeading
            id="why-fixit-heading"
            tone="dark"
            eyebrow={L((m) => m.home.why.eyebrow, undefined, "start")}
            title={m.home.why.title}
            description={m.home.why.description}
          />
          <ButtonLink
            href={ROUTES.postJob}
            size="lg"
            className="mt-8"
            fullWidthOnMobile
          >
            {L((m) => m.home.why.getStarted)}
            <ArrowUpRight aria-hidden />
          </ButtonLink>
        </Reveal>

        <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:col-span-7">
          {m.home.why.features.map(({ title, description }, index) => {
            const Icon = ICONS[index];
            return (
            <li key={index}>
              <Reveal delay={(index % 2) * 100 + Math.floor(index / 2) * 80} className="h-full">
                <div className="group flex h-full gap-4 rounded-2xl bg-white/[0.04] p-5 sm:block ring-1 ring-white/10 transition duration-300 hover:bg-white/[0.07] hover:ring-brand-500/40">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/25 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 data-fit="why.title" className="font-semibold text-white sm:mt-4">
                      {title}
                    </h3>
                    <p
                      data-fit="why.text"
                      className="mt-1.5 text-[15px] leading-relaxed text-stone-400"
                    >
                      {description}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
