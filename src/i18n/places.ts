import type { Messages } from "./messages";

/*
 * Places are stored and sent in English ("Kandy", "Central"); these show them in the page's
 * language, or as they are when the dictionary has no name for them.
 */

export const districtName = (m: Messages, name: string) =>
  (m.places.districts as Record<string, string>)[name] ?? name;

export const provinceName = (m: Messages, name: string) =>
  (m.places.provinces as Record<string, string>)[name] ?? name;
