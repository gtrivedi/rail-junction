// Very simple per-visitor limit: 30 requests per minute.
// It lives in server memory, so it resets on restart and is per server instance.
// That is fine for a learning project; use a shared store (e.g. Redis) at scale.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;
const hits = new Map();

export const isRateLimited = (key) => {
  const now = Date.now();

  // Clean out old entries now and then so the map doesn't grow forever.
  if (hits.size > 1000) {
    for (const [storedKey, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(storedKey);
    }
  }

  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_REQUESTS;
};
