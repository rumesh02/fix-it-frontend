import type { Metadata } from "next";
import { Suspense } from "react";
import { FindJobs } from "@/components/jobs/find-jobs";

export const metadata: Metadata = {
  title: "Find jobs",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <FindJobs />
    </Suspense>
  );
}
