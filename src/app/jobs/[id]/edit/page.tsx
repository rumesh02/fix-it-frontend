import type { Metadata } from "next";
import { Suspense } from "react";
import { EditJob } from "@/components/jobs/edit-job";

export const metadata: Metadata = {
  title: "Edit your job",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <EditJob />
    </Suspense>
  );
}
