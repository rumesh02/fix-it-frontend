import Link from "@/i18n/navigation";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/services/service-card";
import { ROUTES } from "@/constants/routes";
import { SERVICE_CATEGORIES } from "@/constants/services";
import { getI18n } from "@/i18n/server";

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

export async function ServicesSection() {
  const { m, L } = await getI18n();
  return (
    <section
      aria-labelledby="services-heading"
      className="bg-stone-50 py-16 sm:py-20"
    >
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="services-heading"
            eyebrow={L((m) => m.home.services.eyebrow, undefined, "start")}
            title={m.home.services.title}
            description={m.home.services.description}
          />
          <ArrowLink href={ROUTES.services} className="shrink-0 text-lg">
            {L((m) => m.home.services.exploreAll, undefined, "start")}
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

        <p data-fit="services.more" className="mt-10 text-center text-stone-600">
          {m.home.services.notSee}{" "}
          <Link
            href={ROUTES.postJob}
            className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800"
          >
            {m.home.services.postJobLink}
          </Link>{" "}
          {m.home.services.inYourWords}
        </p>
      </Container>
    </section>
  );
}
