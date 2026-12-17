import type { Metadata } from "next";
import { Suspense } from "react";
import { JobDetail } from "@/components/jobs/job-detail";

export const metadata: Metadata = {
  title: "Job",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <JobDetail />
    </Suspense>
  );
}
