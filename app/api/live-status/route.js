import { handleLookup } from "@/lib/api-helpers";
import { HttpError } from "@/lib/http-error";
import { isValidIsoDate, isValidTrainNumber } from "@/lib/validators";

// GET /api/live-status?train=90001&startDate=2026-12-01
export async function GET(request) {
  return handleLookup(request, async (provider) => {
    const params = request.nextUrl.searchParams;
    const trainNumber = params.get("train")?.trim() ?? "";
    const startDate = params.get("startDate") ?? "";

    if (!isValidTrainNumber(trainNumber)) {
      throw new HttpError(400, "Enter a 4 or 5 digit train number.");
    }
    if (!isValidIsoDate(startDate)) {
      throw new HttpError(400, "Pick a valid start date.");
    }

    return provider.getLiveStatus({ trainNumber, startDate });
  });
}
