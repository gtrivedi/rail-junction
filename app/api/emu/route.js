import { handleLookup } from "@/lib/api-helpers";
import { todayIso } from "@/lib/dates";
import { HttpError } from "@/lib/http-error";
import { isValidIsoDate, isValidStationCode, normalizeStationCode } from "@/lib/validators";

// GET /api/emu?from=GZB&to=NDLS
// EMU and MEMU trains that leave the boarding station in the next 8 hours and reach the
// destination, with the ordinary fare. RailCore requests: one live board, and one fare and one
// timetable per local found (up to 7), which the server keeps for a day.
// Add &date=YYYY-MM-DD for a later day: trains are kept when their timetable runs that weekday.
export async function GET(request) {
  return handleLookup(request, async (provider) => {
    const params = request.nextUrl.searchParams;
    const from = normalizeStationCode(params.get("from"));
    const to = normalizeStationCode(params.get("to"));
    const date = params.get("date") ?? "";

    if (!isValidStationCode(from) || !isValidStationCode(to)) {
      throw new HttpError(400, "Enter a real station code, such as GZB or NDLS.");
    }
    if (from === to) {
      throw new HttpError(400, "The boarding and destination stations must be different.");
    }
    if (date && !isValidIsoDate(date)) {
      throw new HttpError(400, "Pick a valid travel date.");
    }
    if (date && date < todayIso()) {
      throw new HttpError(400, "Pick today or a later date.");
    }

    return provider.getEmuTrains({ from, to, date });
  });
}
