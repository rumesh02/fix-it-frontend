import type { Metadata } from "next";
import { Suspense } from "react";
import { ProgressPage } from "@/components/work/progress-page";

export const metadata: Metadata = {
  title: "Job progress",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <ProgressPage />
    </Suspense>
  );
}
