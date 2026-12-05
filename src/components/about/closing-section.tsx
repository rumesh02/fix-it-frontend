import { MapPin } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ROUTES } from "@/constants/routes";

/** Closing statement of the About page. */
export function ClosingSection() {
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
              className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              Built for Sri Lanka.{" "}
              <span className="text-brand-200">Built around trust.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-brand-50">
              We&apos;d love to hear from you, whether you have a question, an
              idea or a job that needs doing.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <ButtonLink
                href={ROUTES.contact}
                variant="white"
                size="lg"
                fullWidthOnMobile
              >
                Get in touch
              </ButtonLink>
              <ArrowLink
                href={ROUTES.howItWorks}
                className="text-white hover:text-brand-100"
              >
                See how it works
              </ArrowLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
