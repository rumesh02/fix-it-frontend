/** Shapes the FixIT API sends and accepts for completing a job and reviewing the worker. */
import type { JobStatus } from "@/types/job";
import type { Page } from "@/types/profile";

export const REVIEW_AREAS = [
  "quality",
  "professionalism",
  "communication",
  "punctuality",
  "overall",
] as const;

export type ReviewArea = (typeof REVIEW_AREAS)[number];

/** 1–5 stars for each area. */
export type ReviewScores = Record<ReviewArea, number>;

/** A worker's rating in short: the average overall score (0 with no reviews) and how many reviews. */
export type Rating = { average: number; count: number };

export type ReviewItem = {
  id: number;
  scores: ReviewScores;
  comment: string | null;
  /** First name and last initial, e.g. "Kamal P." */
  reviewer: string;
  /** The job's service category slug. */
  category: string;
  postedAt: string;
  editedAt: string | null;
  reply: string | null;
  repliedAt: string | null;
  /** FixIT hid the review, or only the reply. Whoever wrote it still sees it, with the reason. */
  hidden: boolean;
  hiddenReason: string | null;
  replyHidden: boolean;
  replyHiddenReason: string | null;
};

export type ReviewSummary = {
  average: number;
  count: number;
  areas: Record<Exclude<ReviewArea, "overall">, number>;
  /** How many reviews gave 5, 4, 3, 2 and 1 stars, in that order. */
  stars: { stars: number; count: number }[];
};

export type WorkerReviews = {
  summary: ReviewSummary;
  reviews: Page<ReviewItem>;
};

/** A booked job's completion and review, for its customer, its worker or an admin. */
export type ReviewState = {
  jobId: number;
  jobTitle: string;
  jobStatus: JobStatus;
  completedAt: string | null;
  you: "customer" | "worker" | "admin";
  /** `id` is their public profile id. */
  worker: {
    id: number;
    name: string;
    photoUrl: string | null;
    verified: boolean;
  };
  customerName: string;
  review: ReviewItem | null;
  canComplete: boolean;
  canReview: boolean;
  canEdit: boolean;
  editableUntil: string | null;
  canReply: boolean;
};
