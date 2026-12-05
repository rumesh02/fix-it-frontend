export type ServiceCategory = {
  /** URL-safe id, used in links such as /services/plumbing. */
  slug: string;
  name: string;
  description: string;
  /** Path to a photo in /public, e.g. "/images/service-plumbing.jpeg". */
  image: string;
  /** Common jobs in this category, shown on the services page. */
  jobs: string[];
  /** Extra words people may search for, e.g. "plumber" or "fridge". */
  keywords?: string[];
};
