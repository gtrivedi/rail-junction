import { handleLookup } from "@/lib/api-helpers";
import { HttpError } from "@/lib/http-error";

// GET /api/trains?q=14118
// Looks up one complete train number that the built-in train list does not know.
export async function GET(request) {
  return handleLookup(request, async (provider) => {
    const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

    if (!/^\d{4,5}$/.test(query)) {
      throw new HttpError(400, "Enter a 4 or 5 digit train number.");
    }

    return provider.searchTrains({ query });
  });
}
