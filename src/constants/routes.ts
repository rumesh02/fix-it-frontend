export const ROUTES = {
  home: "/",
  services: "/services",
  howItWorks: "/how-it-works",
  about: "/about",
  contact: "/contact",
  login: "/login",
  postJob: "/post-job",
  becomeProvider: "/become-a-provider",
} as const;

export const serviceHref = (slug: string) => `${ROUTES.services}/${slug}`;
