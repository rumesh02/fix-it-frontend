import { ROUTES } from "./routes";

export type NavItem = {
  label: string;
  href: string;
};

export type NavGroup = {
  title: string;
  links: NavItem[];
};

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "Services", href: ROUTES.services },
  { label: "How It Works", href: ROUTES.howItWorks },
  { label: "About Us", href: ROUTES.about },
  { label: "Contact", href: ROUTES.contact },
];

/** True when `href` is the current page or one of its parents (except "/"). */
export function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === ROUTES.home) return pathname === ROUTES.home;
  return pathname === href || pathname.startsWith(`${href}/`);
}
