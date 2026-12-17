import type { Metadata } from "next";
import { Suspense } from "react";
import { PostJob } from "@/components/jobs/post-job";

export const metadata: Metadata = {
  title: "Post a job",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <PostJob />
    </Suspense>
  );
}
