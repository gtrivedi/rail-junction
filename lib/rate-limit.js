// Per-IP rate limiter with burst + sustained windows and temporary cooldown for abusive callers.
// Lives in server memory (resets on restart); pair with Redis/Cloudflare WAF at scale.

const BURST_WINDOW_MS = 10_000;
const SUSTAINED_WINDOW_MS = 60_000;
const COOLDOWN_MS = 2 * 60_000;
const STRIKES_BEFORE_COOLDOWN = 3;

const PROFILES = {
  api: { burst: 20, sustained: 50 },
  verify: { burst: 8, sustained: 15 },
};

const buckets = new Map();

const prune = (now) => {
  if (buckets.size <= 1500) return;
  for (const [key, entry] of buckets) {
    if (entry.sustainedResetAt <= now && entry.blockedUntil <= now) {
      buckets.delete(key);
    }
  }
};

export const checkRateLimit = (ip, profileName = "api") => {
  const now = Date.now();
  prune(now);

  const limits = PROFILES[profileName] ?? PROFILES.api;
  const key = `${profileName}:${ip}`;
  let entry = buckets.get(key);

  if (!entry) {
    entry = {
      burstCount: 0,
      burstResetAt: now + BURST_WINDOW_MS,
      sustainedCount: 0,
      sustainedResetAt: now + SUSTAINED_WINDOW_MS,
      strikes: 0,
      blockedUntil: 0,
    };
    buckets.set(key, entry);
  }

  if (entry.blockedUntil > now) {
    return {
      limited: true,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.blockedUntil - now) / 1000)),
    };
  }

  if (entry.burstResetAt <= now) {
    entry.burstCount = 0;
    entry.burstResetAt = now + BURST_WINDOW_MS;
  }
  if (entry.sustainedResetAt <= now) {
    entry.sustainedCount = 0;
    entry.sustainedResetAt = now + SUSTAINED_WINDOW_MS;
    entry.strikes = 0;
  }

  entry.burstCount += 1;
  entry.sustainedCount += 1;

  const burstExceeded = entry.burstCount > limits.burst;
  const sustainedExceeded = entry.sustainedCount > limits.sustained;

  if (burstExceeded || sustainedExceeded) {
    entry.strikes += 1;
    if (entry.strikes >= STRIKES_BEFORE_COOLDOWN) {
      entry.blockedUntil = now + COOLDOWN_MS;
      return {
        limited: true,
        retryAfterSeconds: Math.ceil(COOLDOWN_MS / 1000),
      };
    }

    const resetAt = sustainedExceeded ? entry.sustainedResetAt : entry.burstResetAt;
    return {
      limited: true,
      retryAfterSeconds: Math.max(1, Math.ceil((resetAt - now) / 1000)),
    };
  }

  return { limited: false, retryAfterSeconds: 0 };
};

export const isRateLimited = (ip) => checkRateLimit(ip, "api").limited;
