import { ArrowUpRight, Check, HardHat, House } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ROUTES } from "@/constants/routes";

const CUSTOMER_POINTS = [
  "Explain what you need, in your own words",
  "Compare private quotations side by side",
  "Approve the work before you sign off",
];

const PROVIDER_POINTS = [
  "Find jobs near you",
  "Quote on your own terms",
  "Build a reputation with every job",
];

/** What FixIT offers each side of the marketplace. */
export function AudiencesSection() {
  return (
    <section
      aria-labelledby="audiences-heading"
      className="bg-white py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="audiences-heading"
            align="center"
            eyebrow="Built for both sides"
            title="Fair for everyone involved."
            description="Customers stay in control. Professionals get the opportunity to let their work speak for itself."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {/* Customers */}
          <Reveal delay={100} className="h-full">
            <div className="relative isolate flex h-full flex-col overflow-hidden rounded-3xl bg-stone-50 p-7 ring-1 ring-stone-200 sm:p-10">
              <House
                aria-hidden
                strokeWidth={1}
                className="absolute -right-8 -bottom-10 -z-10 size-56 text-stone-200/70"
              />
              <span className="grid size-12 place-items-center rounded-xl bg-brand-600 text-white">
                <House className="size-6" aria-hidden />
              </span>
              <p className="mt-6 text-sm font-semibold tracking-wide text-brand-700 uppercase">
                For customers
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                You stay in control.
              </h3>
              <ul className="mt-6 space-y-3">
                {CUSTOMER_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-stone-700"
                  >
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <ButtonLink href={ROUTES.postJob} size="lg" fullWidthOnMobile>
                  Post a Job
                  <ArrowUpRight aria-hidden />
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          {/* Professionals */}
          <Reveal delay={200} className="h-full">
            <div className="relative isolate flex h-full flex-col overflow-hidden rounded-3xl bg-stone-950 p-7 text-white sm:p-10">
              <div
                aria-hidden
                className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-brand-600/25 blur-3xl"
              />
              <HardHat
                aria-hidden
                strokeWidth={1}
                className="absolute -right-8 -bottom-10 -z-10 size-56 text-white/5"
              />
              <span className="grid size-12 place-items-center rounded-xl bg-white text-brand-700">
                <HardHat className="size-6" aria-hidden />
              </span>
              <p className="mt-6 text-sm font-semibold tracking-wide text-brand-400 uppercase">
                For professionals
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Let your work speak for itself.
              </h3>
              <ul className="mt-6 space-y-3">
                {PROVIDER_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-stone-300"
                  >
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-brand-400">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <ButtonLink
                  href={ROUTES.becomeProvider}
                  size="lg"
                  variant="outline-light"
                  fullWidthOnMobile
                >
                  Become a Provider
                  <ArrowUpRight aria-hidden />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
