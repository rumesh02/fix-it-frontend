import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkerSetupWizard } from "@/components/profile/worker-setup-wizard";

export const metadata: Metadata = {
  title: "Complete your profile",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <WorkerSetupWizard />
    </Suspense>
  );
}
