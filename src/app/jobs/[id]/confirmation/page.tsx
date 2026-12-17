import type { Metadata } from "next";
import { Suspense } from "react";
import { ConfirmationPage } from "@/components/confirmation/confirmation-page";

export const metadata: Metadata = {
  title: "Confirm the booking",
  robots: { index: false },
};

export default function Page() {
  return (
    <Suspense>
      <ConfirmationPage />
    </Suspense>
  );
}
