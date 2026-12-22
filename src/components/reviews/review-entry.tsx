"use client";

import type { ReactNode } from "react";
import { EyeOff, Reply } from "lucide-react";
import { workFieldName } from "@/components/profile/labels";
import { useI18n } from "@/i18n/client";
import type { ReviewItem } from "@/types/review";
import { Stars, formatStars } from "./stars";

/** Says that FixIT has hidden a review or a reply. Never on public pages: hidden reviews aren't there. */
function HiddenNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 ring-1 ring-amber-200">
      <EyeOff className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span className="min-w-0 flex-1 break-words">{children}</span>
    </p>
  );
}

/** One review: overall stars, the four areas, the comment and the worker's reply. */
export function ReviewEntry({
  review,
  workerName,
  showReviewer = true,
}: {
  review: ReviewItem;
  workerName: string;
  showReviewer?: boolean;
}) {
  const { m, t, f } = useI18n();
  const areas = (
    ["quality", "professionalism", "communication", "punctuality"] as const
  ).map((area) => ({ area, stars: review.scores[area] }));
  return (
    <article>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Stars value={review.scores.overall} className="text-xl" />
        <span className="text-[15px] font-semibold text-stone-900">
          {t((m) => m.reviews.overall, { value: formatStars(review.scores.overall) })}
        </span>
      </div>
      <p className="mt-1 text-sm text-stone-500">
        {[
          showReviewer && review.reviewer,
          workFieldName(m, review.category),
          f.date(review.postedAt),
          review.editedAt && m.reviews.edited,
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>
      {review.hidden && (
        <HiddenNote>
          {review.hiddenReason
            ? t((m) => m.reviews.hiddenYours, { reason: review.hiddenReason })
            : m.reviews.hiddenReview}
        </HiddenNote>
      )}
      {review.comment && (
        <p className="mt-3 text-[15px] whitespace-pre-line text-stone-800">
          {review.comment}
        </p>
      )}
      <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {areas.map(({ area, stars }) => (
          <div key={area} className="flex items-center justify-between gap-3">
            <dt className="text-sm text-stone-600">{m.reviews.areas[area]}</dt>
            <dd>
              <Stars value={stars} className="text-sm" />
            </dd>
          </div>
        ))}
      </dl>
      {review.replyHidden && (
        <HiddenNote>
          {review.replyHiddenReason
            ? t((m) => m.reviews.hiddenYours, { reason: review.replyHiddenReason })
            : m.reviews.hiddenReply}
        </HiddenNote>
      )}
      {review.reply && (
        <div className="mt-4 rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
          <p className="flex items-center gap-2 text-sm font-semibold text-stone-900">
            <Reply className="size-4 text-stone-500" aria-hidden />
            {t((m) => m.reviews.replyFrom, { name: workerName })}
            {review.repliedAt && (
              <span className="font-normal text-stone-500">
                · {f.date(review.repliedAt)}
              </span>
            )}
          </p>
          <p className="mt-2 text-[15px] whitespace-pre-line text-stone-700">
            {review.reply}
          </p>
        </div>
      )}
    </article>
  );
}
