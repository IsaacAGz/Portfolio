import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";

/* Content Security Policy for the pages and the chat.
   - 'unsafe-inline' scripts: the page is prerendered, so Next's inline hydration scripts cannot carry a nonce.
   - static.cloudflareinsights.com / cloudflareinsights.com: Cloudflare Web Analytics, which Cloudflare injects on the live site.
   - 'unsafe-eval' only in `next dev` (React's dev tools need it). */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://static.cloudflareinsights.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://cloudflareinsights.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

/* No Strict-Transport-Security yet: add it only after "Always Use HTTPS" is on in Cloudflare (Isaac). */
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
