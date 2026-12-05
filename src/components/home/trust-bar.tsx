import {
  CircleDollarSign,
  HeartHandshake,
  LockKeyhole,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";

type TrustPoint = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const TRUST_POINTS: TrustPoint[] = [
  {
    title: "Verified professionals",
    description: "Confidence in who you choose",
    icon: ShieldCheck,
  },
  {
    title: "Private quotations",
    description: "Your offers, just for you",
    icon: LockKeyhole,
  },
  {
    title: "Free job posting",
    description: "No cost to get started",
    icon: CircleDollarSign,
  },
  {
    title: "You're in control",
    description: "Pick the right fit for your job",
    icon: HeartHandshake,
  },
];

/** Strip of key benefits shown directly below the hero. */
export function TrustBar() {
  return (
    <section aria-label="Why use FixIT" className="border-b border-stone-200 bg-white">
      <Container>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-6 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-stone-200 lg:py-10">
          {TRUST_POINTS.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex items-center gap-4 lg:px-6 lg:first:pl-0 lg:last:pr-0">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                <Icon className="size-6" aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-stone-900">{title}</p>
                <p className="mt-0.5 text-sm text-stone-600">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
