import { handleLookup } from "@/lib/api-helpers";
import { HttpError } from "@/lib/http-error";
import { isValidPnr } from "@/lib/validators";

// GET /api/pnr?pnr=1234567890
// The PNR is passed straight through: it is never stored or logged.
export async function GET(request) {
  return handleLookup(request, async (provider) => {
    const pnr = request.nextUrl.searchParams.get("pnr")?.trim() ?? "";

    if (!isValidPnr(pnr)) {
      throw new HttpError(400, "Enter a valid 10-digit PNR number.");
    }

    return provider.getPnrStatus(pnr);
  });
}
