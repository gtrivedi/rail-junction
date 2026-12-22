"use client";

import { keyframes, styled } from "@mui/material/styles";

const waveFlag = keyframes`
  0%   { transform: perspective(90px) rotateY(0deg) skewY(0deg); }
  25%  { transform: perspective(90px) rotateY(-14deg) skewY(3deg); }
  50%  { transform: perspective(90px) rotateY(10deg) skewY(-2.5deg); }
  75%  { transform: perspective(90px) rotateY(-10deg) skewY(2deg); }
  100% { transform: perspective(90px) rotateY(0deg) skewY(0deg); }
`;

const FlagSvg = styled("svg")({
  display: "inline-block",
  verticalAlign: "middle",
  borderRadius: 2,
  boxShadow: "0 0 0 0.5px rgba(15, 23, 42, 0.18)",
  flexShrink: 0,
  cursor: "pointer",
  transformOrigin: "left center",
  "&:hover": {
    animation: `${waveFlag} 0.9s ease-in-out infinite`,
  },
  "@media (prefers-reduced-motion: reduce)": {
    "&:hover": {
      animation: "none",
    },
  },
});

// Crisp Indian tricolour flag (18x12) with Ashoka Chakra. Waves like a flag on hover.
export function IndiaFlag() {
  return (
    <FlagSvg
      width="18"
      height="12"
      viewBox="0 0 18 12"
      aria-label="India"
      role="img"
    >
      <rect width="18" height="4" fill="#FF9933" />
      <rect y="4" width="18" height="4" fill="#FFFFFF" />
      <rect y="8" width="18" height="4" fill="#138808" />
      <circle cx="9" cy="6" r="1.45" fill="none" stroke="#000080" strokeWidth="0.45" />
      <circle cx="9" cy="6" r="0.35" fill="#000080" />
    </FlagSvg>
  );
}
