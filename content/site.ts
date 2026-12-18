import { profile } from "@/content/profile";

/**
 * How the site presents itself to search engines and link previews.
 * The headline is Isaac's wording for titles and previews (2026-12-17); the page copy stays in profile.ts.
 */
const headline = "AI Engineer";

export const site = {
  url: "https://isaacangulo.com",
  headline,
  title: `${profile.name}, ${headline}`,
  description: `${profile.name}, ${headline} in San Diego. ${profile.pitch}`,
};
