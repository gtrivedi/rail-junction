import dns from "node:dns/promises";
import net from "node:net";

// Official search engine crawlers we must never block for organic SEO traffic.
// Google and Bing support reverse+forward DNS verification to separate genuine bots from spoofers.
const SEARCH_BOTS = [
  {
    name: "google",
    pattern: /googlebot|adsbot-google|google-inspectiontool|apis-google|storebot-google|googleother/i,
    allowedHostSuffixes: [".googlebot.com", ".google.com", ".googleusercontent.com"],
  },
  {
    name: "bing",
    pattern: /bingbot|msnbot|bingpreview|adidxbot/i,
    allowedHostSuffixes: [".search.msn.com"],
  },
  {
    name: "duckduckgo",
    pattern: /duckduckbot/i,
    allowedHostSuffixes: [".duckduckgo.com"],
  },
  {
    name: "apple",
    pattern: /applebot/i,
    allowedHostSuffixes: [".applebot.apple.com"],
  },
  {
    name: "yahoo",
    pattern: /slurp/i,
    allowedHostSuffixes: [".crawl.yahoo.net"],
  },
  {
    name: "yandex",
    pattern: /yandexbot|yandexmobilebot|yandeximages/i,
    allowedHostSuffixes: [".yandex.ru", ".yandex.net", ".yandex.com"],
  },
  {
    name: "baidu",
    pattern: /baiduspider/i,
    allowedHostSuffixes: [".baidu.com", ".baidu.jp"],
  },
];

// Known vulnerability scanners and exploit tools that have no legitimate reason to access the app.
const MALICIOUS_BOT_PATTERN =
  /sqlmap|nikto|nessus|masscan|zgrab|acunetix|nuclei|scrapy|gobuster|dirbuster|ffuf|wpscan|havij|netsparker/i;

const DNS_CACHE_TTL_MS = 60 * 60 * 1000;
const DNS_TIMEOUT_MS = 2_000;
const dnsCache = new Map();

const withTimeout = (promise, ms) =>
  Promise.race([
    promise,
    new Promise((_, reject) => {
      const timer = setTimeout(() => reject(new Error("DNS timeout")), ms);
      timer.unref?.();
    }),
  ]);

const isPrivateOrLocalIp = (ip) => {
  if (!ip || ip === "local" || ip === "::1" || ip === "127.0.0.1") return true;
  if (ip.startsWith("10.") || ip.startsWith("192.168.") || ip.startsWith("169.254.")) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)) return true;
  if (ip.startsWith("fc") || ip.startsWith("fd") || ip.startsWith("fe80:")) return true;
  return false;
};

export const getClientIp = (request) => {
  const raw =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    "";
  const cleaned = raw.trim().replace(/^::ffff:/, "");
  return cleaned || "local";
};

export const isMaliciousBot = (userAgent) =>
  typeof userAgent === "string" && MALICIOUS_BOT_PATTERN.test(userAgent);

export const matchClaimedSearchBot = (userAgent) => {
  if (typeof userAgent !== "string" || !userAgent) return null;
  return SEARCH_BOTS.find((bot) => bot.pattern.test(userAgent)) ?? null;
};

// Verifies a claimed search crawler using the official Google/Bing double-DNS method:
// 1. Reverse DNS (PTR) on the IP must end with an official suffix (e.g. .googlebot.com).
// 2. Forward DNS (A/AAAA) on that hostname must resolve back to the exact same IP.
export const verifyGenuineSearchBot = async (userAgent, ip) => {
  const bot = matchClaimedSearchBot(userAgent);
  if (!bot) return { claimed: false, verified: false, bot: null };

  if (!net.isIP(ip) || isPrivateOrLocalIp(ip)) {
    return { claimed: true, verified: false, bot: bot.name };
  }

  const cacheKey = `${bot.name}:${ip}`;
  const cached = dnsCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return { claimed: true, verified: cached.verified, bot: bot.name };
  }

  let verified = false;
  try {
    const hostnames = await withTimeout(dns.reverse(ip), DNS_TIMEOUT_MS);
    const matchedHost = hostnames.find((host) => {
      const lower = host.toLowerCase();
      return bot.allowedHostSuffixes.some((suffix) => lower.endsWith(suffix));
    });

    if (matchedHost) {
      const addresses = await withTimeout(
        net.isIPv6(ip) ? dns.resolve6(matchedHost) : dns.resolve4(matchedHost),
        DNS_TIMEOUT_MS,
      );
      verified = addresses.includes(ip);
    }
  } catch {
    verified = false;
  }

  if (dnsCache.size > 500) {
    const now = Date.now();
    for (const [key, entry] of dnsCache) {
      if (entry.expiresAt <= now) dnsCache.delete(key);
    }
  }
  dnsCache.set(cacheKey, { verified, expiresAt: Date.now() + DNS_CACHE_TTL_MS });

  return { claimed: true, verified, bot: bot.name };
};
