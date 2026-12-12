import { handleLookup } from "@/lib/api-helpers";
import { HttpError } from "@/lib/http-error";
import { isValidTrainNumber } from "@/lib/validators";

// GET /api/coach-position?train=12951
// Also loads the train's stops, so the page can show the coaches at one station.
export async function GET(request) {
  return handleLookup(request, async (provider) => {
    const trainNumber = request.nextUrl.searchParams.get("train")?.trim() ?? "";

    if (!isValidTrainNumber(trainNumber)) {
      throw new HttpError(400, "Enter a 4 or 5 digit train number.");
    }

    return provider.getCoachPosition({ trainNumber });
  });
}
