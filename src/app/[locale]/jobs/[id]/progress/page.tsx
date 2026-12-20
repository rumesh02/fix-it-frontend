import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { ProgressPage } from "@/components/work/progress-page";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.progress, robots: { index: false } };
}

export default function Page() {
  return (
    <Suspense>
      <ProgressPage />
    </Suspense>
  );
}
