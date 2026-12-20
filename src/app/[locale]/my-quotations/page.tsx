import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { MyQuotations } from "@/components/quotations/my-quotations";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.myQuotations, robots: { index: false } };
}

export default function Page() {
  return (
    <Suspense>
      <MyQuotations />
    </Suspense>
  );
}
