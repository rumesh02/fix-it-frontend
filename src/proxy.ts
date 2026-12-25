import { NextResponse, type NextRequest } from "next/server";
import { SERVICE_CATEGORIES } from "@/constants/services";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale } from "@/i18n/config";

/**
 * Every page lives under /en or /si. A path without one (/, or a link like /jobs/3 from a
 * notification) goes to the language chosen last time, or English.
 *
 * A service that doesn't exist goes to the "Page not found" page here: the service page itself can only say so after
 * its answer has started, with status 200, and search engines would keep the address.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first, section, slug] = pathname.split("/");
  if (isLocale(first)) {
    if (section !== "services" || !slug) return;
    if (SERVICE_CATEGORIES.some((service) => service.slug === slug)) return;
    return NextResponse.rewrite(new URL(`/${first}/not-found`, request.url));
  }
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(saved) ? saved : DEFAULT_LOCALE;
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Not Next.js internals, the images folder, or any file with an extension.
  matcher: ["/((?!_next|images|favicon.ico|.*\\..*).*)"],
};
