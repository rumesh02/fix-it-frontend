import { cn } from "@/lib/cn";
import type { Locale } from "./config";

/**
 * Short UI text (buttons, nav links, tabs, badges, labels) that keeps one size in both languages.
 * Both translations sit in the same grid cell; the other language's is hidden (visibility:hidden,
 * aria-hidden), so the box is always as big as the longer one and switching language moves nothing.
 * No hooks: works in Server and Client Components.
 */
/**
 * One line-height for both languages, at least as tall as either language's own, and top-aligned:
 * the line around the label then has the same height whatever the page's language.
 */
const BOX = "inline-block align-top leading-[1.65]";

export function StableLabel({
  en,
  si,
  active,
  align = "center",
  className,
}: {
  en: string;
  si: string;
  active: Locale;
  align?: "start" | "center" | "end";
  className?: string;
}) {
  // Same text in both languages (e.g. "FixIT", a number): nothing to stack.
  if (en === si) return <span className={cn(BOX, className)}>{en}</span>;
  const items = {
    start: "justify-items-start text-start",
    center: "justify-items-center text-center",
    end: "justify-items-end text-end",
  }[align];
  return (
    <span data-sl className={cn(BOX, "inline-grid", items, className)}>
      <span
        lang="en"
        aria-hidden={active !== "en" || undefined}
        className={cn("[grid-area:1/1]", active !== "en" && "invisible")}
      >
        {en}
      </span>
      <span
        lang="si"
        aria-hidden={active !== "si" || undefined}
        className={cn("[grid-area:1/1]", active !== "si" && "invisible")}
      >
        {si}
      </span>
    </span>
  );
}
