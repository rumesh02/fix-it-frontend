import {
  ArrowUpRight,
  CircleCheckBig,
  ClipboardList,
  MessageSquareQuote,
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
};

const STEPS: Step[] = [
  {
    title: "Post your job",
    description: "Tell us what you need, where you are and when you need it.",
    icon: ClipboardList,
  },
  {
    title: "Receive quotations",
    description: "Skilled professionals send you their private offers.",
    icon: MessageSquareQuote,
  },
  {
    title: "Compare & choose",
    description: "Review experience, profiles and prices. The choice is yours.",
    icon: UserCheck,
  },
  {
    title: "Get it done",
    description: "Confirm the details together and bring your project to life.",
    icon: CircleCheckBig,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 bg-white py-16 sm:py-20"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="how-it-works-heading"
            align="center"
            eyebrow="A simpler way to get things done"
            title={<>From &ldquo;needs fixing&rdquo; to &ldquo;all done&rdquo;.</>}
            description="Four simple steps. The right professional. One less thing to worry about."
          />
        </Reveal>

        <div className="relative mt-12 lg:mt-16">
          {/* Connecting line behind the step numbers (desktop) */}
          <Reveal
            variant="line-x"
            delay={200}
            className="absolute top-[43px] right-[12.5%] left-[12.5%] hidden h-0.5 origin-left bg-linear-to-r from-brand-200 via-brand-400 to-brand-200 lg:block"
          />

          <ol className="relative grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {STEPS.map(({ title, description, icon: Icon }, index) => (
              <li key={title}>
                <Reveal delay={index * 120} className="h-full">
                  <div className="group flex h-full gap-4 rounded-2xl border border-stone-200 bg-stone-50/60 p-5 transition duration-300 hover:border-brand-200 hover:bg-white hover:shadow-xl hover:shadow-stone-900/5 lg:flex-col lg:items-center lg:border-transparent lg:bg-transparent lg:p-4 lg:text-center lg:hover:border-stone-200">
                    <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg ring-6 shadow-brand-600/25 ring-white transition-transform duration-300 group-hover:-rotate-6 lg:rounded-full">
                      <Icon className="size-6" aria-hidden />
                      <span className="absolute -top-1.5 -right-1.5 grid size-6 place-items-center rounded-full bg-stone-900 text-xs font-bold text-white ring-2 ring-white">
                        {index + 1}
                      </span>
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-stone-900 lg:mt-3">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-stone-600">
                        {description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={300} className="mt-10 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:gap-4">
          <ButtonLink href={ROUTES.postJob} size="lg" fullWidthOnMobile>
            Post your job for free
            <ArrowUpRight aria-hidden />
          </ButtonLink>
          <p className="text-sm text-stone-500">It only takes a couple of minutes.</p>
        </Reveal>
      </Container>
    </section>
  );
}
