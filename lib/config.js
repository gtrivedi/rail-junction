import { DEFAULT_QUOTA } from "./constants";

// Shared application routes and client-side defaults so components do not repeat magic paths.
export const API_ROUTES = {
  availability: "/api/availability",
  alternateSeat: "/api/alternate-seat",
  stationBoard: "/api/station-board",
  liveStatus: "/api/live-status",
  coachPosition: "/api/coach-position",
  emu: "/api/emu",
  fareBreakup: "/api/fare-breakup",
  pnr: "/api/pnr",
  stations: "/api/stations",
  trains: "/api/trains",
};

export const APP_CONFIG = {
  defaultQuota: DEFAULT_QUOTA,
  maxFallbackCityStations: 8,
  stationBoardQueryKey: "station",
};

export const buildApiUrl = (route, params) => {
  const query = new URLSearchParams(params);
  return `${route}?${query.toString()}`;
};
