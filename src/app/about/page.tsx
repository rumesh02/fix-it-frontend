import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { AudiencesSection } from "@/components/about/audiences-section";
import { ClosingSection } from "@/components/about/closing-section";
import { MissionSection } from "@/components/about/mission-section";
import { ValuesSection } from "@/components/about/values-section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "FixIT is being built to connect customers across Sri Lanka with skilled maintenance and repair professionals, built around trust and clarity.",
};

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
