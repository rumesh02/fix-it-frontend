import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { MessagesPage } from "@/components/chat/messages-page";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.messages, robots: { index: false } };
}

export default function Page() {
  return (
    <Suspense>
      <MessagesPage />
    </Suspense>
  );
}
