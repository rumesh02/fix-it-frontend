"use client";

import Image from "next/image";
import Link from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { serviceHref } from "@/constants/routes";
import { cn } from "@/lib/cn";
import type { ServiceCategory } from "@/constants/services";
import { useI18n } from "@/i18n/client";

type ServiceCardProps = {
  service: ServiceCategory;
  /** "large" for featured tiles: bigger text and a larger image request. */
  size?: "default" | "large";
  /** Passed to next/image so the browser downloads a suitably sized photo. */
  sizes?: string;
  className?: string;
};

/** Photo card for a service category. The whole card is the link. */
export function ServiceCard({
  service,
  size = "default",
  sizes = "(min-width: 1024px) 25vw, 50vw",
  className,
}: ServiceCardProps) {
  const { m } = useI18n();
  const text = m.serviceCatalog[service.slug];
  const large = size === "large";

  return (
    <Link
      href={serviceHref(service.slug)}
      className={cn(
        "group relative isolate flex h-full min-h-56 flex-col justify-end overflow-hidden rounded-2xl bg-stone-200 p-4 text-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-stone-900/20 sm:min-h-64 sm:p-5 lg:min-h-0",
        large && "lg:p-8",
        className,
      )}
    >
      <Image
        src={service.image}
        alt=""
        fill
        sizes={sizes}
        className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none"
      />
      {/* Gradient keeps the text readable on any photo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-stone-950/90 via-stone-950/35 to-stone-950/0 transition-opacity duration-500 group-hover:from-stone-950/95"
      />

      <span
        aria-hidden
        className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-stone-950/40 ring-1 ring-white/30 backdrop-blur-md transition duration-300 group-hover:rotate-45 group-hover:bg-brand-600 group-hover:ring-brand-600 sm:top-4 sm:right-4 sm:size-10"
      >
        <ArrowUpRight className="size-4 sm:size-5" />
      </span>

      <span
        aria-hidden
        className="mb-3 block h-1 w-8 rounded-full bg-brand-500 transition-all duration-500 group-hover:w-16"
      />
      <span
        data-fit={large ? "card.name.large" : "card.name"}
        className={cn(
          "font-semibold leading-tight",
          large ? "text-lg sm:text-xl lg:text-3xl" : "text-lg sm:text-xl",
        )}
      >
        {text.name}
      </span>
      <span
        data-fit={large ? "card.text.large" : "card.text"}
        className={cn(
          "mt-1.5 hidden leading-relaxed text-stone-200 sm:block",
          large ? "text-[15px] lg:max-w-sm lg:text-lg" : "text-[15px]",
        )}
      >
        {text.description}
      </span>
    </Link>
  );
}
