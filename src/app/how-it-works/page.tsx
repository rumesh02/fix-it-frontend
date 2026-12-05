import type { Metadata } from "next";
import { FaqSection } from "@/components/home/faq-section";
import { ProviderCtaSection } from "@/components/home/provider-cta-section";
import { HowItWorksHero } from "@/components/how-it-works/how-it-works-hero";
import { JourneySection } from "@/components/how-it-works/journey-section";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Post a job for free, receive private quotations, choose the right professional and approve the work before you sign off. Here's how FixIT works, step by step.",
};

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
