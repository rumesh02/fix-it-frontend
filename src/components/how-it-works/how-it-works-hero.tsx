import { ArrowUpRight, Sparkles } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { HowItWorksVisual } from "@/components/how-it-works/how-it-works-visual";
import { ROUTES } from "@/constants/routes";
import { getI18n } from "@/i18n/server";

export async function HowItWorksHero() {
  const { m, L } = await getI18n();
  return (
    <section
      aria-labelledby="how-it-works-page-heading"
      className="relative isolate overflow-hidden bg-stone-50 pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Decorative warm glow */}
      <div
        aria-hidden
        className="animate-float-slow absolute -top-40 -right-32 -z-10 size-[32rem] rounded-full bg-brand-200/40 blur-3xl"
      />

      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <Eyebrow icon={<Sparkles aria-hidden />}>
            {L((m) => m.howPage.eyebrow, undefined, "start")}
          </Eyebrow>
          <h1
            id="how-it-works-page-heading"
            data-fit="howPage.title"
            className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-balance text-stone-900 sm:text-5xl lg:text-6xl"
          >
            {m.howPage.title}{" "}
            <span className="block text-brand-600">{m.howPage.titleAccent}</span>
          </h1>
          <p
            data-fit="howPage.text"
            className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600 sm:text-xl"
          >
            {m.howPage.text}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <ButtonLink href={ROUTES.postJob} size="lg" fullWidthOnMobile>
              {L((m) => m.howPage.postFirst)}
              <ArrowUpRight aria-hidden />
            </ButtonLink>
            <ArrowLink href={ROUTES.services} className="justify-center">
              {L((m) => m.howPage.browse)}
            </ArrowLink>
          </div>
        </Reveal>

        <Reveal
          variant="zoom-in"
          delay={150}
          className="mx-auto w-full max-w-md px-4 sm:px-0 lg:col-span-5"
        >
          <HowItWorksVisual />
        </Reveal>
      </Container>
    </section>
  );
}
