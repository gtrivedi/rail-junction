"use client";

import { solvePow } from "./human-pow";

const VERIFY_ENDPOINT = "/api/verify-human";
// Refresh silently before the 30-minute server cookie expires.
const CLIENT_TTL_MS = 25 * 60 * 1000;

let verifiedUntil = 0;
let inFlight = null;

const runVerification = async () => {
  const challengeRes = await fetch(VERIFY_ENDPOINT, {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });
  if (!challengeRes.ok) return false;

  const { challenge, difficulty } = (await challengeRes.json().catch(() => null)) ?? {};
  const nonce = typeof challenge === "string" ? challenge.split(".")[0] : "";
  if (!nonce) return false;

  const solution = solvePow(nonce, difficulty);
  if (solution === null) return false;

  const verifyRes = await fetch(VERIFY_ENDPOINT, {
    method: "POST",
    credentials: "same-origin",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ challenge, solution }),
  });

  if (verifyRes.ok) {
    verifiedUntil = Date.now() + CLIENT_TTL_MS;
    return true;
  }
  return false;
};

// Automatically verifies the browser in the background (~3ms, invisible to users).
// Concurrent callers share one in-flight verification request.
export const ensureHumanVerified = (force = false) => {
  if (!force && verifiedUntil > Date.now()) {
    return Promise.resolve(true);
  }
  if (!inFlight) {
    inFlight = runVerification()
      .catch(() => false)
      .finally(() => {
        inFlight = null;
      });
  }
  return inFlight;
};

// Drop-in replacement for fetch() on internal /api/* routes.
// Ensures the human cookie is ready first and transparently re-verifies once if it expired.
export const apiFetch = async (url, init = {}) => {
  await ensureHumanVerified(false);
  const options = { credentials: "same-origin", cache: "no-store", ...init };
  const response = await fetch(url, options);

  if (response.status === 403) {
    const body = await response.clone().json().catch(() => null);
    if (body?.code === "HUMAN_CHECK_REQUIRED") {
      const ok = await ensureHumanVerified(true);
      if (ok) {
        return fetch(url, options);
      }
    }
  }

  return response;
};
