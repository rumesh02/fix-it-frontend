import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { serviceHref } from "@/constants/routes";
import type { ServiceCategory } from "@/types/service";

/**
 * Clickable card for a service category. The whole card is the link.
 * Compact row on phones, vertical card from the `sm` breakpoint up.
 */
export function ServiceCard({ service }: { service: ServiceCategory }) {
  const Icon = service.icon;

  return (
    <Link
      href={serviceHref(service.slug)}
      className="group flex h-full items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 transition duration-200 hover:border-brand-200 hover:shadow-xl hover:shadow-stone-900/5 sm:flex-col sm:items-start sm:p-6 motion-safe:hover:-translate-y-1"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors duration-200 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600 group-focus-visible:bg-brand-600 group-focus-visible:text-white">
        <Icon className="size-6" aria-hidden />
      </span>

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-base font-semibold text-stone-900 sm:text-lg">
          {service.name}
        </span>
        <span className="mt-1 text-sm leading-relaxed text-stone-600 sm:mt-1.5 sm:text-[15px]">
          {service.description}
        </span>
        <span className="mt-auto hidden items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700 sm:inline-flex">
          Find a professional
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </span>
      </span>

      <ChevronRight
        className="size-5 shrink-0 text-stone-400 transition-colors group-hover:text-brand-600 sm:hidden"
        aria-hidden
      />
    </Link>
  );
}
