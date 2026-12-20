import { ArrowUpRight, Check, HardHat } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ROUTES } from "@/constants/routes";
import { getI18n } from "@/i18n/server";

/** Call-to-action aimed at tradespeople who want to join as providers. */
export async function ProviderCtaSection() {
  const { m, L } = await getI18n();
  return (
    <section aria-labelledby="provider-cta-heading" className="bg-white pt-16 sm:pt-20">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-brand-600 via-brand-700 to-brand-800 px-6 py-10 text-white shadow-2xl shadow-brand-900/20 sm:px-10 sm:py-12 lg:px-14">
            {/* Decorative background */}
            <div
              aria-hidden
              className="animate-float-slow absolute -right-24 -bottom-32 -z-10 size-96 rounded-full bg-brand-400/30 blur-3xl"
            />
            <HardHat
              aria-hidden
              strokeWidth={1}
              className="absolute -right-6 -bottom-10 -z-10 size-64 -rotate-12 text-white/10 sm:size-80"
            />

            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
              <div className="max-w-2xl">
                <p className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/25">
                  {L((m) => m.home.provider.badge, undefined, "start")}
                </p>
                <h2
                  id="provider-cta-heading"
                  data-fit="provider.title"
                  className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
                >
                  {m.home.provider.title}
                </h2>
                <p data-fit="provider.text" className="mt-4 text-lg leading-relaxed text-brand-50">
                  {m.home.provider.text}
                </p>
                <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
                  {m.home.provider.perks.map((perk, index) => (
                    <li key={perk} className="flex items-center gap-2 font-medium">
                      <span className="grid size-6 place-items-center rounded-full bg-white/20">
                        <Check className="size-3.5" strokeWidth={3} aria-hidden />
                      </span>
                      {L((m) => m.home.provider.perks[index], undefined, "start")}
                    </li>
                  ))}
                </ul>
              </div>

              <ButtonLink
                href={ROUTES.becomeProvider}
                variant="white"
                size="lg"
                fullWidthOnMobile
              >
                {L((m) => m.footer.becomeProvider)}
                <ArrowUpRight aria-hidden />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
