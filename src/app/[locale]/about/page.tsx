import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { AudiencesSection } from "@/components/about/audiences-section";
import { ClosingSection } from "@/components/about/closing-section";
import { MissionSection } from "@/components/about/mission-section";
import { ValuesSection } from "@/components/about/values-section";
import { ROUTES } from "@/constants/routes";
import { publicMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return publicMetadata(ROUTES.about, {
    title: m.about.metaTitle,
    description: m.about.metaDescription,
  });
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionSection />
      <ValuesSection />
      <AudiencesSection />
      <ClosingSection />
    </>
  );
}
