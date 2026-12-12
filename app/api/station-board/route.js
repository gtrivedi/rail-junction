import { handleLookup } from "@/lib/api-helpers";
import { HttpError } from "@/lib/http-error";
import { isValidStationCode, normalizeStationCode } from "@/lib/validators";

// GET /api/station-board?code=CPA
// Trains due at a station in the last 2 and next 8 hours. One request to RailCore.
export async function GET(request) {
  return handleLookup(request, async (provider) => {
    const code = normalizeStationCode(request.nextUrl.searchParams.get("code"));

    if (!isValidStationCode(code)) {
      throw new HttpError(400, "Enter a real station code, such as PUNE or NDLS.");
    }

    return provider.getStationBoard({ code });
  });
}
