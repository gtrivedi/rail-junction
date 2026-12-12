import { TEXT } from "@/lib/constants";

// Site-wide details used by the page metadata, robots.txt, sitemap and structured data.
// The words themselves live in lib/constants.js.

// Set NEXT_PUBLIC_SITE_URL to the public address (for example https://example.com) before
// deploying, so canonical links, the sitemap and social previews point at the real site.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:4010").replace(
  /\/$/,
  "",
);

export const SITE_NAME = TEXT.site.name;
export const SITE_TITLE = TEXT.site.title;
export const SITE_DESCRIPTION = TEXT.site.description;
export const HOME_HEADING = TEXT.site.heading;
export const SITE_KEYWORDS = TEXT.site.keywords;
export const SITE_FEATURES = TEXT.site.features;
