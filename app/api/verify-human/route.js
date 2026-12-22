import { NextResponse } from "next/server";
import { getClientIp, isMaliciousBot } from "@/lib/bot-check";
import {
  createChallenge,
  HUMAN_COOKIE_NAME,
  HUMAN_TOKEN_TTL_SECONDS,
  issueHumanToken,
  verifyChallengeSolution,
} from "@/lib/human-token";
import { checkRateLimit } from "@/lib/rate-limit";

const NO_STORE = { "Cache-Control": "no-store" };

const guardRequest = (request) => {
  const userAgent = request.headers.get("user-agent") ?? "";
  if (isMaliciousBot(userAgent)) {
    return {
      error: NextResponse.json({ error: "Access denied." }, { status: 403, headers: NO_STORE }),
    };
  }

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return {
      error: NextResponse.json(
        { error: "Cross-site requests are not allowed." },
        { status: 403, headers: NO_STORE },
      ),
    };
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(ip, "verify");
  if (limit.limited) {
    return {
      error: NextResponse.json(
        { error: "Too many verification attempts. Please wait a moment." },
        {
          status: 429,
          headers: { ...NO_STORE, "Retry-After": String(limit.retryAfterSeconds) },
        },
      ),
    };
  }

  return { ip, userAgent };
};

// GET /api/verify-human — issues a short-lived signed proof-of-work challenge.
export async function GET(request) {
  const guard = guardRequest(request);
  if (guard.error) return guard.error;

  const { challenge, difficulty } = createChallenge(guard.ip);
  return NextResponse.json({ challenge, difficulty }, { headers: NO_STORE });
}

// POST /api/verify-human — verifies the solved challenge and sets a signed HttpOnly human cookie.
export async function POST(request) {
  const guard = guardRequest(request);
  if (guard.error) return guard.error;

  const body = await request.json().catch(() => null);
  const valid = verifyChallengeSolution(body?.challenge, body?.solution, guard.ip);

  if (!valid) {
    return NextResponse.json(
      { error: "Automatic human check failed. Please retry." },
      { status: 403, headers: NO_STORE },
    );
  }

  const token = issueHumanToken(guard.ip, guard.userAgent);
  const response = NextResponse.json({ verified: true }, { headers: NO_STORE });
  response.cookies.set(HUMAN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: HUMAN_TOKEN_TTL_SECONDS,
  });
  return response;
}
