import type { Metadata } from "next";
import { Suspense } from "react";
import { CompareQuotations } from "@/components/quotations/compare-quotations";

export const metadata: Metadata = {
  title: "Compare quotations",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <CompareQuotations />
    </Suspense>
  );
}
