import { locale as rootLocale } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import { createI18n } from "./core";
import { MESSAGES } from "./messages";

/** The page's language, from the URL's first segment. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await rootLocale();
  if (!isLocale(value)) notFound();
  return value;
}

/** Texts and formatters for a Server Component. */
export async function getI18n() {
  return createI18n(await getLocale(), MESSAGES);
}
