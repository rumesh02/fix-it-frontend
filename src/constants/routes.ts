export const ROUTES = {
  home: "/",
  services: "/services",
  howItWorks: "/how-it-works",
  about: "/about",
  contact: "/contact",
  login: "/login",
  register: "/register",
  profile: "/profile",
  profileEdit: "/profile/edit",
  profileSetup: "/profile/setup",
  portfolio: "/profile/portfolio",
  adminVerifications: "/admin/verifications",
  postJob: "/post-job",
  myJobs: "/my-jobs",
  becomeProvider: "/become-a-provider",
  findJobs: "/jobs",
  providerDashboard: "/provider",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const workerHref = (id: number | string) => `/workers/${id}`;
export const jobHref = (id: number | string) => `${ROUTES.findJobs}/${id}`;
export const editJobHref = (id: number | string) =>
  `${ROUTES.findJobs}/${id}/edit`;
export const adminWorkerHref = (id: number | string) =>
  `${ROUTES.adminVerifications}/${id}`;

export const serviceHref = (slug: string) => `${ROUTES.services}/${slug}`;
