"use client";

import { useId, type ReactNode } from "react";
import { Star } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import type { Rating } from "@/types/review";

// The names of the five review areas are in m.reviews.areas; the words for 1–5 stars in m.reviews.starWords.

/** Five stars, filled up to `value` (rounded to the nearest whole star). */
export function Stars({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const filled = Math.round(value);
  const { t } = useI18n();
  return (
    <span
      role="img"
      aria-label={t((m) => m.reviews.outOf5, { value: formatStars(value) })}
      className={cn("inline-flex shrink-0 gap-0.5", className)}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(
            "size-[1em]",
            i <= filled
              ? "fill-amber-400 text-amber-400"
              : "fill-stone-200 text-stone-200",
          )}
        />
      ))}
    </span>
  );
}

/** "4.5 ★ (12 reviews)", or "No reviews yet". */
export function RatingBadge({
  rating,
  className,
  dark,
}: {
  rating: Rating;
  className?: string;
  dark?: boolean;
}) {
  const { L, p } = useI18n();
  if (rating.count === 0) {
    return (
      <span
        className={cn(
          "text-sm",
          dark ? "text-white/70" : "text-stone-500",
          className,
        )}
      >
        {L((m) => m.reviews.noReviews, undefined, "start")}
      </span>
    );
  }
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm", className)}>
      <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden />
      <span
        className={cn("font-semibold", dark ? "text-white" : "text-stone-900")}
      >
        {formatStars(rating.average)}
      </span>
      <span className={dark ? "text-white/70" : "text-stone-500"}>
        ({p((m) => m.reviews.count, rating.count)})
      </span>
    </span>
  );
}

/** Pick 1–5 stars: a radio group, so it works with the keyboard and screen readers. */
export function StarInput({
  label,
  value,
  onChange,
  error,
}: {
  label: ReactNode;
  value: number;
  onChange: (value: number) => void;
  error?: string;
}) {
  const name = useId();
  const { m, p } = useI18n();
  const words = m.reviews.starWords;
  return (
    <fieldset>
      <legend className="text-[15px] font-medium text-stone-900">
        {label}
      </legend>
      <div className="mt-1 flex items-center gap-3">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((i) => (
            <label
              key={i}
              className="grid size-11 cursor-pointer place-items-center rounded-full has-focus-visible:outline-2 has-focus-visible:outline-brand-500"
            >
              <input
                type="radio"
                name={name}
                value={i}
                checked={value === i}
                onChange={() => onChange(i)}
                className="sr-only"
              />
              <Star
                aria-hidden
                className={cn(
                  "size-7 transition-colors",
                  i <= value
                    ? "fill-amber-400 text-amber-400"
                    : "fill-transparent text-stone-300 hover:text-amber-300",
                )}
              />
              <span className="sr-only">
                {p((m) => m.reviews.starOption, i, { word: words[i] })}
              </span>
            </label>
          ))}
        </div>
        <span className="text-sm text-stone-600" aria-hidden>
          {value ? words[value] : ""}
        </span>
      </div>
      {error && <p className="mt-1 text-sm text-red-700">{error}</p>}
    </fieldset>
  );
}

export function formatStars(value: number) {
  return value.toFixed(1);
}
