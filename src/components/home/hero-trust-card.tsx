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
        "flex max-w-sm items-center gap-4 rounded-2xl bg-stone-950/55 p-5 text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-md",
        className,
      )}
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-600">
        <ShieldCheck className="size-6" aria-hidden />
      </span>
      <div>
        <p className="font-bold">{title}</p>
        <p className="mt-1 text-sm text-stone-300">{description}</p>
      </div>
    </div>
  );
}
