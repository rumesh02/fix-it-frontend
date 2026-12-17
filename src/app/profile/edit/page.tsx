import type { Metadata } from "next";
import { Suspense } from "react";
import { CustomerEditForm } from "@/components/profile/customer-edit-form";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Edit your details",
  robots: { index: false },
};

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
