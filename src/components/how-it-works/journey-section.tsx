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

type Step = {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Short tags shown under the description. */
  points?: string[];
  /** Highlighted reassurance shown at the end of the step. */
  note?: { icon: LucideIcon; text: string };
};

type Phase = {
  label: string;
  title: string;
  description: string;
  steps: Step[];
};

// TODO: confirm these match FixIT's actual process before launch.
const PHASES: Phase[] = [
  {
    label: "Before the work starts",
    title: "Find the right person, on your terms.",
    description:
      "Post once, hear from skilled professionals and choose who you're comfortable with. Nothing is agreed until you say so.",
    steps: [
      {
        title: "Post your job",
        description:
          "Tell us what you need, where you are and when you need it. Posting is free, and you're never obliged to accept a quotation.",
        icon: ClipboardList,
        points: ["Free to post", "Takes a couple of minutes"],
      },
      {
        title: "Receive quotations",
        description:
          "Skilled professionals who can help send you their private offers, made for your job.",
        icon: MessageSquareQuote,
        points: ["Private offers", "No obligation"],
      },
      {
        title: "Compare & choose",
        description:
          "Review experience, profiles and prices side by side, not just the lowest number. The choice is yours.",
        icon: UserCheck,
        points: ["Verified badges", "Experience", "Price & timing"],
      },
      {
        title: "Agree on the details, together",
        description:
          "Once you choose a professional, you both confirm the price, scope, start date and duration. The job is assigned only after both confirmations.",
        icon: Handshake,
        points: ["Price", "Scope", "Start date", "Duration"],
        note: {
          icon: LockKeyhole,
          text: "Your exact address and phone number stay private until you've both confirmed.",
        },
      },
    ],
  },
  {
    label: "Once work begins",
    title: "Stay in the loop until it's done right.",
    description:
      "Keep talking, keep track and only sign off when you're happy with the result.",
    steps: [
      {
        title: "Stay informed as work moves forward",
        description:
          "Private messages and progress updates keep you connected with your professional from start to finish.",
        icon: MessagesSquare,
        points: ["Private messages", "Progress updates"],
      },
      {
        title: "Inspect and approve",
        description:
          "When the work is finished, you inspect it first. Then approve it, request a correction or raise a dispute.",
        icon: ClipboardCheck,
        points: ["Approve", "Request a correction", "Raise a dispute"],
      },
      {
        title: "Help good work get recognised",
        description:
          "Leave one review after the job is complete. Your experience helps the next customer choose with confidence.",
        icon: Star,
        points: ["Quality", "Professionalism", "Communication", "Punctuality"],
      },
    ],
  },
];

/** Steps are numbered continuously across phases: the number each phase starts at. */
const PHASE_START = PHASES.map((_, index) =>
  PHASES.slice(0, index).reduce(
    (count, phase) => count + phase.steps.length,
    1,
  ),
);

export function JourneySection() {
  return (
    <section
      aria-labelledby="journey-heading"
      className="bg-white py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="journey-heading"
            align="center"
            eyebrow="Step by step"
            title="From first post to final review."
            description="Here's exactly what happens at each stage, and how you stay in control the whole way."
          />
        </Reveal>

        <div className="mt-14 space-y-16 sm:mt-20 lg:space-y-24">
          {PHASES.map((phase, phaseIndex) => (
            <div
              key={phase.label}
              className="grid gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Phase intro, pinned while its steps scroll past */}
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p className="text-sm font-semibold tracking-wide text-brand-600 uppercase">
                    Part {phaseIndex + 1} &middot; {phase.label}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-balance text-stone-900 sm:text-3xl">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-stone-600">
                    {phase.description}
                  </p>
                </div>
              </Reveal>

              <ol className="lg:col-span-8">
                {phase.steps.map((step, index) => (
                  <StepItem
                    key={step.title}
                    step={step}
                    number={PHASE_START[phaseIndex] + index}
                    last={index === phase.steps.length - 1}
                  />
                ))}
              </ol>
            </div>
          ))}
        </div>

        <Reveal className="mt-16 flex flex-col items-center gap-3 text-center sm:mt-20 sm:flex-row sm:justify-center sm:gap-4">
          <ButtonLink href={ROUTES.postJob} size="lg" fullWidthOnMobile>
            Post your first job
            <ArrowUpRight aria-hidden />
          </ButtonLink>
          <p className="text-sm text-stone-500">
            Free to post. No obligation to accept.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

function StepItem({
  step,
  number,
  last,
}: {
  step: Step;
  number: number;
  last: boolean;
}) {
  const { icon: Icon, note } = step;
  const NoteIcon = note?.icon;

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

        <div className="rounded-2xl border border-stone-200 bg-stone-50/60 p-5 transition duration-300 hover:border-brand-200 hover:bg-white hover:shadow-xl hover:shadow-stone-900/5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <h4 className="text-lg font-semibold text-stone-900 sm:text-xl">
              <span className="sr-only">Step {number}: </span>
              {step.title}
            </h4>
            <span
              aria-hidden
              className="text-3xl leading-none font-bold text-stone-200 tabular-nums transition-colors duration-300 group-hover:text-brand-200 sm:text-4xl"
            >
              {String(number).padStart(2, "0")}
            </span>
          </div>
          <p className="mt-2 max-w-2xl leading-relaxed text-stone-600">
            {step.description}
          </p>

          {step.points && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {step.points.map((point) => (
                <li
                  key={point}
                  className="rounded-full bg-white px-3 py-1 text-[13px] font-medium text-stone-700 ring-1 ring-stone-200"
                >
                  {point}
                </li>
              ))}
            </ul>
          )}

          {note && NoteIcon && (
            <p className="mt-5 flex items-start gap-3 rounded-xl bg-stone-900 p-4 text-[15px] leading-relaxed text-stone-200">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
                <NoteIcon className="size-4" aria-hidden />
              </span>
              <span className="pt-1">{note.text}</span>
            </p>
          )}
        </div>
      </Reveal>
    </li>
  );
}
