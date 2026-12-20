"use client";

import { useState } from "react";
import { Busy, FormAlert } from "@/components/forms/controls";
import { CardSkeleton, SectionCard } from "@/components/profile/parts";
import { Button } from "@/components/ui/button";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { getWorkerReviews } from "@/services/reviews";
import type { ReviewItem, ReviewSummary } from "@/types/review";
import { ReviewEntry } from "./review-entry";
import { Stars, formatStars } from "./stars";

const PAGE_SIZE = 5;

/** A worker's public reviews: the summary, then the newest reviews, with more on demand. */
export function WorkerReviews({
  workerId,
  workerName,
}: {
  workerId: number;
  workerName: string;
}) {
  const { result } = useApi(() => getWorkerReviews(workerId, 0, PAGE_SIZE));
  const { m, t } = useI18n();
  if (result.state === "loading") return <CardSkeleton className="h-56" />;
  if (result.state === "failed") {
    return (
      <SectionCard title={m.reviews.title}>
        <p className="text-stone-600">{m.reviews.loadFailed}</p>
      </SectionCard>
    );
  }
  const { summary, reviews } = result.data;
  return (
    <SectionCard title={m.reviews.title}>
      {summary.count === 0 ? (
        <p className="text-stone-600">
          {t((m) => m.reviews.noneFor, { name: workerName })}
        </p>
      ) : (
        <>
          <Summary summary={summary} />
          <ReviewList
            key={workerId}
            workerId={workerId}
            workerName={workerName}
            first={reviews.content}
            more={!reviews.last}
          />
        </>
      )}
    </SectionCard>
  );
}

function Summary({ summary }: { summary: ReviewSummary }) {
  const { m, L, p, f } = useI18n();
  const areas = (
    ["quality", "professionalism", "communication", "punctuality"] as const
  ).map((area) => ({ area, value: summary.areas[area] }));
  return (
    <div className="grid gap-6 border-b border-stone-200 pb-6 sm:grid-cols-[auto_1fr]">
      <div>
        <p className="text-5xl font-bold tracking-tight text-stone-900">
          {formatStars(summary.average)}
        </p>
        <Stars value={summary.average} className="mt-2 text-xl" />
        <p className="mt-1 text-sm text-stone-600">
          {p((m) => m.reviews.count, summary.count)}
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <ul className="space-y-1.5" aria-label={m.reviews.byStars}>
          {summary.stars.map(({ stars, count }) => (
            <li key={stars} className="flex items-center gap-3 text-sm">
              <span className="w-12 shrink-0 text-stone-600">
                {L((m) => (stars === 1 ? m.reviews.starsRow.one : m.reviews.starsRow.other), { count: stars }, "start")}
              </span>
              <span
                aria-hidden
                className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100"
              >
                <span
                  className="block h-full rounded-full bg-amber-400"
                  style={{ width: `${(count / summary.count) * 100}%` }}
                />
              </span>
              <span className="w-6 shrink-0 text-right text-stone-600">
                {f.number(count)}
              </span>
            </li>
          ))}
        </ul>
        <dl className="space-y-1.5 text-sm">
          {areas.map(({ area, value }) => (
            <div key={area} className="flex justify-between gap-3">
              <dt className="text-stone-600">{m.reviews.areas[area]}</dt>
              <dd className="font-semibold text-stone-900">
                {formatStars(value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function ReviewList({
  workerId,
  workerName,
  first,
  more: initialMore,
}: {
  workerId: number;
  workerName: string;
  first: ReviewItem[];
  more: boolean;
}) {
  const [reviews, setReviews] = useState(first);
  const [page, setPage] = useState(0);
  const [more, setMore] = useState(initialMore);
  const [loading, setLoading] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L } = useI18n();

  async function showMore() {
    setLoading(true);
    setProblem(null);
    try {
      const next = await getWorkerReviews(workerId, page + 1, PAGE_SIZE);
      const seen = new Set(reviews.map((r) => r.id));
      setReviews([
        ...reviews,
        ...next.reviews.content.filter((r) => !seen.has(r.id)),
      ]);
      setPage(page + 1);
      setMore(!next.reviews.last);
    } catch (error) {
      setProblem(errorMessage(error, m.reviews.moreFailed));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <ul className="divide-y divide-stone-200">
        {reviews.map((review) => (
          <li key={review.id} className="py-6 last:pb-0">
            <ReviewEntry review={review} workerName={workerName} />
          </li>
        ))}
      </ul>
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      {more && (
        <Button
          variant="outline"
          className="mt-6"
          onClick={showMore}
          disabled={loading}
        >
          {loading ? (
            <Busy>{L((m) => m.common.loading)}</Busy>
          ) : (
            L((m) => m.reviews.showMore)
          )}
        </Button>
      )}
    </>
  );
}
