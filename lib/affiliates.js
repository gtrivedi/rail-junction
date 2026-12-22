// Centralized, config-driven affiliate partner registry for Rail Junction.
// - Controlled by global FEATURES.affiliates + per-category AFFILIATE_CATEGORIES flags in lib/features.js.
// - All partner URLs, tracking tags, priorities, and copy are managed here or via env vars.
// - Compliant with ASCI India disclosure guidelines; zero official Indian Railways / IRCTC claims.

import { AFFILIATE_CATEGORIES, FEATURES } from "./features";

const PARTNER_TAG =
  String(process.env.NEXT_PUBLIC_AFFILIATE_TAG ?? "railjunction").trim() || "railjunction";

/**
 * Safely validates an outbound partner URL and appends non-PII UTM tracking parameters.
 * Returns null if the URL is empty or uses a disallowed protocol so callers can skip rendering.
 */
export const buildAffiliateUrl = (
  rawUrl,
  { placement = "site", stationCode = "", trainNumber = "", partnerId = "" } = {},
) => {
  const trimmed = String(rawUrl ?? "").trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }

    if (!parsed.searchParams.has("utm_source")) {
      parsed.searchParams.set("utm_source", PARTNER_TAG);
    }
    if (!parsed.searchParams.has("utm_medium")) {
      parsed.searchParams.set("utm_medium", "affiliate");
    }
    if (!parsed.searchParams.has("utm_campaign")) {
      parsed.searchParams.set("utm_campaign", placement);
    }

    const contentParts = [
      partnerId && `p_${partnerId}`,
      stationCode && `stn_${String(stationCode).toUpperCase().replace(/[^A-Z0-9]/g, "")}`,
      trainNumber && `trn_${String(trainNumber).replace(/\D/g, "")}`,
    ].filter(Boolean);

    if (contentParts.length > 0 && !parsed.searchParams.has("utm_content")) {
      parsed.searchParams.set("utm_content", contentParts.join("_"));
    }

    return parsed.toString();
  } catch {
    return null;
  }
};

/**
 * Optional PII-free click analytics hook.
 * Dispatches a browser CustomEvent ("rj:affiliate-click") and forwards to gtag if configured.
 * Never logs or transmits personal data, PNRs, or user identifiers.
 */
export const trackAffiliateClick = ({
  partnerId = "",
  category = "",
  placement = "",
  stationCode = "",
  trainNumber = "",
} = {}) => {
  if (typeof window === "undefined") return;

  const payload = {
    partner_id: String(partnerId),
    category: String(category),
    placement: String(placement),
    ...(stationCode ? { station_code: String(stationCode).toUpperCase() } : {}),
    ...(trainNumber ? { train_number: String(trainNumber) } : {}),
  };

  try {
    window.dispatchEvent(new CustomEvent("rj:affiliate-click", { detail: payload }));
    if (typeof window.gtag === "function") {
      window.gtag("event", "affiliate_click", payload);
    }
  } catch {
    // Analytics must never interrupt user navigation.
  }
};

