import type { Metadata } from "next";
import { MessagesSquare, ShieldCheck } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { ServiceExplorer } from "@/components/services/service-explorer";
import { ROUTES } from "@/constants/routes";
import { SERVICE_CATEGORIES } from "@/constants/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Browse trusted professionals for plumbing, electrical, air conditioning, painting, carpentry, cleaning, construction and appliance repair in Sri Lanka.",
};

export default function ServicesPage() {
  return (
    <section
      aria-labelledby="services-page-heading"
      className="relative isolate overflow-hidden bg-stone-50 pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Decorative warm glow behind the heading */}
      <div
        aria-hidden
        className="animate-float-slow absolute -top-40 -right-32 -z-10 size-[32rem] rounded-full bg-brand-200/40 blur-3xl"
      />

      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow icon={<ShieldCheck aria-hidden />}>
            The right skills, closer to home
          </Eyebrow>
          <h1
            id="services-page-heading"
            className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-balance text-stone-900 sm:text-5xl lg:text-6xl"
          >
            Expert help for <span className="text-brand-600">every space.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-600 sm:text-xl">
            From an everyday repair to your next big project. Pick a service,
            post your job and compare quotations from trusted professionals.
          </p>
        </Reveal>

        <ServiceExplorer
          services={SERVICE_CATEGORIES}
          // For jobs that don't fit neatly into one category
          footer={
            <Reveal className="mt-14">
              <div className="grid items-center gap-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200 sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:gap-8 lg:p-10">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <MessagesSquare className="size-7" aria-hidden />
                </span>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-stone-900">
                    Not sure which service fits your job?
                  </h2>
                  <p className="mt-2 max-w-2xl leading-relaxed text-stone-600">
                    Describe it in your own words. Professionals who can help
                    will send you quotations to compare.
                  </p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                  <ButtonLink href={ROUTES.postJob} size="lg" fullWidthOnMobile>
                    Describe your job
                  </ButtonLink>
                  <ArrowLink
                    href={ROUTES.howItWorks}
                    className="justify-center"
                  >
                    How it works
                  </ArrowLink>
                </div>
              </div>
            </Reveal>
          }
        />
      </Container>
    </section>
  );
}
