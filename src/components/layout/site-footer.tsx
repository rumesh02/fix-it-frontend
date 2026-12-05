import Link from "next/link";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { FOOTER_NAV, LEGAL_NAV } from "@/constants/footer-navigation";
import { ROUTES } from "@/constants/routes";

/**
 * Reading the current time isn't allowed during prerendering with
 * cacheComponents, so the year is computed inside a cached component.
 */
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-stone-950 text-stone-400">
      {/* Thin brand-coloured line along the top edge */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-500/70 to-transparent"
      />

      <Container>
        {/* Call to action */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Need something fixed?
            </h2>
            <p className="mt-2 text-base leading-relaxed">
              Post your job for free and receive quotations from trusted
              professionals near you.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={ROUTES.postJob} size="lg" fullWidthOnMobile>
              Post a Job
              <ArrowUpRight aria-hidden />
            </ButtonLink>
            <ButtonLink
              href={ROUTES.becomeProvider}
              size="lg"
              variant="outline-light"
              fullWidthOnMobile
            >
              Become a Provider
            </ButtonLink>
          </div>
        </div>

        {/* Brand + links */}
        <div className="grid gap-12 py-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm leading-relaxed">
              Good work starts with the right connection. Trusted home and
              business professionals, closer to you.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-1.5 text-sm font-medium text-stone-300 ring-1 ring-white/10">
              <MapPin className="size-4 text-brand-400" aria-hidden />
              Made for Sri Lanka
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8"
          >
            {FOOTER_NAV.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-semibold text-white">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-1">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="inline-block rounded py-1.5 text-[15px] transition-colors hover:text-brand-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p>
              &copy; <CurrentYear /> {siteConfig.name}. All rights reserved.
            </p>
            <ul className="flex gap-5">
              {LEGAL_NAV.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="rounded transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-2 self-start rounded-full py-1 font-medium text-stone-300 transition-colors hover:text-white sm:self-auto"
          >
            Back to top
            <span className="grid size-8 place-items-center rounded-full bg-white/5 ring-1 ring-white/15 transition group-hover:bg-brand-600 group-hover:ring-brand-600">
              <ArrowUp className="size-4" aria-hidden />
            </span>
          </a>
        </div>
      </Container>

      {/* Oversized faint wordmark, purely decorative */}
      <p
        aria-hidden
        className="pointer-events-none -mt-4 -mb-[0.3em] text-center text-[24vw] leading-none font-extrabold tracking-tighter text-white/[0.04] select-none lg:text-[13rem]"
      >
        {siteConfig.name}
      </p>
    </footer>
  );
}
