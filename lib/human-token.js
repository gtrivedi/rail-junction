import crypto from "node:crypto";
import { POW_DIFFICULTY, verifyPow } from "./human-pow";

export const HUMAN_COOKIE_NAME = "rj_human";
export const HUMAN_TOKEN_TTL_SECONDS = 30 * 60; // 30 minutes
const CHALLENGE_TTL_MS = 2 * 60 * 1000; // 2 minutes

// Keep a stable fallback secret across dev HMR reloads; set HUMAN_CHECK_SECRET in production.
const getSecret = () => {
  if (process.env.HUMAN_CHECK_SECRET) return process.env.HUMAN_CHECK_SECRET;
  if (!globalThis.__rjHumanSecret) {
    globalThis.__rjHumanSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalThis.__rjHumanSecret;
};

const sign = (payload) =>
  crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");

const safeEqual = (a, b) => {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
};

const fingerprintUa = (userAgent) =>
  crypto
    .createHash("sha256")
    .update(String(userAgent ?? "").slice(0, 200))
    .digest("base64url")
    .slice(0, 12);

export const createChallenge = (ip) => {
  const nonce = crypto.randomBytes(12).toString("base64url");
  const exp = Date.now() + CHALLENGE_TTL_MS;
  const payload = `${nonce}.${exp}`;
  const sig = sign(`ch:${payload}:${ip}`);
  return {
    challenge: `${payload}.${sig}`,
    difficulty: POW_DIFFICULTY,
  };
};

export const verifyChallengeSolution = (challenge, solution, ip) => {
  if (typeof challenge !== "string" || typeof solution !== "string") return false;
  const parts = challenge.split(".");
  if (parts.length !== 3) return false;

  const [nonce, expRaw, sig] = parts;
  const exp = Number(expRaw);
  if (!nonce || !Number.isFinite(exp) || exp < Date.now()) return false;

  const expectedSig = sign(`ch:${nonce}.${expRaw}:${ip}`);
  if (!safeEqual(sig, expectedSig)) return false;

  return verifyPow(nonce, solution, POW_DIFFICULTY);
};

export const issueHumanToken = (ip, userAgent) => {
  const exp = Date.now() + HUMAN_TOKEN_TTL_SECONDS * 1000;
  const ua = fingerprintUa(userAgent);
  const payload = `${exp}.${ua}`;
  const sig = sign(`tk:${payload}:${ip}`);
  return `${payload}.${sig}`;
};

export const verifyHumanToken = (token, ip, userAgent) => {
  if (typeof token !== "string" || !token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [expRaw, ua, sig] = parts;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  if (ua !== fingerprintUa(userAgent)) return false;

  const expectedSig = sign(`tk:${expRaw}.${ua}:${ip}`);
  return safeEqual(sig, expectedSig);
};
