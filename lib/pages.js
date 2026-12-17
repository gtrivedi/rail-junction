import { TEXT } from "@/lib/constants";

// One entry per tool page. Paths and the on/off switch live here; the words live in
// lib/constants.js. The page, the metadata, the schema, the sitemap and the footer all read this.
//
// indexable: false keeps a page out of search results and the sitemap (for a tool that is off).
export const PAGES = {
  findTrain: { path: "/find-a-train", indexable: true, ...TEXT.pages.findTrain },
  availability: { path: "/seat-availability", indexable: true, ...TEXT.pages.availability },
  liveStatus: { path: "/live-running-status", indexable: true, ...TEXT.pages.liveStatus },
  stationExplorer: { path: "/station-explorer", indexable: true, ...TEXT.pages.stationExplorer },
  coach: { path: "/coach-position", indexable: true, ...TEXT.pages.coach },
  pnr: {
    path: "/pnr-status",
    // Off until the data plan includes it. Set to true (and PNR_ENABLED in pnr-card.jsx) to list it.
    indexable: false,
    ...TEXT.pages.pnr,
  },
};

// Order shown in the header, footer and the "More tools" list.
export const TOOL_PAGES = [
  PAGES.findTrain,
  PAGES.availability,
  PAGES.pnr,
  PAGES.liveStatus,
  PAGES.stationExplorer,
  PAGES.coach,
];
