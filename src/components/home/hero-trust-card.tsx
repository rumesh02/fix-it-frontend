import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";

type HeroTrustCardProps = {
  title: string;
  description: string;
  className?: string;
};

/** Frosted-glass card that sits on top of the hero image. */
export function HeroTrustCard({
  title,
  description,
  className,
}: HeroTrustCardProps) {
  return (
    <div
      className={cn(
        "flex w-sm max-w-full items-center gap-4 rounded-2xl bg-stone-950/55 p-5 text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-md",
        className,
      )}
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-600">
        <ShieldCheck className="size-6" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p data-fit="hero.trust.title" className="font-bold">
          {title}
        </p>
        <p data-fit="hero.trust.text" className="mt-1 text-sm text-stone-300">
          {description}
        </p>
      </div>
    </div>
  );
}
