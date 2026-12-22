// Lightweight station code normalization and display-name helper.
// Station search is powered live by GET /api/stations -> RailCore /v1/stations/search.
import { STATION_COORDS } from "./station-coords";

// Retired station codes -> current official Indian Railways codes.
const CODE_FIXES = {
  BCT: "MMCT",
  CSTM: "CSMT",
  HBJ: "RKMP",
  JHS: "VGLJ",
  MGS: "DDU",
  ALD: "PRYJ",
  FD: "AYC",
  MUV: "BSBS",
};

const KNOWN_NAMES = {
  MMCT: "Mumbai Central",
  CSMT: "Chhatrapati Shivaji Maharaj Terminus",
  RKMP: "Rani Kamalapati",
  VGLJ: "Virangana Lakshmibai Jhansi Jn",
  DDU: "Pt. Deen Dayal Upadhyaya Jn",
  PRYJ: "Prayagraj Jn",
  AYC: "Ayodhya Cantt",
  AY: "Ayodhya Dham Jn",
  BSBS: "Banaras",
  SMVB: "SMVT Bengaluru",
  YNRK: "Yog Nagari Rishikesh",
  EKNR: "Ekta Nagar",
  FBD: "Farrukhabad Junction",
  FKD: "Farrukhabad",
};

const namesByCode = new Map(Object.entries(KNOWN_NAMES));
for (const entry of STATION_COORDS) {
  if (entry?.code && entry?.name && !namesByCode.has(entry.code)) {
    namesByCode.set(entry.code, entry.name);
  }
}

// Accepts a retired code too (for example BCT -> MMCT, ALD -> PRYJ) and returns the current one.
export const fixStationCode = (code) => CODE_FIXES[code] ?? code;

// Best-effort station name when an API payload only provides a station code.
export const getStationName = (code) => namesByCode.get(fixStationCode(code)) ?? code;

const FALLBACK_STATIONS = Array.from(namesByCode.entries()).map(([code, name]) => ({
  code,
  name,
}));

// Lightweight local fallback used ONLY if the live /api/stations endpoint is rate-limited or offline.
export const searchFallbackStations = (query, limit = 15) => {
  const text = String(query ?? "").trim().toUpperCase();
  if (text.length < 2) return [];

  const exact = [];
  const prefix = [];
  const contains = [];

  for (const station of FALLBACK_STATIONS) {
    const code = station.code;
    const upperName = station.name.toUpperCase();
    if (code === text) exact.push(station);
    else if (code.startsWith(text) || upperName.startsWith(text)) prefix.push(station);
    else if (upperName.includes(text)) contains.push(station);
  }

  return [...exact, ...prefix, ...contains].slice(0, limit);
};
