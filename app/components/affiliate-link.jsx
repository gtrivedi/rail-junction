"use client";

import { buildAffiliateUrl, trackAffiliateClick } from "@/lib/affiliates";
import { FEATURES } from "@/lib/features";

/**
 * Reusable SEO-safe, compliance-ready outbound affiliate link.
 * - Enforces target="_blank" and rel="sponsored nofollow noopener noreferrer".
 * - Validates URLs and dynamically appends non-PII UTM parameters (source page, station, train).
 * - Renders nothing (null) if affiliates are disabled or the URL is missing/invalid.
 * - Fires optional PII-free click analytics via trackAffiliateClick.
 */
export default function AffiliateLink({
  href,
  partnerId = "",
  category = "",
  placement = "site",
  stationCode = "",
  trainNumber = "",
  as: Component = "a",
  onClick,
  children,
  ...rest
}) {
  if (!FEATURES.affiliates) return null;

  const safeUrl = buildAffiliateUrl(href, {
    placement,
    partnerId,
    stationCode,
    trainNumber,
  });
  if (!safeUrl) return null;

  const handleClick = (event) => {
    trackAffiliateClick({
      partnerId,
      category,
      placement,
      stationCode,
      trainNumber,
    });
    onClick?.(event);
  };

  return (
    <Component
      href={safeUrl}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      onClick={handleClick}
      {...rest}
    >
      {children}
    </Component>
  );
}
