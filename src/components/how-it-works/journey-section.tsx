import {
  ArrowUpRight,
  ClipboardCheck,
  ClipboardList,
  Handshake,
  LockKeyhole,
  MessageSquareQuote,
  MessagesSquare,
  Star,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ROUTES } from "@/constants/routes";

import { getI18n } from "@/i18n/server";
import type { Messages } from "@/i18n/messages";

type Phase = Messages["howPage"]["journey"]["phases"][number];
type Step = Phase["steps"][number];

// TODO: confirm these match FixIT's actual process before launch.
/** One icon per step; the texts are in howPage.journey.phases, in the same order. */
const STEP_ICONS: LucideIcon[][] = [
  [ClipboardList, MessageSquareQuote, UserCheck, Handshake],
  [MessagesSquare, ClipboardCheck, Star],
];

/** Steps are numbered continuously across phases: the number each phase starts at. */
const PHASE_START = STEP_ICONS.map((_, index) =>
  STEP_ICONS.slice(0, index).reduce((count, icons) => count + icons.length, 1),
);

export async function JourneySection() {
  const { m, L, t } = await getI18n();
  const j = m.howPage.journey;
  return (
    <section
      aria-labelledby="journey-heading"
      className="bg-page py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="journey-heading"
            align="center"
            eyebrow={L((m) => m.howPage.journey.eyebrow)}
            title={j.title}
            description={j.description}
          />
        </Reveal>

        <div className="mt-14 space-y-16 sm:mt-20 lg:space-y-24">
          {j.phases.map((phase, phaseIndex) => (
            <div
              key={phaseIndex}
              className="grid gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Phase intro, pinned while its steps scroll past */}
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p className="text-sm font-semibold tracking-wide text-brand-700 uppercase">
                    {L(
                      (m) => m.howPage.journey.part,
                      (m) => ({
                        number: phaseIndex + 1,
                        label: m.howPage.journey.phases[phaseIndex].label,
                      }),
                      "start",
                    )}
                  </p>
                  <h3
                    data-fit="journey.phase.title"
                    className="mt-3 text-2xl font-bold tracking-tight text-balance text-stone-900 sm:text-3xl"
                  >
                    {phase.title}
                  </h3>
                  <p
                    data-fit="journey.phase.text"
                    className="mt-3 text-lg leading-relaxed text-stone-600"
                  >
                    {phase.description}
                  </p>
                </div>
              </Reveal>

              <ol className="lg:col-span-8">
                {phase.steps.map((step, index) => (
                  <StepItem
                    key={index}
                    step={step}
                    icon={STEP_ICONS[phaseIndex][index]}
                    path={[phaseIndex, index]}
                    number={PHASE_START[phaseIndex] + index}
                    last={index === phase.steps.length - 1}
                    i18n={{ L, t }}
                  />
                ))}
              </ol>
            </div>
          ))}
        </div>

        <Reveal className="mt-16 flex flex-col items-center gap-3 text-center sm:mt-20 sm:flex-row sm:justify-center sm:gap-4">
          <ButtonLink href={ROUTES.postJob} size="lg" fullWidthOnMobile>
            {L((m) => m.howPage.postFirst)}
            <ArrowUpRight aria-hidden />
          </ButtonLink>
          <p className="text-sm text-stone-500">
            {L((m) => m.howPage.journey.freeNote)}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

function StepItem({
  step,
  icon: Icon,
  path: [phase, index],
  number,
  last,
  i18n: { L, t },
}: {
  step: Step;
  icon: LucideIcon;
  /** Phase and step index in howPage.journey.phases. */
  path: [number, number];
  number: number;
  last: boolean;
  i18n: Pick<Awaited<ReturnType<typeof getI18n>>, "L" | "t">;
}) {
  const { note } = step;

  return (
    <li className="relative pb-8 pl-16 last:pb-0 sm:pl-20">
      {/* Line connecting this step to the next */}
      {!last && (
        <Reveal
          variant="line-y"
          delay={200}
          className="absolute top-14 bottom-0 left-6 w-0.5 origin-top bg-linear-to-b from-brand-300 to-stone-200 sm:left-7"
        />
      )}

      {/* Relative so the marker moves with the card while it animates in */}
      <Reveal className="group relative">
        {/* Step marker */}
        <span className="absolute top-0 -left-16 grid size-12 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg ring-6 shadow-brand-600/25 ring-white transition-transform duration-300 group-hover:-rotate-6 sm:-left-20 sm:size-14">
          <Icon className="size-5 sm:size-6" aria-hidden />
        </span>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:border-brand-200 hover:bg-white hover:shadow-xl hover:shadow-stone-900/5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <h4
              data-fit="journey.step.title"
              className="min-w-0 flex-1 text-lg font-semibold text-stone-900 sm:text-xl"
            >
              <span className="sr-only">
                {t((m) => m.howPage.journey.stepLabel, { number })}
              </span>
              {step.title}
            </h4>
            <span
              aria-hidden
              className="text-3xl leading-none font-bold text-stone-200 tabular-nums transition-colors duration-300 group-hover:text-brand-200 sm:text-4xl"
            >
              {String(number).padStart(2, "0")}
            </span>
          </div>
          <p data-fit="journey.step.text" className="mt-2 max-w-2xl leading-relaxed text-stone-600">
            {step.description}
          </p>

          {step.points.length > 0 && (
            <ul data-fit="journey.step.points" className="mt-4 flex flex-wrap content-start items-start gap-2">
              {step.points.map((point, pointIndex) => (
                <li
                  key={point}
                  className="rounded-full bg-stone-100 px-3 py-1 text-[13px] font-medium text-stone-700 ring-1 ring-stone-200"
                >
                  {L((m) => m.howPage.journey.phases[phase].steps[index].points[pointIndex])}
                </li>
              ))}
            </ul>
          )}

          {note && (
            <p className="mt-5 flex items-start gap-3 rounded-xl bg-stone-900 p-4 text-[15px] leading-relaxed text-stone-200">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
                <LockKeyhole className="size-4" aria-hidden />
              </span>
              <span data-fit="journey.step.note" className="min-w-0 flex-1 pt-1">
                {note}
              </span>
            </p>
          )}
        </div>
      </Reveal>
    </li>
  );
}
