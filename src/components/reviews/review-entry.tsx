import { Reply } from "lucide-react";
import { formatDate, workFieldName } from "@/components/profile/labels";
import type { ReviewItem } from "@/types/review";
import { AREA_LABELS, Stars, formatStars } from "./stars";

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
  const areas = (
    ["quality", "professionalism", "communication", "punctuality"] as const
  ).map((area) => ({ area, stars: review.scores[area] }));
  return (
    <article>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Stars value={review.scores.overall} className="text-xl" />
        <span className="text-[15px] font-semibold text-stone-900">
          {formatStars(review.scores.overall)} overall
        </span>
      </div>
      <p className="mt-1 text-sm text-stone-500">
        {[
          showReviewer && review.reviewer,
          workFieldName(review.category),
          formatDate(review.postedAt),
          review.editedAt && "edited",
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>
      {review.comment && (
        <p className="mt-3 text-[15px] whitespace-pre-line text-stone-800">
          {review.comment}
        </p>
      )}
      <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {areas.map(({ area, stars }) => (
          <div key={area} className="flex items-center justify-between gap-3">
            <dt className="text-sm text-stone-600">{AREA_LABELS[area]}</dt>
            <dd>
              <Stars value={stars} className="text-sm" />
            </dd>
          </div>
        ))}
      </dl>
      {review.reply && (
        <div className="mt-4 rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
          <p className="flex items-center gap-2 text-sm font-semibold text-stone-900">
            <Reply className="size-4 text-stone-500" aria-hidden />
            Reply from {workerName}
            {review.repliedAt && (
              <span className="font-normal text-stone-500">
                · {formatDate(review.repliedAt)}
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
