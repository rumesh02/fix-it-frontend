export type ServiceCategory = {
  /** URL-safe id, used in links such as /services/plumbing. */
  slug: string;
  name: string;
  description: string;
  /** Path to a photo in /public, e.g. "/images/service-plumbing.jpeg". */
  image: string;
};
