import { MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ROUTES } from "@/constants/routes";
import { getI18n } from "@/i18n/server";
import { LEGAL_TEXTS, LEGAL_UPDATED } from "./texts";

/** /privacy and /terms: long texts in numbered sections, from messages/legal.*.json. */
export async function LegalPage({ page }: { page: "privacy" | "terms" }) {
  const { m, L, t, f, locale } = await getI18n();
  const x = LEGAL_TEXTS[locale][page];

  return (
    <div className="bg-stone-50 py-12 sm:py-16 lg:py-20">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-x-16">
        <header className="lg:col-span-12">
          <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-balance text-stone-900 sm:text-5xl">
            {x.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone-600">
            {x.intro}
          </p>
          <p className="mt-4 text-[15px] text-stone-500">
            {t((m) => m.legal.updated, { date: f.date(LEGAL_UPDATED) })}
          </p>
        </header>

        <nav aria-labelledby="legal-contents" className="lg:col-span-4">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-stone-200 lg:sticky lg:top-28">
            <h2 id="legal-contents" className="font-bold text-stone-900">
              {L((m) => m.legal.contents, undefined, "start")}
            </h2>
            <ol className="mt-4 space-y-2.5 text-[15px]">
              {x.sections.map((section, i) => (
                <li key={section.title}>
                  <a
                    href={`#section-${i + 1}`}
                    className="flex gap-2.5 rounded-sm text-stone-600 hover:text-brand-700 hover:underline"
                  >
                    <span className="w-5 shrink-0 tabular-nums">{i + 1}.</span>
                    <span className="min-w-0">{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="min-w-0 space-y-10 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-10 lg:col-span-8">
          {x.sections.map((section, i) => (
            <section
              key={section.title}
              id={`section-${i + 1}`}
              className="scroll-mt-28"
            >
              <h2 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
                {i + 1}. {section.title}
              </h2>
              <p className="mt-3 leading-relaxed text-stone-700">
                {section.text}
              </p>
              {section.points.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-stone-700 marker:text-brand-600">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="flex flex-col gap-4 border-t border-stone-100 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-bold text-stone-900">{m.legal.questions}</p>
              <p className="mt-1 text-stone-600">{m.legal.questionsText}</p>
            </div>
            <ButtonLink href={ROUTES.contact} variant="outline">
              <MessageCircle aria-hidden />
              {L((m) => m.legal.contact)}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </div>
  );
}
