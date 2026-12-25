/**
 * Centralised access to environment variables.
 * Only variables prefixed with NEXT_PUBLIC_ are available in the browser.
 */
export const env = {
  /** The API's address; empty when it is on the website's own address (/api/...), as in production. */
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080",
  /** The website's own address, for links in search results and shared cards. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/+$/,
    "",
  ),
} as const;
