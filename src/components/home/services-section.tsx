import Link from "next/link";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/services/service-card";
import { ROUTES } from "@/constants/routes";
import { SERVICE_CATEGORIES } from "@/constants/services";

export function ServicesSection() {
  return (
    <section
      aria-labelledby="services-heading"
      className="bg-stone-50 py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="services-heading"
            eyebrow="Expert help for everyday life"
            title="What can we help you with?"
            description="From small fixes to bigger projects, find the right skills for your space."
          />
          <ArrowLink href={ROUTES.services} className="shrink-0 text-lg">
            Explore all services
          </ArrowLink>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {SERVICE_CATEGORIES.map((service) => (
            <li key={service.slug}>
              <ServiceCard service={service} />
            </li>
          ))}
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
