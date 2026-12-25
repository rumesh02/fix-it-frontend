import type { Metadata } from "next";
import { FaqSection } from "@/components/home/faq-section";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { ProviderCtaSection } from "@/components/home/provider-cta-section";
import { ServicesSection } from "@/components/home/services-section";
import { TrustBar } from "@/components/home/trust-bar";
import { WhyFixItSection } from "@/components/home/why-fixit-section";
import { publicMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return publicMetadata("", { description: m.meta.siteDescription });
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <HowItWorksSection />
      <WhyFixItSection />
      <ProviderCtaSection />
      <FaqSection />
    </>
  );
}