// Partner catalog: edit URLs, priority (lower = higher), or enabled flag here without touching UI.
export const AFFILIATE_PARTNERS = {
  stationHotels: {
    id: "mmt-hotels",
    categoryKey: "hotels",
    enabled: true,
    priority: 1,
    icon: "hotel",
    badge: "Near Station",
    category: "Hotels & Stays",
    title: "Hourly & Overnight Stays Near Stations",
    description: "Compare verified budget and business hotels close to major railway junctions.",
    cta: "Find Stays on MakeMyTrip",
    href: process.env.NEXT_PUBLIC_HOTEL_AFFILIATE_URL ?? "https://www.makemytrip.com/hotels/",
  },
  foodOnTrain: {
    id: "railrestro",
    categoryKey: "food",
    enabled: true,
    priority: 2,
    icon: "food",
    badge: "450+ Stations",
    category: "Food on Train",
    title: "Order Fresh Meals to Your Seat",
    description: "Pre-order restaurant meals from FSSAI-listed outlets delivered at upcoming halts.",
    cta: "Order on RailRestro",
    href: process.env.NEXT_PUBLIC_FOOD_AFFILIATE_URL ?? "https://www.railrestro.com/",
  },
  zoopFood: {
    id: "zoop",
    categoryKey: "food",
    enabled: true,
    priority: 3,
    icon: "food",
    badge: "Seat Delivery",
    category: "Train Food Delivery",
    title: "Pre-Order Thalis & Snacks by Station",
    description: "Browse thalis, Jain meals, and snacks delivered directly to your coach.",
    cta: "Browse Zoop India",
    href: process.env.NEXT_PUBLIC_ZOOP_AFFILIATE_URL ?? "https://www.zoopindia.com/",
  },
  stationCabs: {
    id: "savaari",
    categoryKey: "cabs",
    enabled: true,
    priority: 4,
    icon: "cab",
    badge: "Fixed Fare",
    category: "Station Cabs",
    title: "Pre-Book Station Pickup & Drop Cabs",
    description: "Schedule local or outstation cabs for hassle-free pickup outside your station.",
    cta: "Book on Savaari",
    href: process.env.NEXT_PUBLIC_CAB_AFFILIATE_URL ?? "https://www.savaari.com/",
  },
  travelGear: {
    id: "amazon-travel",
    categoryKey: "gear",
    enabled: true,
    priority: 5,
    icon: "gear",
    badge: "Essentials",
    category: "Travel Gear",
    title: "Train Journey Essentials & Power Banks",
    description: "Shop power banks, neck pillows, luggage locks, and insulated flasks for rail trips.",
    cta: "Shop Travel Gear",
    href:
      process.env.NEXT_PUBLIC_GEAR_AFFILIATE_URL ??
      "https://www.amazon.in/s?k=train+travel+essentials",
  },
  ticketBooking: {
    id: "confirmtkt",
    categoryKey: "booking",
    enabled: true,
    priority: 6,
    icon: "train",
    badge: "Third-Party Partner",
    category: "Train Travel Partner",
    title: "Compare Alternate Routes & Seat Options",
    description: "Explore third-party ticket booking, waitlist predictions, and alternate train options.",
    cta: "Explore ConfirmTkt",
    href: process.env.NEXT_PUBLIC_BOOKING_AFFILIATE_URL ?? "https://www.confirmtkt.com/",
  },
  ixigoTrains: {
    id: "ixigo",
    categoryKey: "booking",
    enabled: true,
    priority: 7,
    icon: "shield",
    badge: "Flexible Plans",
    category: "Train Travel Partner",
    title: "Flexible Cancellation Travel Plans",
    description: "Compare train booking options with optional cancellation protection on ixigo.",
    cta: "Explore ixigo Trains",
    href: process.env.NEXT_PUBLIC_IXIGO_AFFILIATE_URL ?? "https://www.ixigo.com/trains",
  },
  redRail: {
    id: "redrail",
    categoryKey: "booking",
    enabled: true,
    priority: 8,
    icon: "train",
    badge: "Backup Options",
    category: "Train Travel Partner",
    title: "Waitlist Backup & Alternate Travel",
    description: "Explore third-party alternate trip options when train seats are waitlisted.",
    cta: "Check on redRail",
    href: process.env.NEXT_PUBLIC_REDRAIL_AFFILIATE_URL ?? "https://www.redbus.in/railways",
  },
};

const PAGE_PARTNER_KEYS = {
  "/": ["stationHotels", "foodOnTrain", "stationCabs"],
  "/find-a-train": ["ticketBooking", "stationCabs", "stationHotels"],
  "/seat-availability": ["ticketBooking", "redRail", "ixigoTrains"],
  "/pnr-status": ["foodOnTrain", "zoopFood", "stationCabs"],
  "/live-running-status": ["foodOnTrain", "stationCabs", "stationHotels"],
  "/station-explorer": ["stationHotels", "stationCabs", "foodOnTrain"],
  "/city-guide": ["stationHotels", "stationCabs", "travelGear"],
  "/coach-position": ["foodOnTrain", "travelGear", "stationCabs"],
  "/train-game": ["foodOnTrain", "travelGear", "stationHotels"],
  "/about-us": ["stationHotels", "foodOnTrain", "travelGear"],
  "/privacy-policy": ["stationHotels", "foodOnTrain", "travelGear"],
  "/contact-us": ["stationHotels", "foodOnTrain", "stationCabs"],
  "/terms": ["stationHotels", "foodOnTrain", "travelGear"],
  "/affiliate-disclosure": ["stationHotels", "foodOnTrain", "stationCabs"],
};

const PAGE_HEADINGS = {
  "/": "Helpful travel services for your train journey",
  "/find-a-train": "Plan stays, station pickups & travel partners for this route",
  "/seat-availability": "Third-party travel partners & backup options",
  "/pnr-status": "Order food to your seat or pre-book arrival cabs",
  "/live-running-status": "Order meals at upcoming halts or book arrival cabs",
  "/station-explorer": "Hotels, cabs & meals near your station",
  "/city-guide": "Hotels, station pickups & travel essentials for this city",
  "/coach-position": "Meals delivered to your coach & journey essentials",
  "/train-game": "Travel essentials & meals for your next train trip",
  "/about-us": "Recommended rail travel partners",
  "/privacy-policy": "Trusted third-party travel partners",
  "/contact-us": "Third-party travel & on-board service partners",
};

// ASCI-compliant affiliate disclosure + independent platform notice.
export const AFFILIATE_DISCLOSURE =
  "Affiliate disclosure (Ad / Partner links): Rail Junction is an independent informational website and is not affiliated with Indian Railways or IRCTC. Some links above are affiliate partner links — we may earn a small commission if you make a booking, at no extra cost to you.";

