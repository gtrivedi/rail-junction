import { handleLookup } from "@/lib/api-helpers";
import { DEFAULT_QUOTA } from "@/lib/constants";
import { HttpError } from "@/lib/http-error";
import {
  isValidIsoDate,
  isValidQuota,
  isValidStationCode,
  isValidTrainNumber,
  normalizeStationCode,
} from "@/lib/validators";

// GET /api/fare-breakup?train=12951&from=NDLS&to=MMCT&date=2026-12-01&class=3A&quota=GN
// The quota must match the one the seats were searched with, because fares differ (for example Tatkal).
// One request to RailCore. The page calls it only when a fare is hovered.
export async function GET(request) {
  return handleLookup(request, async (provider) => {
    const params = request.nextUrl.searchParams;
    const trainNumber = params.get("train")?.trim() ?? "";
    const from = normalizeStationCode(params.get("from"));
    const to = normalizeStationCode(params.get("to"));
    const date = params.get("date") ?? "";
    const classCode = (params.get("class") ?? "").trim().toUpperCase();
    const quota = params.get("quota")?.trim().toUpperCase() || DEFAULT_QUOTA;

    if (!isValidTrainNumber(trainNumber)) {
      throw new HttpError(400, "Enter a 4 or 5 digit train number.");
    }
    if (!isValidStationCode(from) || !isValidStationCode(to)) {
      throw new HttpError(400, "Enter a real station code, such as NDLS or MMCT.");
    }
    if (!isValidIsoDate(date)) {
      throw new HttpError(400, "Pick a valid travel date.");
    }
    if (!/^[A-Z0-9]{1,4}$/.test(classCode)) {
      throw new HttpError(400, "Enter a class code, such as 3A or SL.");
    }

    if (!isValidQuota(quota)) {
      throw new HttpError(400, "Choose a quota from the list.");
    }

    return provider.getFareBreakup({ trainNumber, from, to, date, classCode, quota });
  });
}
