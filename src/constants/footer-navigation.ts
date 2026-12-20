import type { Messages } from "@/i18n/messages";
import { ROUTES, serviceHref } from "./routes";
import { SERVICE_CATEGORIES } from "./services";

type FooterLink = { label: (m: Messages) => string; href: string };
type FooterGroup = { key: keyof Messages["footer"]["groups"]; links: FooterLink[] };

export const FOOTER_NAV: FooterGroup[] = [
  {
    key: "explore",
    links: [
      { label: (m) => m.footer.links.ourServices, href: ROUTES.services },
      { label: (m) => m.footer.links.howItWorks, href: ROUTES.howItWorks },
      { label: (m) => m.footer.links.aboutFixit, href: ROUTES.about },
      { label: (m) => m.footer.links.contactUs, href: ROUTES.contact },
    ],
  },
  {
    key: "popular",
    links: [
      ...SERVICE_CATEGORIES.slice(0, 4).map((service) => ({
        label: (m: Messages) => m.serviceCatalog[service.slug].name,
        href: serviceHref(service.slug),
      })),
      { label: (m) => m.footer.links.allServices, href: ROUTES.services },
    ],
  },
  {
    key: "customers",
    links: [
      { label: (m) => m.footer.links.postJob, href: ROUTES.postJob },
      { label: (m) => m.footer.links.myJobs, href: ROUTES.myJobs },
      { label: (m) => m.footer.links.createAccount, href: ROUTES.register },
      { label: (m) => m.footer.links.logIn, href: ROUTES.login },
    ],
  },
  {
    key: "pros",
    links: [
      { label: (m) => m.footer.links.becomeProvider, href: ROUTES.becomeProvider },
      { label: (m) => m.footer.links.findJobs, href: ROUTES.findJobs },
      {
        label: (m) => m.footer.links.providerDashboard,
        href: ROUTES.providerDashboard,
      },
    ],
  },
];

export const LEGAL_NAV: FooterLink[] = [
  { label: (m) => m.footer.privacy, href: ROUTES.privacy },
  { label: (m) => m.footer.terms, href: ROUTES.terms },
];
