import type { Metadata } from "next";
import { ProfileView } from "@/components/profile/profile-view";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "My profile",
  robots: { index: false },
};

export default function ProfilePage() {
  return (
    <section className="flex-1 bg-stone-50 py-10 sm:py-16">
      <Container className="max-w-5xl">
        <ProfileView />
      </Container>
    </section>
  );
}
