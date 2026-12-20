import { profile } from "@/content/profile";

/**
 * How the site presents itself to search engines and link previews.
 * The headline is the role in profile.ts (Isaac, 2026-12-19: "Information Technology Specialist").
 */
const headline = profile.role;

export const site = {
  url: "https://isaacangulo.com",
  headline,
  title: `${profile.name}, ${headline}`,
  description: `${profile.name}, ${headline} in San Diego. ${profile.pitch}`,
};
