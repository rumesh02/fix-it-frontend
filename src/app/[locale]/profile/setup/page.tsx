import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { WorkerSetupWizard } from "@/components/profile/worker-setup-wizard";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.setup, robots: { index: false } };
}

export default function Page() {
  return (
    <Suspense>
      <WorkerSetupWizard />
    </Suspense>
  );
}
