import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { FindJobs } from "@/components/jobs/find-jobs";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.findJobs, robots: { index: false } };
}

export default function Page() {
  return (
    <Suspense>
      <FindJobs />
    </Suspense>
  );
}
