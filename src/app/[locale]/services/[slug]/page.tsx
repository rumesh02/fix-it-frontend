import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { ROUTES, postJobHref, serviceHref } from "@/constants/routes";
import { SERVICE_CATEGORIES } from "@/constants/services";
import { publicMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

/** Waits for the address: every service's page is made ahead of time (proxy.ts turns away what isn't a service). */
export const instant = false;

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map(({ slug }) => ({ slug }));
}

async function findService(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const service = SERVICE_CATEGORIES.find((s) => s.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { slug } = await findService(params);
  const { m } = await getI18n();
  const { name, description } = m.serviceCatalog[slug];
  return publicMetadata(serviceHref(slug), { title: name, description });
}

/** One service: what it covers, and how to get someone for it. Every service card and footer link leads here. */
export default async function ServicePage({
  params,
}: PageProps<"/[locale]/services/[slug]">) {
  const { slug, image } = await findService(params);
  const { m, L, t } = await getI18n();
  const text = m.serviceCatalog[slug];

  return (
    <>
      <section
        aria-labelledby="service-heading"
        className="relative isolate overflow-hidden bg-stone-50 pt-12 pb-16 sm:pt-16 sm:pb-24"
      >
        {/* Decorative warm glow */}
        <div
          aria-hidden
          className="animate-float-slow absolute -top-40 -right-32 -z-10 size-[32rem] rounded-full bg-brand-200/40 blur-3xl"
        />

        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <Eyebrow icon={<ShieldCheck aria-hidden />}>
              {L((m) => m.servicesPage.eyebrow, undefined, "start")}
            </Eyebrow>
            <h1
              id="service-heading"
              data-fit="service.title"
              className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-balance text-stone-900 sm:text-5xl lg:text-6xl"
            >
              {text.name}
            </h1>
            <p
              data-fit="service.text"
              className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600 sm:text-xl"
            >
              {text.description}
            </p>

            <h2 data-fit="service.jobs.title" className="mt-8 font-bold text-stone-900">
              {t((m) => m.servicesPage.commonJobs, { service: text.name })}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {text.jobs.map((job, index) => (
                <li key={job} className="flex items-center gap-3 text-stone-700">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {L((m) => m.serviceCatalog[slug].jobs[index], undefined, "start")}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <ButtonLink href={postJobHref(slug)} size="lg" fullWidthOnMobile>
                {L((m) => m.nav.postJob)}
                <ArrowUpRight aria-hidden />
              </ButtonLink>
              <ArrowLink href={ROUTES.services} className="justify-center">
                {L((m) => m.footer.links.allServices)}
              </ArrowLink>
            </div>
          </Reveal>

          <Reveal variant="zoom-in" delay={100} className="lg:col-span-6">
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-stone-200 shadow-xl shadow-stone-900/10">
              <Image
                src={image}
                alt=""
                fill
                preload
                sizes="(min-width: 1280px) 36rem, (min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>
      <HowItWorksSection />
    </>
  );
}
