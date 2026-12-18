import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewPage } from "@/components/reviews/review-page";

export const metadata: Metadata = {
  title: "Review",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <ReviewPage />
    </Suspense>
  );
}
