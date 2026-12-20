import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { QuotePage } from "@/components/quotations/quotation-form";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.quote, robots: { index: false } };
}

export default function Page() {
  return (
    <Suspense>
      <QuotePage />
    </Suspense>
  );
}
