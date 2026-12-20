import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { JobDetail } from "@/components/jobs/job-detail";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.job, robots: { index: false } };
}

export default function Page() {
  return (
    <Suspense>
      <JobDetail />
    </Suspense>
  );
}
