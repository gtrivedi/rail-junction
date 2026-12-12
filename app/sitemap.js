import { TOOL_PAGES } from "@/lib/pages";
import { absoluteUrl } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// The home page plus every tool page that is switched on.
export default function sitemap() {
  const toolEntries = TOOL_PAGES.filter((page) => page.indexable).map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [{ url: SITE_URL, changeFrequency: "weekly", priority: 1 }, ...toolEntries];
}
