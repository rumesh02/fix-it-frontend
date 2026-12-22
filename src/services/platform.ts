import { apiRequest } from "@/lib/api";

/** What forms need to know. The API checks the same rules. */
export type PlatformOptions = {
  /** Slugs of the kinds of work that can be chosen now. */
  categories: string[];
  /** Customers can ask for a coordinator on jobs above this many rupees. */
  coordinationMinBudget: number;
};

export const getOptions = () => apiRequest<PlatformOptions>("/api/options");
