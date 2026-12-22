import { handleLookup } from "@/lib/api-helpers";
import { DEFAULT_QUOTA } from "@/lib/constants";
import { HttpError } from "@/lib/http-error";
import {
  isValidIsoDate,
  isValidStationCode,
  isValidTrainNumber,
  normalizeStationCode,
} from "@/lib/validators";

// GET /api/alternate-seat?train=14118&from=GZB&to=FBD&date=2026-12-22&class=SL&quota=GN
// Also supports batch per-train mode: &classes=SL,3E,3A,1A (returns { byClass: { SL: ..., ... } }).
export async function GET(request) {
  return handleLookup(request, async (provider) => {
    const params = request.nextUrl.searchParams;
    const trainNumber = (params.get("train") ?? "").trim();
    const from = normalizeStationCode(params.get("from") ?? "");
    const to = normalizeStationCode(params.get("to") ?? "");
    const date = (params.get("date") ?? "").trim();
    const classCode = (params.get("class") ?? "").trim().toUpperCase();
    const classesRaw = (params.get("classes") ?? "").trim();
    const classes = classesRaw
      ? classesRaw
          .split(",")
          .map((c) => c.trim().toUpperCase())
          .filter(Boolean)
          .slice(0, 10)
      : null;
    const quota = (params.get("quota") ?? DEFAULT_QUOTA).trim().toUpperCase();

    if (!isValidTrainNumber(trainNumber)) {
      throw new HttpError(400, "Enter a valid train number.");
    }
    if (!isValidStationCode(from) || !isValidStationCode(to) || from === to) {
      throw new HttpError(400, "Enter valid boarding and destination stations.");
    }
    if (!isValidIsoDate(date)) {
      throw new HttpError(400, "Enter a valid travel date (YYYY-MM-DD).");
    }
    if (!classCode && (!classes || classes.length === 0)) {
      throw new HttpError(400, "Class code is required.");
    }

    return provider.getAlternateSeat({
      trainNumber,
      from,
      to,
      date,
      classCode,
      classes,
      quota,
    });
  });
}
