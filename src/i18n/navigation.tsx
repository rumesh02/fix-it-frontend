"use client";

import NextLink from "next/link";
import {
  usePathname as useNextPathname,
  useRouter as useNextRouter,
} from "next/navigation";
import { useMemo, type ComponentProps } from "react";
import { localizeHref, stripLocale } from "./config";
import { useI18n } from "./client";

/** next/link that keeps the current language: href="/jobs" goes to /si/jobs on a Sinhala page. */
export default function Link({
  href,
  ...props
}: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  const { locale } = useI18n();
  return <NextLink href={localizeHref(locale, href)} {...props} />;
}

/** The current path without the language, e.g. "/jobs/3". */
export function usePathname() {
  return stripLocale(useNextPathname());
}

/** next/navigation's router, keeping the current language on push and replace. */
export function useRouter() {
  const router = useNextRouter();
  const { locale } = useI18n();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) =>
        router.push(localizeHref(locale, href), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) =>
        router.replace(localizeHref(locale, href), options),
      prefetch: (href: string) => router.prefetch(localizeHref(locale, href)),
    }),
    [router, locale],
  );
}
