import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { ConfirmationPage } from "@/components/confirmation/confirmation-page";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.confirmation, robots: { index: false } };
}

export default function Page() {
  return (
    <Suspense>
      <ConfirmationPage />
    </Suspense>
  );
}
