import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";
/* The same default as src/config/env.ts. Empty in production: the API is on the website's own address. */
const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
/*
 * Where photos, documents and voice notes are downloaded from, apart from the API: the cloud storage's addresses,
 * separated by spaces. Only their origins count.
 */
const fileOrigins = (process.env.FILE_ORIGINS ?? "")
  .split(/\s+/)
  .filter(Boolean)
  .map((url) => new URL(url).origin);
const api = apiUrl ? [new URL(apiUrl).origin] : [];
const files = [...new Set([...api, ...fileOrigins])];

/*
 * What pages may load, so that text somebody typed into FixIT can never bring in anything from elsewhere. Scripts
 * need 'unsafe-inline': pages are built ahead of time, so Next.js can't mark its own inline scripts with a code that
 * changes on each visit (see "Content Security Policy" in the Next.js docs).
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  ["img-src 'self' data: blob:", ...files].join(" "),
  ["media-src 'self' blob:", ...files].join(" "),
  "font-src 'self'",
  ["connect-src 'self'", ...api].join(" "),
  // An administrator looks at PDF documents in a frame. (In development, scripts/i18n-measure.js uses frames too.)
  `frame-src blob:${dev ? " 'self'" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${dev ? "'self'" : "'none'"}`,
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // The Docker image needs only what the pages use (see Dockerfile).
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: dev ? "SAMEORIGIN" : "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        // The microphone is for voice notes on jobs.
        {
          key: "Permissions-Policy",
          value: "camera=(), geolocation=(), payment=(), usb=(), microphone=(self)",
        },
      ],
    },
  ],
};

export default nextConfig;
