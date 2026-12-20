import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  /** Used as the heading's id so the section can be labelled by it. */
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  /** "dark" when the section has a dark background. */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Eyebrow + h2 + intro text, used at the top of page sections. With an id, the title and intro get
 * data-fit ids, so they keep one height in both languages (see src/i18n/fit.css).
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "w-full max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        data-fit={id && `${id}.title`}
        className={cn(
          "mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl",
          tone === "dark" ? "text-white" : "text-stone-900",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          data-fit={id && `${id}.desc`}
          className={cn(
            "mt-4 text-lg leading-relaxed",
            tone === "dark" ? "text-stone-300" : "text-stone-600",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
