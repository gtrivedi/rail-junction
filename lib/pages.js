import { TEXT } from "@/lib/constants";
import { FEATURES } from "@/lib/features";

// One entry per tool page. Paths and the on/off switch live here; the words live in
// lib/constants.js. The page, the metadata, the schema, the sitemap and the footer all read this.
//
// indexable: false keeps a page out of search results and the sitemap (for a tool that is off).
export const PAGES = {
  findTrain: { path: "/find-a-train", indexable: true, ...TEXT.pages.findTrain },
  availability: { path: "/seat-availability", indexable: true, ...TEXT.pages.availability },
  liveStatus: { path: "/live-running-status", indexable: true, ...TEXT.pages.liveStatus },
  stationExplorer: { path: "/station-explorer", indexable: true, ...TEXT.pages.stationExplorer },
  cityGuide: { path: "/city-guide", indexable: true, ...TEXT.pages.cityGuide },
  coach: { path: "/coach-position", indexable: true, ...TEXT.pages.coach },
  pnr: {
    path: "/pnr-status",
    indexable: FEATURES.pnr,
    ...TEXT.pages.pnr,
  },
};

// Order shown in the header, footer, and the "More train tools" list.
export const TOOL_PAGES = [
  PAGES.findTrain,
  PAGES.availability,
  PAGES.pnr,
  PAGES.liveStatus,
  PAGES.stationExplorer,
  PAGES.cityGuide,
  PAGES.coach,
];

export const INFO_PAGES = {
  aboutUs: {
    path: "/about-us",
    indexable: true,
    name: "About Us",
    title: "About Rail Junction — Independent Indian Railways Travel Guide",
    description:
      "Learn about Rail Junction, our free Indian Railways tools, independent status, and data accuracy guidelines.",
    h1: "About Rail Junction",
    intro:
      "An independent, free-to-use Indian Railways information guide built for fast train discovery, seat checks, live boards, and multi-station city planning.",
  },
  privacyPolicy: {
    path: "/privacy-policy",
    indexable: true,
    name: "Privacy Policy",
    title: "Privacy Policy — Rail Junction",
    description:
      "How Rail Junction protects your privacy: no login, on-device location for nearby stations, local recent searches, third-party partner redirects, and anti-abuse security cookies.",
    h1: "Privacy policy",
    intro:
      "We collect no accounts, no passwords, and no personal profiles. Your location for nearby stations stays strictly on your device.",
  },
  contactUs: {
    path: "/contact-us",
    indexable: true,
    name: "Contact Us",
    title: "Contact Us — Rail Junction & Indian Railways Helplines",
    description:
      "Reach out to Rail Junction for feedback or data corrections, and find official Indian Railways / IRCTC helplines for ticket bookings and refunds.",
    h1: "Contact us",
    intro:
      "Questions, feedback, or a station detail to update? Here is how to reach us — plus official Indian Railways helplines for ticket and journey support.",
  },
  terms: {
    path: "/terms",
    indexable: true,
    name: "Terms of Service",
    title: "Terms of Service — Rail Junction",
    description:
      "Terms of Service for Rail Junction: independent informational use, no ticket sales or payment gateway, and third-party travel partner links.",
    h1: "Terms of service",
    intro:
      "Simple, transparent terms for using Rail Junction's free Indian Railways informational tools and third-party partner links.",
  },
  affiliateDisclosure: {
    path: "/affiliate-disclosure",
    indexable: true,
    name: "Affiliate Disclosure",
    title: "Affiliate Disclosure — Rail Junction",
    description:
      "ASCI-compliant affiliate disclosure explaining how partner links work on Rail Junction at zero extra cost to travellers.",
    h1: "Affiliate disclosure",
    intro:
      "Full transparency on how travel partner links help keep Rail Junction free, with zero extra cost to you and complete independence from Indian Railways and IRCTC.",
  },
};

export const INFO_PAGE_LIST = [
  INFO_PAGES.aboutUs,
  INFO_PAGES.privacyPolicy,
  INFO_PAGES.terms,
  INFO_PAGES.affiliateDisclosure,
  INFO_PAGES.contactUs,
];
