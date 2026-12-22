"use client";

import { useEffect, useRef } from "react";
import { styled } from "@mui/material/styles";
import { ADSENSE_CLIENT, isAdsenseActive } from "@/lib/features";

const AdWrap = styled("aside")(({ theme }) => ({
  marginTop: theme.spacing(3),
  padding: theme.spacing(1.25),
  borderRadius: 14,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  textAlign: "center",
  minHeight: 110,
}));

const AdLabel = styled("div")(({ theme }) => ({
  marginBottom: theme.spacing(0.75),
  fontSize: "0.68rem",
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: theme.vars.palette.text.secondary,
}));

// Responsive Google AdSense ad unit. Renders nothing unless NEXT_PUBLIC_FEATURE_ADSENSE=true,
// a valid NEXT_PUBLIC_ADSENSE_CLIENT (ca-pub-...) is set, and a slot ID is configured.
export default function AdSlot({ slot, format = "auto", fullWidthResponsive = true }) {
  const pushedRef = useRef(false);
  const slotId = String(slot ?? "").trim();

  useEffect(() => {
    if (!isAdsenseActive || !slotId || pushedRef.current) return;
    pushedRef.current = true;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // AdSense script not yet ready or blocked by browser extension.
    }
  }, [slotId]);

  if (!isAdsenseActive || !slotId) return null;

  return (
    <AdWrap aria-label="Advertisement">
      <AdLabel>Advertisement</AdLabel>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </AdWrap>
  );
}
