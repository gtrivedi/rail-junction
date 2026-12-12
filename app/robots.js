import { SITE_URL } from "@/lib/site";

// The API routes return data, not pages, so crawlers are kept out of them.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
