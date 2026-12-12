import { handleLookup } from "@/lib/api-helpers";
import { getRailNews } from "@/lib/news";

// GET /api/news
// Ten top Indian Railways stories for today: title, source, link and time. No key needed.
export async function GET(request) {
  return handleLookup(request, () => getRailNews());
}
