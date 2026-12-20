import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { CustomerEditForm } from "@/components/profile/customer-edit-form";
import { Container } from "@/components/ui/container";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.editProfile, robots: { index: false } };
}

export default function Page() {
  return (
    <section className="flex-1 bg-stone-50 py-10 sm:py-16">
      <Container className="max-w-3xl">
        <Suspense>
          <CustomerEditForm />
        </Suspense>
      </Container>
    </section>
  );
}
