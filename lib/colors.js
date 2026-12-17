// Central color tokens for UI accents, time-of-day bands, and custom SVG illustrations.
// Import COLORS from here instead of hardcoding hex strings inside page/component files.
export const COLORS = {
  common: {
    white: "#ffffff",
  },
  timeBands: {
    early: "#6366f1",
    morning: "#f59e0b",
    afternoon: "#ea580c",
    evening: "#e11d48",
    night: "#4f46e5",
    morningGlowSoft: "rgba(245, 158, 11, 0.35)",
    morningGlowBright: "rgba(245, 158, 11, 0.85)",
  },
  engine: {
    smokePrimary: "#94a3b8",
    smokeSecondary: "#cbd5e1",
    beam: "#fde047",
    lamp: "#fef08a",
    cab: "#0f172a",
    roof: "#334155",
    boiler: "#1e293b",
    dome: "#b45309",
    wheelRim: "#dc2626",
  },
  cardTones: {
    findTrain: "sky",
    availability: "indigo",
  },
  shadows: {
    primaryGlow: "rgba(79, 70, 229, 0.35)",
    primaryHover: "rgba(79, 70, 229, 0.28)",
    subtle: "rgba(15, 23, 42, 0.06)",
    chipHover: "rgba(15, 23, 42, 0.25)",
  },
};
