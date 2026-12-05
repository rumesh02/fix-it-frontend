type SiteConfig = {
  name: string;
  tagline: string;
  description: string;
  /**
   * Public contact details, shown on the contact page. Leave a value empty
   * to hide it.
   */
  contact: {
    email: string;
    phone: string;
    hours: string;
  };
};

export const siteConfig: SiteConfig = {
  name: "FixIT",
  tagline: "Your space. In trusted hands.",
  description:
    "Find trusted professionals for home and business maintenance in Sri Lanka. Post a job, compare quotations and choose the right expert with confidence.",
  // TODO: add FixIT's real contact details before launch.
  contact: {
    email: "",
    phone: "",
    hours: "",
  },
};
