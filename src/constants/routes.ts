export const ROUTES = {
  home: "/",
  services: "/services",
  howItWorks: "/how-it-works",
  about: "/about",
  contact: "/contact",
  login: "/login",
  register: "/register",
  profile: "/profile",
  postJob: "/post-job",
  myJobs: "/my-jobs",
  becomeProvider: "/become-a-provider",
  findJobs: "/jobs",
  providerDashboard: "/provider",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const serviceHref = (slug: string) => `${ROUTES.services}/${slug}`;
