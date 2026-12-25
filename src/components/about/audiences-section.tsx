import { ArrowUpRight, Check, HardHat, House } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ROUTES } from "@/constants/routes";
import { getI18n } from "@/i18n/server";

/** What FixIT offers each side of the marketplace. */
export async function AudiencesSection() {
  const { m, L } = await getI18n();
  const a = m.about.audiences;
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
            eyebrow={L((m) => m.about.audiences.eyebrow)}
            title={a.title}
            description={a.description}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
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
                {L((m) => m.about.audiences.customersTag, undefined, "start")}
              </p>
              <h3
                data-fit="about.audience.title"
                className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl"
              >
                {a.customersTitle}
              </h3>
              <ul className="mt-6 space-y-3">
                {a.customerPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-stone-700"
                  >
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    <span data-fit="about.audience.point" className="min-w-0 flex-1">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <ButtonLink href={ROUTES.postJob} size="lg" fullWidthOnMobile>
                  {L((m) => m.nav.postJob)}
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
                {L((m) => m.about.audiences.providersTag, undefined, "start")}
              </p>
              <h3
                data-fit="about.audience.title"
                className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
              >
                {a.providersTitle}
              </h3>
              <ul className="mt-6 space-y-3">
                {a.providerPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-stone-300"
                  >
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-brand-400">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    <span data-fit="about.audience.point" className="min-w-0 flex-1">
                      {point}
                    </span>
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
                  {L((m) => m.footer.becomeProvider)}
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
