import type { LucideIcon } from "lucide-react";

export type ServiceCategory = {
  /** URL-safe id, used in links such as /services/plumbing. */
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
};
