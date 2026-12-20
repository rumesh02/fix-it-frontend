import {
  CircleDollarSign,
  HeartHandshake,
  LockKeyhole,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { getI18n } from "@/i18n/server";

/** One icon per point; the texts are in home.trust.points, in the same order. */
const ICONS: LucideIcon[] = [
  ShieldCheck,
  LockKeyhole,
  CircleDollarSign,
  HeartHandshake,
];

/** Strip of key benefits shown directly below the hero. */
export async function TrustBar() {
  const { m } = await getI18n();
  return (
    <section aria-label={m.home.trust.label} className="border-b border-stone-200 bg-white">
      <Container>
        <ul className="grid auto-rows-fr grid-cols-1 gap-x-8 gap-y-6 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-stone-200 lg:py-10">
          {m.home.trust.points.map(({ title, description }, index) => {
            const Icon = ICONS[index];
            return (
            <li key={index} className="flex items-center gap-4 lg:px-6 lg:first:pl-0 lg:last:pr-0">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                <Icon className="size-6" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p data-fit="trust.title" className="font-semibold text-stone-900">
                  {title}
                </p>
                <p data-fit="trust.text" className="mt-0.5 text-sm text-stone-600">
                  {description}
                </p>
              </div>
            </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
