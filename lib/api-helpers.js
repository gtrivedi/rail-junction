import { HttpError } from "./http-error";
import { getProvider } from "./providers";
import { isRateLimited } from "./rate-limit";

const NO_STORE = { "Cache-Control": "no-store" };

const getClientKey = (request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

// Shared wrapper for all three API routes. It handles the visitor limit,
// turns errors into clean JSON, and makes sure responses are never cached.
export const handleLookup = async (request, work) => {
  if (isRateLimited(getClientKey(request))) {
    return Response.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429, headers: NO_STORE },
    );
  }

  try {
    const provider = getProvider();
    const data = await work(provider);
    return Response.json(
      { data, meta: { source: provider.source, fetchedAt: new Date().toISOString() } },
      { headers: NO_STORE },
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return Response.json(
        { error: error.message },
        { status: error.status, headers: NO_STORE },
      );
    }
    // Log only the error type, never the message: it could contain a PNR.
    console.error("Lookup failed:", error?.name ?? "UnknownError");
    return Response.json(
      { error: "Something went wrong on our side. Please try again." },
      { status: 500, headers: NO_STORE },
    );
  }
};
