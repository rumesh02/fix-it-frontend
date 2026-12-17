import type { Metadata } from "next";
import { Suspense } from "react";
import { PublicWorkerView } from "@/components/workers/public-worker-view";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Professional",
};

export default function Page() {
  return (
    <section className="flex-1 bg-stone-50 py-10 sm:py-16">
      <Container className="max-w-6xl">
        <Suspense>
          <PublicWorkerView />
        </Suspense>
      </Container>
    </section>
  );
}
