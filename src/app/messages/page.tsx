import type { Metadata } from "next";
import { Suspense } from "react";
import { MessagesPage } from "@/components/chat/messages-page";

export const metadata: Metadata = {
  title: "Messages",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <MessagesPage />
    </Suspense>
  );
}
