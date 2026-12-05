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

type Value = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const VALUES: Value[] = [
  {
    title: "Honest profiles",
    description:
      "Experience and past work shown as they are, so you can judge for yourself.",
    icon: UserRoundCheck,
  },
  {
    title: "Transparent verification",
    description:
      "A clear Verified badge for professionals whose documents we've reviewed.",
    icon: BadgeCheck,
  },
  {
    title: "Private contact details",
    description:
      "Your address and phone number stay private until a job is confirmed.",
    icon: LockKeyhole,
  },
  {
    title: "Arrangements both confirm",
    description:
      "Price, scope and timing are agreed by both sides before any work begins.",
    icon: Handshake,
  },
];

export function ValuesSection() {
  return (
    <section
      aria-labelledby="values-heading"
      className="bg-stone-50 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="values-heading"
            eyebrow="What we stand for"
            title="Trust starts with clarity."
            description="Four commitments shape every part of FixIT, for customers and professionals alike."
          />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {VALUES.map(({ title, description, icon: Icon }, index) => (
            <li key={title}>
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
                  <h3 className="relative mt-6 text-lg font-semibold text-stone-900">
                    {title}
                  </h3>
                  <p className="relative mt-2 text-[15px] leading-relaxed text-stone-600">
                    {description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
