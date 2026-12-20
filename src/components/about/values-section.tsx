import {
  BadgeCheck,
  Handshake,
  LockKeyhole,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getI18n } from "@/i18n/server";

/** One icon per value; the texts are in about.values.items, in the same order. */
const ICONS: LucideIcon[] = [UserRoundCheck, BadgeCheck, LockKeyhole, Handshake];

export async function ValuesSection() {
  const { m, L } = await getI18n();
  return (
    <section
      aria-labelledby="values-heading"
      className="bg-stone-50 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="values-heading"
            eyebrow={L((m) => m.about.values.eyebrow, undefined, "start")}
            title={m.about.values.title}
            description={m.about.values.description}
          />
        </Reveal>

        <ul className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {m.about.values.items.map(({ title, description }, index) => {
            const Icon = ICONS[index];
            return (
            <li key={index}>
              <Reveal delay={index * 100} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/5 hover:ring-brand-200 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <span
                    aria-hidden
                    className="absolute top-5 right-6 text-4xl leading-none font-bold text-stone-100 tabular-nums transition-colors duration-300 group-hover:text-brand-100"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="relative grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3
                    data-fit="about.value.title"
                    className="relative mt-6 text-lg font-semibold text-stone-900"
                  >
                    {title}
                  </h3>
                  <p
                    data-fit="about.value.text"
                    className="relative mt-2 text-[15px] leading-relaxed text-stone-600"
                  >
                    {description}
                  </p>
                </div>
              </Reveal>
            </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
