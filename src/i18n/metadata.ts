import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { DEFAULT_LOCALE, LOCALES } from "./config";
import { getI18n } from "./server";

/** A page's address in each language, for search engines: they show people the one they read. */
export const languageLinks = (path: string) => ({
  ...Object.fromEntries(LOCALES.map((l) => [l, `/${l}${path}`])),
  "x-default": `/${DEFAULT_LOCALE}${path}`,
});

/**
 * Title, description, the page in the other language, and the card shown when somebody shares a link to it. For pages
 * anyone can open; the others only need a title and `robots: { index: false }`. `path` has no language: "/about", or
 * "" for the home page, which keeps the site's own title.
 */
export async function publicMetadata(
  path: string,
  { title, description }: { title?: string; description: string },
): Promise<Metadata> {
  const { m, locale } = await getI18n();
  return {
    ...(title && { title }),
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: languageLinks(path),
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: title ?? m.meta.siteTitle,
      description,
      url: `/${locale}${path}`,
      locale: `${locale}_LK`,
      images: ["/images/hero.jpg"],
    },
    twitter: { card: "summary_large_image" },
  };
}
