"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Search, SearchX, X } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ServiceListingCard } from "@/components/services/service-listing-card";
import { ROUTES } from "@/constants/routes";
import type { ServiceCategory } from "@/constants/services";
import { useI18n } from "@/i18n/client";
import type { Messages } from "@/i18n/messages";

/** Searches a service's name, description, jobs and keywords in both languages. */
function matches(
  service: ServiceCategory,
  query: string,
  catalogs: Messages["serviceCatalog"][],
) {
  const haystack = catalogs
    .flatMap((catalog) => {
      const text = catalog[service.slug];
      return [text.name, text.description, ...text.jobs, ...text.keywords];
    })
    .join(" ")
    .toLowerCase();
  // Every word typed must appear somewhere, so "ac repair" narrows results.
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

type ServiceExplorerProps = {
  services: ServiceCategory[];
  /** Shown below the grid, but hidden when the empty state already covers it. */
  footer?: ReactNode;
};

/** Search box + filterable grid of service categories. */
export function ServiceExplorer({ services, footer }: ServiceExplorerProps) {
  const { m, all, t, p, L } = useI18n();
  const catalogs = [all.en.serviceCatalog, all.si.serviceCatalog];
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const trimmed = query.trim();
  const results = trimmed
    ? services.filter((s) => matches(s, trimmed, catalogs))
    : services;

  const clear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <>
      {/* Search */}
      <Reveal delay={100} className="mt-10 max-w-2xl">
        <label htmlFor={inputId} className="sr-only">
          {m.servicesPage.searchLabel}
        </label>
        <div className="relative">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-stone-400"
          />
          <input
            ref={inputRef}
            id={inputId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("");
            }}
            placeholder={m.servicesPage.placeholder}
            autoComplete="off"
            className="h-14 w-full rounded-full border border-stone-300 bg-white pr-14 pl-13 text-base text-stone-900 shadow-sm shadow-stone-900/5 transition-colors outline-none placeholder:text-stone-400 hover:border-stone-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 sm:h-16 sm:text-lg [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={clear}
              aria-label={m.servicesPage.clearSearch}
              className="absolute top-1/2 right-3 grid size-9 -translate-y-1/2 place-items-center rounded-full text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900"
            >
              <X className="size-5" aria-hidden />
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="mr-1 font-medium text-stone-500">
            {L((m) => m.servicesPage.popular, undefined, "start")}
          </span>
          {m.servicesPage.popularSearches.map((term, index) => {
            const active = trimmed.toLowerCase() === term.toLowerCase();
            return (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(active ? "" : term)}
                aria-pressed={active}
                className={
                  active
                    ? "rounded-full bg-brand-600 px-3.5 py-1.5 font-medium text-white ring-1 ring-brand-600 transition-colors hover:bg-brand-700"
                    : "rounded-full bg-white px-3.5 py-1.5 font-medium text-stone-700 ring-1 ring-stone-200 transition-colors hover:text-brand-700 hover:ring-brand-300"
                }
              >
                {L((m) => m.servicesPage.popularSearches[index])}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Result count, announced to screen readers as it changes */}
      <p
        aria-live="polite"
        data-fit="explorer.count"
        className="mt-12 border-t border-stone-200 pt-6 text-sm font-medium text-stone-500"
      >
        {trimmed
          ? p((m) => m.servicesPage.matches, results.length, { query: trimmed })
          : p((m) => m.servicesPage.total, services.length)}
      </p>

      {results.length > 0 ? (
        <>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((service, index) => (
              <li key={service.slug}>
                <Reveal
                  variant="zoom-in"
                  delay={(index % 4) * 70}
                  className="h-full"
                >
                  <ServiceListingCard service={service} />
                </Reveal>
              </li>
            ))}
          </ul>
          {footer}
        </>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
            <SearchX className="size-7" aria-hidden />
          </span>
          <h2 className="mt-5 text-xl font-semibold text-stone-900">
            {t((m) => m.servicesPage.noMatch, { query: trimmed })}
          </h2>
          <p className="mt-2 max-w-md leading-relaxed text-stone-600">
            {m.servicesPage.noMatchText}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={ROUTES.postJob} size="lg">
              {L((m) => m.nav.postJob)}
              <ArrowUpRight aria-hidden />
            </ButtonLink>
            <Button variant="outline" size="lg" onClick={clear}>
              {L((m) => m.servicesPage.clearSearch)}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
