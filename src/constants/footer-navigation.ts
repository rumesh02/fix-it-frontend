import type { NavGroup, NavItem } from "./navigation";
import { ROUTES, serviceHref } from "./routes";
import { SERVICE_CATEGORIES } from "./services";

export const FOOTER_NAV: NavGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Our services", href: ROUTES.services },
      { label: "How it works", href: ROUTES.howItWorks },
      { label: "About FixIT", href: ROUTES.about },
      { label: "Contact us", href: ROUTES.contact },
    ],
  },
  {
    title: "Popular services",
    links: [
      ...SERVICE_CATEGORIES.slice(0, 4).map((service) => ({
        label: service.name,
        href: serviceHref(service.slug),
      })),
      { label: "All services", href: ROUTES.services },
    ],
  },
  {
    title: "For customers",
    links: [
      { label: "Post a job", href: ROUTES.postJob },
      { label: "My jobs", href: ROUTES.myJobs },
      { label: "Create an account", href: ROUTES.register },
      { label: "Log in", href: ROUTES.login },
    ],
  },
  {
    title: "For professionals",
    links: [
      { label: "Become a provider", href: ROUTES.becomeProvider },
      { label: "Find jobs", href: ROUTES.findJobs },
      { label: "Provider dashboard", href: ROUTES.providerDashboard },
    ],
  },
];

export const LEGAL_NAV: NavItem[] = [
  { label: "Privacy Policy", href: ROUTES.privacy },
  { label: "Terms of Service", href: ROUTES.terms },
];
