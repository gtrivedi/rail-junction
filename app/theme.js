import { createTheme } from "@mui/material/styles";

// [background, text] pairs for the small coloured pills: seat status and train type.
const lightTones = {
  green: ["#d1fae5", "#065f46"],
  amber: ["#fef3c7", "#92400e"],
  orange: ["#ffedd5", "#9a3412"],
  red: ["#ffe4e6", "#9f1239"],
  slate: ["#f1f5f9", "#334155"],
  running: ["#eef2ff", "#3730a3"],
  premium: ["#ede9fe", "#5b21b6"],
  superfast: ["#dbeafe", "#1e40af"],
  mail: ["#fce7f3", "#9d174d"],
  express: ["#cffafe", "#155e75"],
  passenger: ["#e7e5e4", "#292524"],
  emu: ["#ecfccb", "#3f6212"],
  other: ["#f1f5f9", "#334155"],
};

const darkTones = {
  green: ["rgba(16,185,129,0.15)", "#6ee7b7"],
  amber: ["rgba(245,158,11,0.15)", "#fcd34d"],
  orange: ["rgba(249,115,22,0.15)", "#fdba74"],
  red: ["rgba(244,63,94,0.15)", "#fda4af"],
  slate: ["rgba(51,65,85,0.4)", "#cbd5e1"],
  running: ["rgba(99,102,241,0.15)", "#a5b4fc"],
  premium: ["rgba(139,92,246,0.15)", "#c4b5fd"],
  superfast: ["rgba(59,130,246,0.15)", "#93c5fd"],
  mail: ["rgba(236,72,153,0.15)", "#f9a8d4"],
  express: ["rgba(6,182,212,0.15)", "#67e8f9"],
  passenger: ["rgba(120,113,108,0.2)", "#d6d3d1"],
  emu: ["rgba(132,204,22,0.15)", "#bef264"],
  other: ["rgba(51,65,85,0.4)", "#cbd5e1"],
};

// Colours of the coaches in the coach position strip.
const lightCoach = {
  loco: ["#334155", "#ffffff"],
  ac: ["#e0f2fe", "#0c4a6e"],
  sleeper: ["#fef3c7", "#78350f"],
  seater: ["#d1fae5", "#064e3b"],
  general: ["#ffe4e6", "#881337"],
  pantry: ["#ede9fe", "#4c1d95"],
  other: ["#e2e8f0", "#334155"],
};

const darkCoach = {
  loco: ["#475569", "#ffffff"],
  ac: ["rgba(14,165,233,0.2)", "#bae6fd"],
  sleeper: ["rgba(245,158,11,0.2)", "#fde68a"],
  seater: ["rgba(16,185,129,0.2)", "#a7f3d0"],
  general: ["rgba(244,63,94,0.2)", "#fecdd3"],
  pantry: ["rgba(139,92,246,0.2)", "#ddd6fe"],
  other: ["rgba(51,65,85,0.5)", "#cbd5e1"],
};

// [background, border, accent] for the very light section tints: one per tool card, plus rose
// (news) and teal (FAQ). The accent is for small details such as arrows and source names, and
// reads clearly on its own tint.
const lightSurfaces = {
  indigo: ["#eef2ff", "#c7d2fe", "#4338ca"],
  amber: ["#fffbeb", "#fde68a", "#c2410c"],
  emerald: ["#ecfdf5", "#a7f3d0", "#047857"],
  sky: ["#f0f9ff", "#bae6fd", "#0369a1"],
  violet: ["#f5f3ff", "#ddd6fe", "#6d28d9"],
  rose: ["#fff1f2", "#fecdd3", "#be123c"],
  teal: ["#f0fdfa", "#99f6e4", "#0f766e"],
};

