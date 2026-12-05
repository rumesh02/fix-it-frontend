import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

/** Editorial statement of what FixIT is for. */
export function MissionSection() {
  return (
    <section aria-label="Our mission" className="bg-white py-20 sm:py-28">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-3">
          <Eyebrow>Our mission</Eyebrow>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-9">
          <p className="text-2xl leading-snug font-semibold tracking-tight text-balance text-stone-900 sm:text-3xl lg:text-4xl lg:leading-tight">
            FixIT is being built to connect customers across Sri Lanka with
            skilled maintenance and repair professionals.{" "}
            <span className="text-stone-400">
              A place where you can explain what you need, compare private
              quotations and choose the person who feels right for your job.
            </span>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
