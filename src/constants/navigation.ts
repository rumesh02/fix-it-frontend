import type { Messages } from "@/i18n/messages";
import { ROUTES } from "./routes";

export type NavItem = {
  /** The link text: a key of the "nav" texts. */
  key: keyof Messages["nav"];
  href: string;
};

export const MAIN_NAV: NavItem[] = [
  { key: "home", href: ROUTES.home },
  { key: "services", href: ROUTES.services },
  { key: "howItWorks", href: ROUTES.howItWorks },
  { key: "about", href: ROUTES.about },
  { key: "contact", href: ROUTES.contact },
];

/** True when `href` is the current page or one of its parents (except "/"). */
export function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === ROUTES.home) return pathname === ROUTES.home;
  return pathname === href || pathname.startsWith(`${href}/`);
}
