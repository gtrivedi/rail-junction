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

// GET /api/availability?from=NDLS&to=MMCT&date=2026-12-01
// Add &train=12951 to keep only that train, and &quota=LD (default GN) to pick the quota.
// Still one request to RailCore.
export async function GET(request) {
  return handleLookup(request, async (provider) => {
    const params = request.nextUrl.searchParams;
    const from = normalizeStationCode(params.get("from"));
    const to = normalizeStationCode(params.get("to"));
    const date = params.get("date") ?? "";
    const trainNumber = params.get("train")?.trim() ?? "";
    const quota = params.get("quota")?.trim().toUpperCase() || DEFAULT_QUOTA;

    if (!isValidQuota(quota)) {
      throw new HttpError(400, "Choose a quota from the list.");
    }
    if (trainNumber && !isValidTrainNumber(trainNumber)) {
      throw new HttpError(400, "Enter a 4 or 5 digit train number.");
    }

    if (!isValidStationCode(from) || !isValidStationCode(to)) {
      throw new HttpError(400, "Enter a real station code, such as NDLS or MMCT.");
    }
    if (!isValidIsoDate(date)) {
      throw new HttpError(400, "Pick a valid travel date.");
    }

    const trains = await provider.getAvailability({ from, to, date, quota });
    return trainNumber ? trains.filter((train) => train?.trainNumber === trainNumber) : trains;
  });
}
