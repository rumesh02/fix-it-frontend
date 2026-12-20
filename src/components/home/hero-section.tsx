import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HeroTrustCard } from "@/components/home/hero-trust-card";
import { ROUTES } from "@/constants/routes";
import { getI18n } from "@/i18n/server";

export async function HeroSection() {
  const { m, L } = await getI18n();
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-stone-900 text-white"
    >
      {/* Background image (decorative) */}
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      {/* Overlays keep the text readable on every screen size */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-stone-950/70 lg:bg-transparent lg:bg-linear-to-r lg:from-stone-950/90 lg:via-stone-950/60 lg:to-stone-950/10"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-t from-stone-950/70 to-transparent"
      />

      <Container className="pt-32 pb-20 sm:pt-36 lg:pb-28">
        <div className="max-w-2xl">
          <Eyebrow tone="dark" icon={<ShieldCheck aria-hidden />}>
            {L((m) => m.meta.tagline, undefined, "start")}
          </Eyebrow>

          <h1
            id="hero-heading"
            data-fit="hero.title"
            className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {m.home.hero.title}{" "}
            <span className="text-brand-400">{m.home.hero.titleAccent}</span>
          </h1>

          <p
            data-fit="hero.text"
            className="mt-6 max-w-xl text-lg leading-relaxed text-stone-200 sm:text-xl"
          >
            {m.home.hero.text}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href={ROUTES.postJob} size="lg" fullWidthOnMobile>
              {L((m) => m.nav.postJob)}
              <ArrowUpRight aria-hidden />
            </ButtonLink>
            <ButtonLink
              href={ROUTES.becomeProvider}
              size="lg"
              variant="outline-light"
              fullWidthOnMobile
            >
              {L((m) => m.footer.becomeProvider)}
              <ArrowRight aria-hidden />
            </ButtonLink>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-stone-300 sm:text-base">
            <MapPin className="size-4 shrink-0 text-brand-400" aria-hidden />
            <span data-fit="hero.connecting" className="min-w-0 flex-1">
              {m.home.hero.connecting}
            </span>
          </p>
        </div>
      </Container>

      {/* Trust card: only on large screens where there is room beside the text */}
      <div className="absolute inset-x-0 bottom-10 hidden xl:block">
        <Container className="flex justify-end">
          <HeroTrustCard
            title={m.home.hero.trustTitle}
            description={m.home.hero.trustText}
          />
        </Container>
      </div>
    </section>
  );
}
