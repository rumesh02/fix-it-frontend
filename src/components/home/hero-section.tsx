import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HeroTrustCard } from "@/components/home/hero-trust-card";
import { ROUTES } from "@/constants/routes";
import { siteConfig } from "@/config/site";

export function HeroSection() {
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
            {siteConfig.tagline}
          </Eyebrow>

          <h1
            id="hero-heading"
            className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Your Space Deserves the{" "}
            <span className="text-brand-400">Right Professional.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-200 sm:text-xl">
            Find trusted professionals for your home and business maintenance.
            Post a job, compare quotations and choose the right expert with
            confidence.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href={ROUTES.postJob} size="lg" fullWidthOnMobile>
              Post a Job
              <ArrowUpRight aria-hidden />
            </ButtonLink>
            <ButtonLink
              href={ROUTES.becomeProvider}
              size="lg"
              variant="outline-light"
              fullWidthOnMobile
            >
              Become a Provider
              <ArrowRight aria-hidden />
            </ButtonLink>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-stone-300 sm:text-base">
            <MapPin className="size-4 shrink-0 text-brand-400" aria-hidden />
            Connecting Sri Lankan customers with skilled professionals.
          </p>
        </div>
      </Container>

      {/* Trust card: only on large screens where there is room beside the text */}
      <div className="absolute inset-x-0 bottom-10 hidden xl:block">
        <Container className="flex justify-end">
          <HeroTrustCard
            title="Real skills. Reliable professionals."
            description="Care for every corner of your space."
          />
        </Container>
      </div>
    </section>
  );
}
