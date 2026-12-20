import en from "../../messages/en.json";
import si from "../../messages/si.json";
import type { Locale } from "./config";

/** Every text on the site. English is the reference: Sinhala must have the same keys. */
export type Messages = typeof en;

/*
 * The build fails here if si.json is missing a key that en.json has (or has one of the wrong shape).
 * Fix it by adding the Sinhala text to messages/si.json.
 */
const sinhala: Messages = si;

export const MESSAGES: Record<Locale, Messages> = { en, si: sinhala };
