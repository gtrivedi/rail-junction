import Script from "next/script";
import { ADSENSE_CLIENT, isAdsenseActive } from "@/lib/features";

// Loads Google AdSense asynchronously ONLY when NEXT_PUBLIC_FEATURE_ADSENSE=true
// and a valid ca-pub-* publisher ID is provided in NEXT_PUBLIC_ADSENSE_CLIENT.
export default function AdsenseScript() {
  if (!isAdsenseActive) return null;

  return (
    <Script
      id="google-adsense-script"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADSENSE_CLIENT)}`}
    />
  );
}
