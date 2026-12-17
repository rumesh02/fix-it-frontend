import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkerReview } from "@/components/admin/worker-review";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Review worker",
  robots: { index: false },
};

export default function Page() {
  return (
    <section className="flex-1 bg-stone-50 py-10 sm:py-16">
      <Container className="max-w-6xl">
        <Suspense>
          <WorkerReview />
        </Suspense>
      </Container>
    </section>
  );
}