const BUS_AFFILIATE_BASE =
  process.env.NEXT_PUBLIC_BUS_AFFILIATE_URL ?? "https://www.redbus.in/";
const FLIGHT_AFFILIATE_BASE =
  process.env.NEXT_PUBLIC_FLIGHT_AFFILIATE_URL ?? "https://www.ixigo.com/flights";

// Indian railway station codes served by a local or nearby commercial airport.
const AIRPORT_STATION_CODES = new Set([
  "NDLS", "DLI", "NZM", "ANVT", "DEC", "DEE", "GZB", "GGN", "FDB",
  "CSMT", "MMCT", "LTT", "BDTS", "DR", "DDR", "TNA", "KYN", "PNVL", "BVI",
  "SBC", "YPR", "SMVB", "KJM", "BNC", "BAND",
  "MAS", "MS", "TBM", "PER",
  "HWH", "SDAH", "KOAA", "SHM", "SRC",
  "SC", "HYB", "KCG", "LPI", "CHZ",
  "PUNE", "ADI", "SBIB", "ST", "BRC", "RJT", "BHJ", "BPL", "RKMP", "INDB", "JBP", "GWL", "NGP", "R", "MAO", "KRMI", "VSG", "JAI", "JP", "JU", "UDZ", "BKN",
  "LKO", "LJN", "CNB", "GOY", "BSB", "BSBS", "DDU", "PRYJ", "AYC", "AY", "GKP", "AGC", "AF", "BE", "DDN", "HW", "CDG", "ASR", "JAT", "SVDK", "LDH", "JUC", "KGM",
  "PNBE", "RJPB", "DNR", "GAYA", "DBG", "RNC", "HTE", "TATA", "BBS", "CTC", "PURI", "GHY", "KYQ", "NJP", "SGUJ", "DBRG", "AGTL", "DMV", "SCL",
  "ERS", "ERN", "AWY", "TVC", "KCVL", "CLT", "CAN", "TCR", "CBE", "MDU", "TPJ", "VSKP", "BZA", "TPTY", "RU", "MAQ", "MAJN", "UBL", "BGM", "MYS", "PGT",
]);

export const hasAirportConnectivity = (fromCode = "", toCode = "") => {
  const from = String(fromCode ?? "").trim().toUpperCase();
  const to = String(toCode ?? "").trim().toUpperCase();
  if (!from || !to) return false;
  return AIRPORT_STATION_CODES.has(from) && AIRPORT_STATION_CODES.has(to);
};

export const getAlternativeTravelAffiliates = ({ fromCode = "", toCode = "" } = {}) => {
  if (!FEATURES.affiliates) return [];
  const routeTag = fromCode && toCode ? `${fromCode}-${toCode}` : "alternate-travel";
  const list = [];

  if (AFFILIATE_CATEGORIES.bus) {
    const busUrl = buildAffiliateUrl(BUS_AFFILIATE_BASE, {
      placement: `bus-${routeTag}`,
      stationCode: fromCode,
      partnerId: "bus-check",
    });
    if (busUrl) {
      list.push({
        id: "bus-check",
        categoryKey: "bus",
        type: "bus",
        label: "Check Buses",
        href: BUS_AFFILIATE_BASE,
        url: busUrl,
      });
    }
  }

  if (AFFILIATE_CATEGORIES.flight && hasAirportConnectivity(fromCode, toCode)) {
    const flightUrl = buildAffiliateUrl(FLIGHT_AFFILIATE_BASE, {
      placement: `flight-${routeTag}`,
      stationCode: fromCode,
      partnerId: "flight-check",
    });
    if (flightUrl) {
      list.push({
        id: "flight-check",
        categoryKey: "flight",
        type: "flight",
        label: "Check Flights",
        href: FLIGHT_AFFILIATE_BASE,
        url: flightUrl,
      });
    }
  }

  return list;
};

export const getAffiliatesForPage = (path = "/", context = {}) => {
  if (!FEATURES.affiliates) {
    return { heading: "", disclosure: "", items: [] };
  }

  const keys = PAGE_PARTNER_KEYS[path] ?? PAGE_PARTNER_KEYS["/"];
  const placement = path === "/" ? "home" : path.replace(/^\//, "");

  const items = keys
    .map((key) => AFFILIATE_PARTNERS[key])
    .filter(Boolean)
    .filter((partner) => partner.enabled && AFFILIATE_CATEGORIES[partner.categoryKey])
    .sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99))
    .map((partner) => {
      const url = buildAffiliateUrl(partner.href, {
        placement,
        partnerId: partner.id,
        stationCode: context?.stationCode,
        trainNumber: context?.trainNumber,
      });
      return url ? { ...partner, url, placement } : null;
    })
    .filter(Boolean);

  return {
    heading: PAGE_HEADINGS[path] ?? PAGE_HEADINGS["/"],
    disclosure: AFFILIATE_DISCLOSURE,
    items,
  };
};
