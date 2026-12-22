import { NextResponse } from "next/server";

// Known vulnerability scanners and automated exploit tools.
// Genuine search crawlers (Googlebot, Bingbot, DuckDuckBot, Applebot) are never matched here.
const MALICIOUS_UA =
  /sqlmap|nikto|nessus|masscan|zgrab|acunetix|nuclei|scrapy|gobuster|dirbuster|ffuf|wpscan|havij|netsparker/i;

// Common exploit / probe paths that do not exist in this app.
const BLOCKED_PATH =
  /^\/(\.env|\.git|wp-admin|wp-login\.php|xmlrpc\.php|phpmyadmin|pma|cgi-bin|admin\.php)/i;

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(self)",
  "X-DNS-Prefetch-Control": "on",
};

// Next.js 16 Proxy: adds baseline security headers and drops exploit probes/scanners
// while keeping all HTML pages, robots.txt, and sitemap.xml 100% open to Google & Bing.
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const userAgent = request.headers.get("user-agent") ?? "";

  if (BLOCKED_PATH.test(pathname)) {
    return new NextResponse("Not Found", { status: 404, headers: SECURITY_HEADERS });
  }

  if (MALICIOUS_UA.test(userAgent)) {
    return new NextResponse("Forbidden", { status: 403, headers: SECURITY_HEADERS });
  }

  const response = NextResponse.next();
  for (const [header, value] of Object.entries(SECURITY_HEADERS)) {
    response.headers.set(header, value);
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
