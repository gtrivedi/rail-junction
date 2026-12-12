import { css } from "styled-components";

// Screen widths where the layout changes.
export const up = {
  sm: "@media (min-width: 640px)",
  md: "@media (min-width: 768px)",
  lg: "@media (min-width: 1024px)",
};

export const dark = "@media (prefers-color-scheme: dark)";

// Background and text colour with a light and a dark version.
// Shape: { bg, fg, darkBg, darkFg }.
export const palette = ({ bg, fg, darkBg, darkFg }) => css`
  background: ${bg};
  color: ${fg};

  ${dark} {
    background: ${darkBg};
    color: ${darkFg};
  }
`;

// Seat status colours: green = available, amber = RAC, orange = waiting list, red = not available.
export const TONES = {
  green: { bg: "#d1fae5", fg: "#065f46", darkBg: "rgba(16, 185, 129, 0.15)", darkFg: "#6ee7b7" },
  amber: { bg: "#fef3c7", fg: "#92400e", darkBg: "rgba(245, 158, 11, 0.15)", darkFg: "#fcd34d" },
  orange: { bg: "#ffedd5", fg: "#9a3412", darkBg: "rgba(249, 115, 22, 0.15)", darkFg: "#fdba74" },
  red: { bg: "#ffe4e6", fg: "#9f1239", darkBg: "rgba(244, 63, 94, 0.15)", darkFg: "#fda4af" },
  slate: { bg: "#f1f5f9", fg: "#334155", darkBg: "rgba(51, 65, 85, 0.4)", darkFg: "#cbd5e1" },
};

// Train number pill colour for each train type.
export const TRAIN_TYPE_COLORS = {
  premium: { bg: "#ede9fe", fg: "#5b21b6", darkBg: "rgba(139, 92, 246, 0.15)", darkFg: "#c4b5fd" },
  superfast: { bg: "#dbeafe", fg: "#1e40af", darkBg: "rgba(59, 130, 246, 0.15)", darkFg: "#93c5fd" },
  mail: { bg: "#fce7f3", fg: "#9d174d", darkBg: "rgba(236, 72, 153, 0.15)", darkFg: "#f9a8d4" },
  express: { bg: "#cffafe", fg: "#155e75", darkBg: "rgba(6, 182, 212, 0.15)", darkFg: "#67e8f9" },
  passenger: { bg: "#e7e5e4", fg: "#292524", darkBg: "rgba(120, 113, 108, 0.2)", darkFg: "#d6d3d1" },
  emu: { bg: "#ecfccb", fg: "#3f6212", darkBg: "rgba(132, 204, 22, 0.15)", darkFg: "#bef264" },
  other: { bg: "#f1f5f9", fg: "#334155", darkBg: "rgba(51, 65, 85, 0.4)", darkFg: "#cbd5e1" },
};

// Coach colour in the coach position strip.
export const COACH_COLORS = {
  loco: { bg: "#334155", fg: "#ffffff", darkBg: "#475569", darkFg: "#ffffff" },
  ac: { bg: "#e0f2fe", fg: "#0c4a6e", darkBg: "rgba(14, 165, 233, 0.2)", darkFg: "#bae6fd" },
  sleeper: { bg: "#fef3c7", fg: "#78350f", darkBg: "rgba(245, 158, 11, 0.2)", darkFg: "#fde68a" },
  seater: { bg: "#d1fae5", fg: "#064e3b", darkBg: "rgba(16, 185, 129, 0.2)", darkFg: "#a7f3d0" },
  general: { bg: "#ffe4e6", fg: "#881337", darkBg: "rgba(244, 63, 94, 0.2)", darkFg: "#fecdd3" },
  pantry: { bg: "#ede9fe", fg: "#4c1d95", darkBg: "rgba(139, 92, 246, 0.2)", darkFg: "#ddd6fe" },
  other: { bg: "#e2e8f0", fg: "#334155", darkBg: "rgba(51, 65, 85, 0.5)", darkFg: "#cbd5e1" },
};

// Banner colour for each phase of a train's journey.
export const PHASE_COLORS = {
  RUNNING: { bg: "#eef2ff", fg: "#3730a3", darkBg: "rgba(99, 102, 241, 0.1)", darkFg: "#a5b4fc" },
  NOT_STARTED: { bg: "#f1f5f9", fg: "#334155", darkBg: "rgba(51, 65, 85, 0.4)", darkFg: "#cbd5e1" },
  COMPLETED: { bg: "#ecfdf5", fg: "#065f46", darkBg: "rgba(16, 185, 129, 0.1)", darkFg: "#6ee7b7" },
};
