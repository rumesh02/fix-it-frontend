import Image from "next/image";
import { HeartHandshake, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { getI18n } from "@/i18n/server";

export async function AboutHero() {
  const { m, L } = await getI18n();
  return (
    <section
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden bg-stone-50 pt-12 pb-20 sm:pt-16 sm:pb-24"
    >
      {/* Decorative warm glow */}
      <div
        aria-hidden
        className="animate-float-slow absolute -top-40 -right-32 -z-10 size-[32rem] rounded-full bg-brand-200/40 blur-3xl"
      />

      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-6">
          <Eyebrow icon={<HeartHandshake aria-hidden />}>
            {L((m) => m.about.hero.eyebrow, undefined, "start")}
          </Eyebrow>
          <h1
            id="about-heading"
            data-fit="about.hero.title"
            className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-balance text-stone-900 sm:text-5xl lg:text-6xl"
          >
            {m.about.hero.title}{" "}
            <span className="block text-brand-600">{m.about.hero.titleAccent}</span>
          </h1>
          <p
            data-fit="about.hero.text"
            className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600 sm:text-xl"
          >
            {m.about.hero.text}
          </p>
        </Reveal>

        {/* Photo mosaic (decorative) */}
        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-5 grid-rows-2 gap-3 sm:gap-4">
            <Reveal
              variant="zoom-in"
              delay={100}
              className="relative col-span-3 row-span-2 aspect-3/4 overflow-hidden rounded-3xl bg-stone-200 shadow-xl shadow-stone-900/10"
            >
              <Image
                src="/images/hero.jpg"
                alt=""
                fill
                preload
                sizes="(min-width: 1024px) 22rem, 60vw"
                className="object-cover object-[72%_center]"
              />
            </Reveal>
            <Reveal
              variant="zoom-in"
              delay={200}
              className="relative col-span-2 overflow-hidden rounded-3xl bg-stone-200 shadow-xl shadow-stone-900/10"
            >
              <Image
                src="/images/service-carpentry.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 15rem, 40vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal
              variant="zoom-in"
              delay={300}
              className="relative col-span-2 overflow-hidden rounded-3xl bg-stone-200 shadow-xl shadow-stone-900/10"
            >
              <Image
                src="/images/service-plumbing.jpeg"
                alt=""
                fill
                sizes="(min-width: 1024px) 15rem, 40vw"
                className="object-cover"
              />
            </Reveal>
          </div>

          <div
            aria-hidden
            className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white/90 p-3 pr-5 shadow-xl ring-1 shadow-stone-900/10 ring-stone-200 backdrop-blur-md sm:left-8"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-brand-600 text-white">
              <MapPin className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-bold text-stone-900">
                {L((m) => m.about.hero.badgeTitle, undefined, "start")}
              </span>
              <span className="block text-xs text-stone-500">
                {L((m) => m.about.hero.badgeText, undefined, "start")}
              </span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
