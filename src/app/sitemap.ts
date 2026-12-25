import type { MetadataRoute } from "next";
import { env } from "@/config/env";
import { ROUTES, serviceHref } from "@/constants/routes";
import { SERVICE_CATEGORIES } from "@/constants/services";
import { LOCALES } from "@/i18n/config";
import { languageLinks } from "@/i18n/metadata";

const PAGES = [
  "",
  ROUTES.services,
  ...SERVICE_CATEGORIES.map((service) => serviceHref(service.slug)),
  ROUTES.howItWorks,
  ROUTES.about,
  ROUTES.contact,
  ROUTES.register,
  ROUTES.becomeProvider,
  ROUTES.privacy,
  ROUTES.terms,
];

/** /sitemap.xml: the pages anyone can open, in both languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageLinks(path)).map(([l, p]) => [l, env.siteUrl + p]),
    );
    return LOCALES.map((locale) => ({
      url: `${env.siteUrl}/${locale}${path}`,
      alternates: { languages },
    }));
  });
}
