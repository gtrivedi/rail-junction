import { handleLookup } from "@/lib/api-helpers";

// GET /api/stations?q=farrukhabad&limit=15
// Live station search powered by the railway data provider's /stations/search endpoint.
export async function GET(request) {
  return handleLookup(request, async (provider) => {
    const q = request.nextUrl.searchParams.get("q")?.trim() ?? "";
    const limit = Number(request.nextUrl.searchParams.get("limit")) || 15;

    if (q.length < 2) {
      return [];
    }

    return provider.searchStations(q, limit);
  });
}
