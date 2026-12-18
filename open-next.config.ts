import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/* The site is fully prerendered and never revalidates, so the cached pages are read from the Worker's static assets
   (no extra Cloudflare binding needed). */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
