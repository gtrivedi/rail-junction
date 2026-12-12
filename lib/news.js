// Today's top Indian Railways stories, from Google News' public RSS search feed.
// It needs no API key. Headlines link to the publisher; only the title, source and time are used.

import { cacheLife } from "next/cache";
import { formatTimeAgo } from "./format";
import { HttpError } from "./http-error";

const FEED_URL = `https://news.google.com/rss/search?${new URLSearchParams({
  q: '"Indian Railways" when:1d',
  hl: "en-IN",
  gl: "IN",
  ceid: "IN:en",
})}`;

const STORY_COUNT = 10;
const TIMEOUT_MS = 8000;

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

const decodeXml = (text) =>
  text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => ENTITIES[name.toLowerCase()] ?? match)
    .trim();

const readTag = (xml, tag) => {
  const match = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`));
  return match ? decodeXml(match[1]) : "";
};

// "Headline - DD News" -> "Headline". The source is already given on its own.
const stripSource = (title, source) =>
  source && title.endsWith(` - ${source}`) ? title.slice(0, -(source.length + 3)) : title;

const parseItems = (xml) =>
  [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map(([, item]) => {
      const source = readTag(item, "source");
      const published = Date.parse(readTag(item, "pubDate"));
      return {
        title: stripSource(readTag(item, "title"), source),
        source,
        url: readTag(item, "link"),
        publishedAt: Number.isFinite(published) ? new Date(published).toISOString() : "",
      };
    })
    .filter((story) => story.title && story.publishedAt && story.url.startsWith("https://"));

// The calendar day in India, so "today" means today for the visitor, not for the server.
const istDay = (time) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date(time));

// The same story often appears from several outlets, so compare the first words of the headline.
const titleKey = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 40);

// Ten stories, in the feed's own order (its ranking of the best ones). Today's stories come
// first, then the rest of the last 24 hours. Each outlet appears once before any repeats.
const pickStories = (items) => {
  const today = istDay(Date.now());
  const ordered = [
    ...items.filter((story) => istDay(story.publishedAt) === today),
    ...items.filter((story) => istDay(story.publishedAt) !== today),
  ];

  const picked = [];
  const titles = new Set();
  const sources = new Set();

  for (const requireNewSource of [true, false]) {
    for (const story of ordered) {
      if (picked.length === STORY_COUNT) return picked;
      if (picked.includes(story) || titles.has(titleKey(story.title))) continue;
      if (requireNewSource && sources.has(story.source)) continue;

      picked.push(story);
      titles.add(titleKey(story.title));
      sources.add(story.source);
    }
  }
  return picked;
};

// Cached so the stories are part of the page HTML that Google reads, and so the clock read
// below happens inside the cache instead of during the prerender.
export const getRailNews = async () => {
  "use cache";
  cacheLife("minutes");

  let response;
  try {
    response = await fetch(FEED_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch {
    throw new HttpError(502, "Could not load rail news right now. Please try again later.");
  }
  if (!response.ok) {
    throw new HttpError(502, "Could not load rail news right now. Please try again later.");
  }

  const now = Date.now();
  const stories = pickStories(parseItems(await response.text())).map((story) => ({
    ...story,
    // Frozen for the cache window, so the page HTML and the browser agree.
    age: formatTimeAgo(story.publishedAt, now),
  }));
  if (stories.length === 0) {
    throw new HttpError(502, "Could not load rail news right now. Please try again later.");
  }
  return stories;
};
