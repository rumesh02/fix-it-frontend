import { MapPin } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ROUTES } from "@/constants/routes";
import { getI18n } from "@/i18n/server";

/** Closing statement of the About page. */
export async function ClosingSection() {
  const { m, L } = await getI18n();
  return (
    <section
      aria-labelledby="closing-heading"
      className="bg-white pb-16 sm:pb-24"
    >
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-brand-600 via-brand-700 to-brand-800 px-6 py-14 text-center text-white shadow-2xl shadow-brand-900/20 sm:px-10 sm:py-20">
            <div
              aria-hidden
              className="animate-float-slow absolute -bottom-32 -left-24 -z-10 size-96 rounded-full bg-brand-400/30 blur-3xl"
            />
            <MapPin
              aria-hidden
              strokeWidth={1}
              className="absolute -top-8 -right-8 -z-10 size-64 rotate-12 text-white/10"
            />

            <h2
              id="closing-heading"
              data-fit="about.closing.title"
              className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              {m.about.closing.title}{" "}
              <span className="text-brand-200">{m.about.closing.titleAccent}</span>
            </h2>
            <p
              data-fit="about.closing.text"
              className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-brand-50"
            >
              {m.about.closing.text}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <ButtonLink
                href={ROUTES.contact}
                variant="white"
                size="lg"
                fullWidthOnMobile
              >
                {L((m) => m.about.closing.contact)}
              </ButtonLink>
              <ArrowLink
                href={ROUTES.howItWorks}
                className="text-white hover:text-brand-100"
              >
                {L((m) => m.about.closing.how)}
              </ArrowLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
