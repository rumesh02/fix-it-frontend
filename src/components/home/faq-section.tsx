import { MessageCircle } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { HOME_FAQS } from "@/constants/faq";
import { ROUTES } from "@/constants/routes";

export function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="bg-white py-16 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="faq-heading"
              eyebrow="A few things you might be wondering"
              title="Your questions, answered."
              description="Quick answers about posting jobs, choosing professionals and keeping your details safe."
            />

            <div className="mt-8 flex items-start gap-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
                <MessageCircle className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-stone-900">Still have questions?</p>
                <p className="mt-1 text-[15px] text-stone-600">
                  Our team is happy to help with anything you need.
                </p>
                <ArrowLink href={ROUTES.contact} className="mt-3 text-[15px]">
                  Contact us
                </ArrowLink>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-7">
          <Accordion items={HOME_FAQS} />
        </Reveal>
      </Container>
    </section>
  );
}
