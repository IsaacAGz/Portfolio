import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
