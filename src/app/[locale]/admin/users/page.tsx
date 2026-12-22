import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { Suspense } from "react";
import { UserList } from "@/components/admin/user-list";
import { Container } from "@/components/ui/container";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.pageTitles.adminUsers, robots: { index: false } };
}

export default function Page() {
  return (
    <section className="flex-1 bg-stone-50 py-10 sm:py-16">
      <Container className="max-w-6xl">
        <Suspense>
          <UserList />
        </Suspense>
      </Container>
    </section>
  );
}
