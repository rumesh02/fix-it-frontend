import { apiRequest, jsonBody } from "@/lib/api";
import type { ReviewScores, ReviewState, WorkerReviews } from "@/types/review";

const AUTH = { auth: true } as const;

/** Limits the API also checks. */
export const REVIEW_LIMITS = {
  commentMax: 1000,
  replyMin: 2,
  replyMax: 1000,
  editDays: 7,
} as const;

export type ReviewInput = ReviewScores & { comment?: string };

export const getReviewState = (jobId: number | string) =>
  apiRequest<ReviewState>(`/api/jobs/${jobId}/review`, {}, AUTH);

export const completeJob = (jobId: number) =>
  apiRequest<ReviewState>(
    `/api/jobs/${jobId}/complete`,
    { method: "POST" },
    AUTH,
  );

export const postReview = (jobId: number, review: ReviewInput) =>
  apiRequest<ReviewState>(
    `/api/jobs/${jobId}/review`,
    jsonBody("POST", review),
    AUTH,
  );

export const updateReview = (jobId: number, review: ReviewInput) =>
  apiRequest<ReviewState>(
    `/api/jobs/${jobId}/review`,
    jsonBody("PUT", review),
    AUTH,
  );

export const replyToReview = (jobId: number, reply: string) =>
  apiRequest<ReviewState>(
    `/api/jobs/${jobId}/review/reply`,
    jsonBody("POST", { reply }),
    AUTH,
  );

/** A verified worker's public reviews, newest first. */
export const getWorkerReviews = (
  workerId: number | string,
  page = 0,
  size = 10,
) =>
  apiRequest<WorkerReviews>(
    `/api/workers/${workerId}/reviews?page=${page}&size=${size}`,
  );
