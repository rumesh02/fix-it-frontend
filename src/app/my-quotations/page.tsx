import type { Metadata } from "next";
import { Suspense } from "react";
import { MyQuotations } from "@/components/quotations/my-quotations";

export const metadata: Metadata = {
  title: "My quotations",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <MyQuotations />
    </Suspense>
  );
}
