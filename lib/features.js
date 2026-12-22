// Central feature flags for Rail Junction.
// Toggle via environment variables in .env.local (restart dev server after changing):
//
// Global flags:
//   NEXT_PUBLIC_FEATURE_PNR=true
//   NEXT_PUBLIC_FEATURE_AFFILIATES=true
//   NEXT_PUBLIC_FEATURE_ADSENSE=true
//   NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
//
// Per-category affiliate flags (all default to ON when NEXT_PUBLIC_FEATURE_AFFILIATES=true;
// set any individual category to "false" to hide only that category across the entire site):
//   NEXT_PUBLIC_ENABLE_HOTEL_AFFILIATES=false
//   NEXT_PUBLIC_ENABLE_FOOD_AFFILIATES=false
//   NEXT_PUBLIC_ENABLE_CAB_AFFILIATES=false
//   NEXT_PUBLIC_ENABLE_GEAR_AFFILIATES=false
//   NEXT_PUBLIC_ENABLE_BOOKING_AFFILIATES=false
//   NEXT_PUBLIC_ENABLE_BUS_AFFILIATES=false
//   NEXT_PUBLIC_ENABLE_FLIGHT_AFFILIATES=false

const isNotDisabled = (val) => String(val ?? "").trim().toLowerCase() !== "false";

export const ADSENSE_CLIENT = String(process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "").trim();

export const ADSENSE_SLOTS = {
  home: String(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME ?? "").trim(),
  tool: String(process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL ?? "").trim(),
};

const globalAffiliatesOn =
  process.env.NEXT_PUBLIC_FEATURE_AFFILIATES === "true" ||
  process.env.NEXT_PUBLIC_ENABLE_AFFILIATES === "true";

export const FEATURES = {
  pnr: process.env.NEXT_PUBLIC_FEATURE_PNR === "true",
  affiliates: globalAffiliatesOn,
  adsense: process.env.NEXT_PUBLIC_FEATURE_ADSENSE === "true",
};

export const AFFILIATE_CATEGORIES = {
  hotels: globalAffiliatesOn && isNotDisabled(process.env.NEXT_PUBLIC_ENABLE_HOTEL_AFFILIATES),
  food: globalAffiliatesOn && isNotDisabled(process.env.NEXT_PUBLIC_ENABLE_FOOD_AFFILIATES),
  cabs: globalAffiliatesOn && isNotDisabled(process.env.NEXT_PUBLIC_ENABLE_CAB_AFFILIATES),
  gear: globalAffiliatesOn && isNotDisabled(process.env.NEXT_PUBLIC_ENABLE_GEAR_AFFILIATES),
  booking: globalAffiliatesOn && isNotDisabled(process.env.NEXT_PUBLIC_ENABLE_BOOKING_AFFILIATES),
  bus: globalAffiliatesOn && isNotDisabled(process.env.NEXT_PUBLIC_ENABLE_BUS_AFFILIATES),
  flight: globalAffiliatesOn && isNotDisabled(process.env.NEXT_PUBLIC_ENABLE_FLIGHT_AFFILIATES),
};

// Only activate AdSense when both the feature flag is ON and a valid publisher ID is configured.
export const isAdsenseActive =
  FEATURES.adsense && /^ca-pub-\d{10,20}$/.test(ADSENSE_CLIENT);
