import type { Metadata } from "next";
import { Suspense } from "react";
import { QuotePage } from "@/components/quotations/quotation-form";

export const metadata: Metadata = {
  title: "Send a quotation",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <QuotePage />
    </Suspense>
  );
}
