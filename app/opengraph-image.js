import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = "Rail Junction: train seat availability and live running status";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Picture shown when the page is shared on social apps and chat.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          color: "#ffffff",
          backgroundImage: "linear-gradient(135deg, #4f46e5, #7c3aed)",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>{SITE_NAME}</div>
        <div style={{ marginTop: 24, fontSize: 44, lineHeight: 1.25 }}>
          Train seat availability, live running status, coach position and station boards
        </div>
        <div style={{ marginTop: 40, fontSize: 32, opacity: 0.85 }}>Free. No login needed.</div>
      </div>
    ),
    size,
  );
}
