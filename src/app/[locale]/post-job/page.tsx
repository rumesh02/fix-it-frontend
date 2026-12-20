import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { PostJob } from "@/components/jobs/post-job";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.postJob, robots: { index: false } };
}

export default function Page() {
  return (
    <Suspense>
      <PostJob />
    </Suspense>
  );
}
