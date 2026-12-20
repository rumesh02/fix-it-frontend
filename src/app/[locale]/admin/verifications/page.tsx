import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { VerificationQueue } from "@/components/admin/verification-queue";
import { Container } from "@/components/ui/container";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.adminVerifications, robots: { index: false } };
}

export default function Page() {
  return (
    <section className="flex-1 bg-stone-50 py-10 sm:py-16">
      <Container className="max-w-5xl">
        <Suspense>
          <VerificationQueue />
        </Suspense>
      </Container>
    </section>
  );
}
