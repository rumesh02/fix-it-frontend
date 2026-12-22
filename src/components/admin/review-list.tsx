"use client";

import { useState } from "react";
import { Eye, EyeOff, Reply } from "lucide-react";
import { Busy, FormAlert } from "@/components/forms/controls";
import { Stars } from "@/components/reviews/stars";
import { Button } from "@/components/ui/button";
import { adminJobHref, adminUserHref } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import Link from "@/i18n/navigation";
import {
  ADMIN_LIMITS,
  hideReview,
  listReviews,
  restoreReview,
} from "@/services/admin";
import type { AdminReviewItem, ReviewPart } from "@/types/admin";
import {
  AdminHeading,
  AdminLoad,
  EmptyList,
  FilterChips,
  Pager,
  ReasonForm,
  SearchBox,
  useAction,
} from "./admin-parts";

const FILTERS = ["all", "low", "hidden"] as const;

/** /admin/reviews: hide an abusive review or reply, or show it again. */
export function ReviewList() {
  const [show, setShow] = useState<(typeof FILTERS)[number]>("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const { result, reload, set } = useApi(() => listReviews(show, q, page));
  const { m, L } = useI18n();
  const x = m.admin.reviews;

  /** Applies a filter and starts again from the first page. */
  function change(apply: () => void) {
    apply();
    setPage(0);
    reload();
  }

  return (
    <div className="space-y-6">
      <AdminHeading title={x.title} intro={x.intro} />
      <SearchBox
        label={x.searchLabel}
        onSearch={(next) => change(() => setQ(next))}
      />
      <FilterChips
        legend={m.admin.shared.show}
        name="show"
        value={show}
        options={FILTERS.map((value) => ({
          value,
          label: L((m) => m.admin.reviews[value]),
        }))}
        onChange={(next) => change(() => setShow(next))}
      />
      <AdminLoad result={result} reload={reload}>
        {(reviews) =>
          reviews.content.length === 0 ? (
            <EmptyList filtered={show !== "all" || !!q} />
          ) : (
            <>
              <ul className="space-y-4">
                {reviews.content.map((review) => (
                  <li key={review.id}>
                    <ReviewCard
                      review={review}
                      onChange={(changed) =>
                        set({
                          ...reviews,
                          content: reviews.content.map((r) =>
                            r.id === changed.id ? changed : r,
                          ),
                        })
                      }
                    />
                  </li>
                ))}
              </ul>
              <Pager
                page={reviews}
                onPage={(next) => {
                  setPage(next);
                  reload();
                }}
              />
            </>
          )
        }
      </AdminLoad>
    </div>
  );
}

function ReviewCard({
  review,
  onChange,
}: {
  review: AdminReviewItem;
  onChange: (review: AdminReviewItem) => void;
}) {
  const [hiding, setHiding] = useState<ReviewPart | null>(null);
  const { busy, problem, run } = useAction();
  const { m, L, t, r, f } = useI18n();
  const x = m.admin.reviews;
  const link = "font-semibold text-stone-900 hover:text-brand-700 hover:underline";

  const buttons = (part: ReviewPart, hidden: boolean) =>
    hiding === part ? (
      <div className="mt-4">
        <ReasonForm
          label={L((m) => m.admin.reviews.reason, undefined, "start")}
          hint={x.reasonHint}
          min={ADMIN_LIMITS.reasonMin}
          max={ADMIN_LIMITS.reasonMax}
          submitLabel={L((m) => m.admin.reviews.hide)}
          onSubmit={async (reason) => {
            onChange(await hideReview(review.id, part, reason));
            setHiding(null);
          }}
          onCancel={() => setHiding(null)}
        />
      </div>
    ) : (
      <Button
        variant="outline"
        className="mt-4"
        disabled={!!busy}
        onClick={() =>
          hidden
            ? run(part, async () => onChange(await restoreReview(review.id, part)))
            : setHiding(part)
        }
      >
        {busy === part ? (
          <Busy>{L((m) => m.common.saving)}</Busy>
        ) : (
          <>
            {hidden ? <Eye aria-hidden /> : <EyeOff aria-hidden />}
            {L((m) => {
              const words = m.admin.reviews;
              if (part === "review")
                return hidden ? words.showReview : words.hideReview;
              return hidden ? words.showReply : words.hideReply;
            })}
          </>
        )}
      </Button>
    );

  return (
    <article className="rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Stars value={review.overall} className="text-xl" />
        <p className="text-[15px] text-stone-700">
          {r((m) => m.admin.reviews.about, {
            customer: (
              <Link href={adminUserHref(review.customerId)} className={link}>
                {review.customerName}
              </Link>
            ),
            worker: (
              <Link href={adminUserHref(review.workerId)} className={link}>
                {review.workerName}
              </Link>
            ),
          })}
        </p>
      </div>
      <p className="mt-1 text-sm text-stone-500">
        <Link
          href={adminJobHref(review.jobId)}
          className="hover:text-brand-700 hover:underline"
        >
          #{review.jobId} {review.jobTitle}
        </Link>{" "}
        · {f.date(review.postedAt)}
        {review.editedAt && ` · ${m.reviews.edited}`}
      </p>
      {review.hiddenAt && (
        <HiddenNote
          text={t((m) => m.admin.reviews.hiddenOn, {
            date: f.date(review.hiddenAt),
            reason: review.hiddenReason ?? "",
          })}
        />
      )}
      <p className="mt-3 text-[15px] break-words whitespace-pre-line text-stone-800">
        {review.comment ?? (
          <span className="text-stone-500">{x.noComment}</span>
        )}
      </p>
      {buttons("review", !!review.hiddenAt)}
      {review.reply && (
        <div className="mt-5 rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
          <p className="flex items-center gap-2 text-sm font-semibold text-stone-900">
            <Reply className="size-4 shrink-0 text-stone-500" aria-hidden />
            {t((m) => m.admin.reviews.reply, { name: review.workerName })}
          </p>
          {review.replyHiddenAt && (
            <HiddenNote
              text={t((m) => m.admin.reviews.hiddenOn, {
                date: f.date(review.replyHiddenAt),
                reason: review.replyHiddenReason ?? "",
              })}
            />
          )}
          <p className="mt-2 text-[15px] break-words whitespace-pre-line text-stone-700">
            {review.reply}
          </p>
          {buttons("reply", !!review.replyHiddenAt)}
        </div>
      )}
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
    </article>
  );
}

function HiddenNote({ text }: { text: string }) {
  return (
    <p className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 ring-1 ring-amber-200">
      <EyeOff className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span className="min-w-0 flex-1 break-words">{text}</span>
    </p>
  );
}
