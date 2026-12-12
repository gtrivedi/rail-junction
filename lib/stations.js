// Real Indian Railways station codes and names.
// Source: DataMeet railways dataset, https://github.com/datameet/railways (CC0).
// The list is older than the railway's current codes, so a few stations can still
// show a retired code. Add each one found to CODE_FIXES below.
// Other newer codes can be typed in by hand.
import rawStations from "./data/stations.json";

// Mumbai Central is BCT in the list. In a live test, NDLS to BCT found no trains
// while NDLS to MMCT returned the Tejas Rajdhani.
const CODE_FIXES = { BCT: "MMCT" };

export const STATIONS = rawStations.map((station) => ({
  ...station,
  code: CODE_FIXES[station.code] ?? station.code,
}));

const namesByCode = new Map(STATIONS.map((station) => [station.code, station.name]));

// Accepts a retired code too (for example BCT) and returns the current one (MMCT).
export const fixStationCode = (code) => CODE_FIXES[code] ?? code;

export const getStationName = (code) => namesByCode.get(fixStationCode(code)) ?? code;

// Matches a typed station code or name. Used by the search box.
export const searchStations = (query, limit = 8) => {
  const text = query.trim().toUpperCase();
  if (text.length < 2) return [];

  const codeHits = [];
  const nameHits = [];

  for (const station of STATIONS) {
    if (station.code.startsWith(text)) codeHits.push(station);
    else if (station.name.toUpperCase().includes(text)) nameHits.push(station);
  }

  return [...codeHits, ...nameHits].slice(0, limit);
};
