import type { Metadata } from "next";
import { FaqSection } from "@/components/home/faq-section";
import { ProviderCtaSection } from "@/components/home/provider-cta-section";
import { HowItWorksHero } from "@/components/how-it-works/how-it-works-hero";
import { JourneySection } from "@/components/how-it-works/journey-section";
import { ROUTES } from "@/constants/routes";
import { publicMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return publicMetadata(ROUTES.howItWorks, {
    title: m.howPage.metaTitle,
    description: m.howPage.metaDescription,
  });
}

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksHero />
      <JourneySection />
      <ProviderCtaSection />
      <FaqSection />
    </>
  );
}
