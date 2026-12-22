import { getClientIp, isMaliciousBot, verifyGenuineSearchBot } from "./bot-check";
import { HttpError } from "./http-error";
import { HUMAN_COOKIE_NAME, verifyHumanToken } from "./human-token";
import { getProvider } from "./providers";
import { checkRateLimit } from "./rate-limit";

const NO_STORE = { "Cache-Control": "no-store" };

const isCrossOrigin = (request) => {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return true;

  const origin = request.headers.get("origin");
  if (!origin) return false;

  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) return false;

  try {
    return new URL(origin).host.toLowerCase() !== host.toLowerCase();
  } catch {
    return true;
  }
};

// Shared wrapper for all /api lookup routes. Enforces bot filtering, same-origin check,
// per-IP rate limits, and automatic human verification while allowing DNS-verified
// Google/Bing crawlers so organic SEO is never disrupted.
export const handleLookup = async (request, work) => {
  const ip = getClientIp(request);
  const userAgent = request.headers.get("user-agent") ?? "";

  if (isMaliciousBot(userAgent)) {
    return Response.json({ error: "Access denied." }, { status: 403, headers: NO_STORE });
  }

  if (isCrossOrigin(request)) {
    return Response.json(
      { error: "Cross-origin API requests are not allowed." },
      { status: 403, headers: NO_STORE },
    );
  }

  // Genuine search crawlers (verified via reverse+forward DNS) are never blocked.
  // Spoofed "Googlebot"/"Bingbot" UAs fail DNS verification and are treated as untrusted.
  const botCheck = await verifyGenuineSearchBot(userAgent, ip);

  if (!botCheck.verified) {
    const limit = checkRateLimit(ip, "api");
    if (limit.limited) {
      return Response.json(
        { error: "Too many requests. Please wait a minute and try again." },
        {
          status: 429,
          headers: { ...NO_STORE, "Retry-After": String(limit.retryAfterSeconds) },
        },
      );
    }

    const token = request.cookies?.get(HUMAN_COOKIE_NAME)?.value ?? "";
    if (!verifyHumanToken(token, ip, userAgent)) {
      return Response.json(
        {
          error: "Automatic human verification is required. Please refresh and try again.",
          code: "HUMAN_CHECK_REQUIRED",
        },
        { status: 403, headers: NO_STORE },
      );
    }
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
