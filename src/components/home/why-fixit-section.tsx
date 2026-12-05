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

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const FEATURES: Feature[] = [
  {
    title: "Professionals you can trust",
    description:
      "Verified badges make it clear who has passed our document review.",
    icon: BadgeCheck,
  },
  {
    title: "Your privacy comes first",
    description:
      "Your exact address and contact details stay private until you both confirm.",
    icon: LockKeyhole,
  },
  {
    title: "Choose with confidence",
    description:
      "Compare private proposals, not just prices, and find the right person for you.",
    icon: Scale,
  },
  {
    title: "Stay connected",
    description:
      "Clear arrangements and a shared understanding, from start to finish.",
    icon: MessagesSquare,
  },
  {
    title: "Your approval matters",
    description:
      "Inspect completed work and request corrections before giving approval.",
    icon: ThumbsUp,
  },
  {
    title: "Support when it matters",
    description:
      "A clear dispute process to help both customers and professionals.",
    icon: LifeBuoy,
  },
];

export function WhyFixItSection() {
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
            eyebrow="The FixIT difference"
            title="Good work begins with trust."
            description="Every part of FixIT is designed to keep you safe, informed and in control, from the first quotation to the final approval."
          />
          <ButtonLink
            href={ROUTES.postJob}
            size="lg"
            className="mt-8"
            fullWidthOnMobile
          >
            Get started
            <ArrowUpRight aria-hidden />
          </ButtonLink>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {FEATURES.map(({ title, description, icon: Icon }, index) => (
            <li key={title}>
              <Reveal delay={(index % 2) * 100 + Math.floor(index / 2) * 80} className="h-full">
                <div className="group flex h-full gap-4 rounded-2xl bg-white/[0.04] p-5 sm:block ring-1 ring-white/10 transition duration-300 hover:bg-white/[0.07] hover:ring-brand-500/40">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/25 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white sm:mt-4">{title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-stone-400">
                      {description}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
