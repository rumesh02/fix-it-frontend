/**
 * Centralised access to environment variables.
 * Only variables prefixed with NEXT_PUBLIC_ are available in the browser.
 */
export const env = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080",
} as const;
