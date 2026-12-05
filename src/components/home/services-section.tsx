import Link from "next/link";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/services/service-card";
import { ROUTES } from "@/constants/routes";
import { SERVICE_CATEGORIES } from "@/constants/services";

/**
 * Desktop bento layout. Featured services get bigger tiles; everything else is
 * a single cell. The order of SERVICE_CATEGORIES is chosen so the grid fills
 * 4 columns x 3 rows with no gaps.
 */
const FEATURED: Record<string, { className: string; large?: boolean; sizes: string }> = {
  plumbing: {
    className: "lg:col-span-2 lg:row-span-2",
    large: true,
    sizes: "(min-width: 1024px) 50vw, 50vw",
  },
  painting: {
    className: "lg:col-span-2",
    sizes: "(min-width: 1024px) 50vw, 50vw",
  },
};

export function ServicesSection() {
  return (
    <section
      aria-labelledby="services-heading"
      className="bg-stone-50 py-16 sm:py-20"
    >
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="services-heading"
            eyebrow="Expert help for everyday life"
            title="What can we help you with?"
            description="From small fixes to bigger projects, find the right skills for your space."
          />
          <ArrowLink href={ROUTES.services} className="shrink-0 text-lg">
            Explore all services
          </ArrowLink>
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:auto-rows-[15rem] lg:grid-cols-4 xl:auto-rows-[16rem]">
          {SERVICE_CATEGORIES.map((service, index) => {
            const featured = FEATURED[service.slug];
            return (
              <li key={service.slug} className={featured?.className}>
                <Reveal variant="zoom-in" delay={index * 70} className="h-full">
                  <ServiceCard
                    service={service}
                    size={featured?.large ? "large" : "default"}
                    sizes={featured?.sizes}
                  />
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 text-center text-stone-600">
          Don&apos;t see what you need?{" "}
          <Link
            href={ROUTES.postJob}
            className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800"
          >
            Post a job
          </Link>{" "}
          and describe it in your own words.
        </p>
      </Container>
    </section>
  );
}
