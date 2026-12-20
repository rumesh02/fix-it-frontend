import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { getI18n } from "@/i18n/server";

/** Editorial statement of what FixIT is for. */
export async function MissionSection() {
  const { m, L } = await getI18n();
  return (
    <section aria-label={m.about.mission.label} className="bg-white py-20 sm:py-28">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-3">
          <Eyebrow>{L((m) => m.about.mission.label, undefined, "start")}</Eyebrow>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-9">
          <p
            data-fit="about.mission"
            className="text-2xl leading-snug font-semibold tracking-tight text-balance text-stone-900 sm:text-3xl lg:text-4xl lg:leading-tight">
            {m.about.mission.lead}{" "}
            <span className="text-stone-400">{m.about.mission.rest}</span>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
