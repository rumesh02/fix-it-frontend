import { MessageCircle } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ROUTES } from "@/constants/routes";
import { getI18n } from "@/i18n/server";

export async function FaqSection() {
  const { m, L } = await getI18n();
  return (
    <section aria-labelledby="faq-heading" className="bg-white py-16 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="faq-heading"
              eyebrow={L((m) => m.home.faq.eyebrow, undefined, "start")}
              title={m.home.faq.title}
              description={m.home.faq.description}
            />

            <div className="mt-8 flex items-start gap-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
                <MessageCircle className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p data-fit="faq.still.title" className="font-semibold text-stone-900">
                  {m.home.faq.stillTitle}
                </p>
                <p data-fit="faq.still.text" className="mt-1 text-[15px] text-stone-600">
                  {m.home.faq.stillText}
                </p>
                {/* A flex row, not a line of text: a line's height would follow the page
                    language's font metrics and differ by a fraction of a pixel. */}
                <div className="mt-3 flex">
                  <ArrowLink href={ROUTES.contact} className="text-[15px]">
                    {L((m) => m.footer.links.contactUs, undefined, "start")}
                  </ArrowLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-7">
          <Accordion items={m.faq} />
        </Reveal>
      </Container>
    </section>
  );
}
