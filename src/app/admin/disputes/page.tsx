import type { Metadata } from "next";
import { Suspense } from "react";
import { DisputeList } from "@/components/admin/dispute-list";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Disputes",
  robots: { index: false },
};

export default function Page() {
  return (
    <section className="flex-1 bg-stone-50 py-10 sm:py-16">
      <Container className="max-w-5xl">
        <Suspense>
          <DisputeList />
        </Suspense>
      </Container>
    </section>
  );
}
