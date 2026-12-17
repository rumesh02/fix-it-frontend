import type { Metadata } from "next";
import { Suspense } from "react";
import { MyJobs } from "@/components/jobs/my-jobs";

export const metadata: Metadata = {
  title: "My jobs",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <MyJobs />
    </Suspense>
  );
}
