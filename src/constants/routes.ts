export const ROUTES = {
  home: "/",
  services: "/services",
  howItWorks: "/how-it-works",
  about: "/about",
  contact: "/contact",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  profile: "/profile",
  profileEdit: "/profile/edit",
  profileSetup: "/profile/setup",
  portfolio: "/profile/portfolio",
  admin: "/admin",
  adminUsers: "/admin/users",
  adminJobs: "/admin/jobs",
  adminReviews: "/admin/reviews",
  adminCategories: "/admin/categories",
  adminCoordination: "/admin/coordination",
  adminReports: "/admin/reports",
  adminAudit: "/admin/audit",
  adminSettings: "/admin/settings",
  adminVerifications: "/admin/verifications",
  adminDisputes: "/admin/disputes",
  postJob: "/post-job",
  myJobs: "/my-jobs",
  becomeProvider: "/become-a-provider",
  findJobs: "/jobs",
  myQuotations: "/my-quotations",
  messages: "/messages",
  notifications: "/notifications",
  /** A professional's dashboard is their profile page. */
  providerDashboard: "/profile",
  privacy: "/privacy",
  terms: "/terms",
} as const;

/** Post a job, with the kind of work already chosen. */
export const postJobHref = (service: string) =>
  `${ROUTES.postJob}?service=${service}`;

export const workerHref = (id: number | string) => `/workers/${id}`;
export const jobHref = (id: number | string) => `${ROUTES.findJobs}/${id}`;
export const editJobHref = (id: number | string) =>
  `${ROUTES.findJobs}/${id}/edit`;
/** The worker's quotation form for a job (new or a change). */
export const quoteHref = (id: number | string) =>
  `${ROUTES.findJobs}/${id}/quote`;
/** The customer's comparison of a job's quotations. */
export const compareQuotationsHref = (id: number | string) =>
  `${ROUTES.findJobs}/${id}/quotations`;
/** Both sides confirm the selected worker; afterwards, the booking with both sides' contacts. */
export const confirmationHref = (id: number | string) =>
  `${ROUTES.findJobs}/${id}/confirmation`;
/** Marking a booked job complete, and the customer's review of the worker. */
export const reviewHref = (id: number | string) =>
  `${ROUTES.findJobs}/${id}/review`;
/** A booked job's visit, progress updates, inspection and disputes. */
export const progressHref = (id: number | string) =>
  `${ROUTES.findJobs}/${id}/progress`;
/** The chat of a booked job. */
export const chatHref = (jobId: number | string) =>
  `${ROUTES.messages}/${jobId}`;
export const adminWorkerHref = (id: number | string) =>
  `${ROUTES.adminVerifications}/${id}`;
export const adminUserHref = (id: number | string) =>
  `${ROUTES.adminUsers}/${id}`;
export const adminJobHref = (id: number | string) =>
  `${ROUTES.adminJobs}/${id}`;

export const serviceHref = (slug: string) => `${ROUTES.services}/${slug}`;
