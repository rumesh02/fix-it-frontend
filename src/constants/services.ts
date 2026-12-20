import type { Messages } from "@/i18n/messages";

export type ServiceSlug = keyof Messages["serviceCatalog"];

export type ServiceCategory = {
  /** URL-safe id, used in links such as /services/plumbing. Names, descriptions and jobs are in the texts. */
  slug: ServiceSlug;
  /** Path to a photo in /public, e.g. "/images/service-plumbing.jpeg". */
  image: string;
};

/**
 * Service categories, in display order. The first four also appear in the footer's "Popular services" list.
 * Their name, description, common jobs and search words (in each language) are in messages/*.json under
 * "serviceCatalog".
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { slug: "plumbing", image: "/images/service-plumbing.jpeg" },
  { slug: "electrical", image: "/images/service-electrical.jpeg" },
  { slug: "air-conditioning", image: "/images/service-airconditioning.jpg" },
  { slug: "painting", image: "/images/service-painting.jpg" },
  { slug: "carpentry", image: "/images/service-carpentry.jpg" },
  { slug: "cleaning", image: "/images/service-cleaning.jpg" },
  { slug: "construction", image: "/images/service-masonry.jpeg" },
  { slug: "appliance-repair", image: "/images/service-appliance.jpeg" },
];
