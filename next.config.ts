import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /* The Cloudflare Worker has no Images binding, so /_next/image would only pass the original file through,
       uncached. The files in public/ are already encoded at the size they are shown, so serve them directly. */
    unoptimized: true,
  },
  async headers() {
    /* Image files are renamed whenever they change, so browsers may keep them for a year. */
    const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/work/:file*", headers: immutable },
      { source: "/images/:file*", headers: immutable },
    ];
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
