type SiteConfig = {
  name: string;
  /* The tagline and description are in the dictionaries: m.meta. */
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
  // TODO: add FixIT's real contact details before launch.
  contact: {
    email: "",
    phone: "",
    hours: "",
  },
};
