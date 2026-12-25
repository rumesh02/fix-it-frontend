import en from "../../../messages/legal.en.json";
import si from "../../../messages/legal.si.json";
import type { Locale } from "@/i18n/config";

export type LegalTexts = typeof en;

/**
 * The privacy policy and the terms, apart from the site's other texts: those travel with every page, and only two
 * pages need these. The build fails here if the two languages don't have the same parts.
 */
const sinhala: LegalTexts = si;

export const LEGAL_TEXTS: Record<Locale, LegalTexts> = { en, si: sinhala };

/** When these texts last changed. Change it with them. */
export const LEGAL_UPDATED = "2026-12-25";