const darkSurfaces = {
  indigo: ["rgba(99,102,241,0.1)", "rgba(99,102,241,0.3)", "#a5b4fc"],
  amber: ["rgba(245,158,11,0.08)", "rgba(245,158,11,0.3)", "#fdba74"],
  emerald: ["rgba(16,185,129,0.08)", "rgba(16,185,129,0.3)", "#6ee7b7"],
  sky: ["rgba(14,165,233,0.08)", "rgba(14,165,233,0.3)", "#7dd3fc"],
  violet: ["rgba(139,92,246,0.1)", "rgba(139,92,246,0.3)", "#c4b5fd"],
  rose: ["rgba(244,63,94,0.08)", "rgba(244,63,94,0.3)", "#fda4af"],
  teal: ["rgba(20,184,166,0.08)", "rgba(20,184,166,0.3)", "#5eead4"],
};

const toSurfaces = (triples) =>
  Object.fromEntries(
    Object.entries(triples).map(([name, [bg, border, accent]]) => [name, { bg, border, accent }]),
  );

const toColours = (pairs) =>
  Object.fromEntries(Object.entries(pairs).map(([name, [bg, fg]]) => [name, { bg, fg }]));

const sharedPalette = {
  primary: { main: "#4f46e5", dark: "#4338ca", contrastText: "#ffffff" },
  info: { main: "#4f46e5" },
  success: { main: "#059669" },
  warning: { main: "#ea580c" },
  error: { main: "#e11d48" },
};

// Light and dark follow the visitor's system setting (prefers-color-scheme), with no flash on load.
const theme = createTheme({
  cssVariables: { colorSchemeSelector: "media" },
  colorSchemes: {
    light: {
      palette: {
        ...sharedPalette,
        background: { default: "#f8fafc", paper: "#ffffff" },
        // Dark enough to read on every tinted card (at least 4.5 to 1).
        text: { primary: "#0f172a", secondary: "#475569" },
        divider: "#e2e8f0",
        outline: { strong: "#cbd5e1" },
        tone: toColours(lightTones),
        coach: toColours(lightCoach),
        surface: toSurfaces(lightSurfaces),
      },
    },
    dark: {
      palette: {
        ...sharedPalette,
        background: { default: "#020617", paper: "#0f172a" },
        text: { primary: "#f1f5f9", secondary: "#94a3b8" },
        divider: "#1e293b",
        outline: { strong: "#334155" },
        tone: toColours(darkTones),
        coach: toColours(darkCoach),
        surface: toSurfaces(darkSurfaces),
      },
    },
  },
  shape: { borderRadius: 12 },
  // Normal text is 1px larger than MUI's defaults; headings are sized where they are styled.
  typography: {
    fontFamily: 'var(--font-geist-sans), system-ui, -apple-system, "Segoe UI", sans-serif',
    fontSize: 14,
    body1: { fontSize: "1.0625rem" },
    body2: { fontSize: "0.9375rem" },
    caption: { fontSize: "0.8125rem" },
    button: { fontSize: "0.9375rem" },
  },
  components: {
    // Footer links scroll smoothly to their section, unless the visitor prefers less motion.
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "smooth",
          // Keeps a linked section clear of the sticky header.
          scrollPaddingTop: "88px",
          "@media (prefers-reduced-motion: reduce)": { scrollBehavior: "auto" },
        },
      },
    },
    // White (or dark panel) fields stand out on shaded boxes, and placeholders stay readable.
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme: current }) => ({
          // Same height with or without an icon; inline buttons use the same 42px (see ui.jsx).
          minHeight: 42,
          backgroundColor: current.vars.palette.background.paper,
          "& input::placeholder": { opacity: 0.8 },
        }),
        notchedOutline: ({ theme: current }) => ({
          borderColor: current.vars.palette.outline.strong,
        }),
      },
    },
    MuiAlert: {
      styleOverrides: { root: { fontSize: "0.9375rem", borderRadius: 12 } },
    },
    MuiChip: {
      styleOverrides: { root: { fontSize: "0.875rem" } },
    },
    MuiTooltip: {
      styleOverrides: { tooltip: { fontSize: "0.75rem" } },
    },
  },
});

export default theme;
