import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/* Note: if Cloudflare's managed robots.txt is on for the zone, Cloudflare serves its own file instead of this one. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
