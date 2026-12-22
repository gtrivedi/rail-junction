import { INFO_PAGE_LIST, TOOL_PAGES } from "@/lib/pages";
import { absoluteUrl } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// The home page plus every active tool page and info page.
export default function sitemap() {
  const toolEntries = TOOL_PAGES.filter((page) => page?.indexable).map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const infoEntries = INFO_PAGE_LIST.filter((page) => page?.indexable).map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: "yearly",
    priority: 0.4,
  }));

  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...toolEntries,
    { url: absoluteUrl("/train-game"), changeFrequency: "monthly", priority: 0.5 },
    ...infoEntries,
  ];
}
