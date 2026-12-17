import type { Metadata } from "next";
import { Suspense } from "react";
import { PortfolioManager } from "@/components/profile/portfolio-manager";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Your portfolio",
  robots: { index: false },
};

export default function Page() {
  return (
    <section className="flex-1 bg-stone-50 py-10 sm:py-16">
      <Container className="max-w-5xl">
        <Suspense>
          <PortfolioManager />
        </Suspense>
      </Container>
    </section>
  );
}
