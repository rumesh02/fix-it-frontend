"use client";

import Image from "next/image";
import Link from "@/i18n/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { serviceHref } from "@/constants/routes";
import { cn } from "@/lib/cn";
import type { ServiceCategory } from "@/constants/services";
import { useI18n } from "@/i18n/client";

type ServiceListingCardProps = {
  service: ServiceCategory;
  className?: string;
};

/**
 * Card used on the services page: the photo treatment of the home page's
 * ServiceCard, plus a details panel listing common jobs. The whole card is
 * the link.
 */
export function ServiceListingCard({
  service,
  className,
}: ServiceListingCardProps) {
  const { m, t, L } = useI18n();
  const text = m.serviceCatalog[service.slug];
  return (
    <Link
      href={serviceHref(service.slug)}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-stone-900/15 hover:ring-stone-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      {/* Photo with the service name on top */}
      <div className="relative isolate flex aspect-4/3 flex-col justify-end overflow-hidden bg-stone-200 p-5 text-white">
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 20rem, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none"
        />
        {/* Gradient keeps the name readable on any photo */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-t from-stone-950/85 via-stone-950/25 to-stone-950/0 transition-opacity duration-500 group-hover:from-stone-950/95"
        />

        <span
          aria-hidden
          className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-stone-950/40 ring-1 ring-white/30 backdrop-blur-md transition duration-300 group-hover:rotate-45 group-hover:bg-brand-600 group-hover:ring-brand-600"
        >
          <ArrowUpRight className="size-5" />
        </span>

        <span
          aria-hidden
          className="mb-3 block h-1 w-8 rounded-full bg-brand-500 transition-all duration-500 group-hover:w-16"
        />
        <h2 data-fit="listing.name" className="text-xl leading-tight font-semibold">
          {text.name}
        </h2>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5">
        <p data-fit="listing.text" className="text-[15px] leading-relaxed text-stone-600">
          {text.description}
        </p>

        <ul
          aria-label={t((m) => m.servicesPage.commonJobs, { service: text.name })}
          data-fit="listing.jobs"
          className="mt-4 flex flex-wrap content-start items-start gap-2"
        >
          {text.jobs.map((job, index) => (
            <li
              key={job}
              className="rounded-full bg-stone-100 px-3 py-1 text-[13px] font-medium text-stone-700 transition-colors duration-300 group-hover:bg-brand-50 group-hover:text-brand-800"
            >
              {L((m) => m.serviceCatalog[service.slug].jobs[index])}
            </li>
          ))}
        </ul>

        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-semibold text-brand-700">
          {L((m) => m.servicesPage.findPro, undefined, "start")}
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
