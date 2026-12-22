"use client";

import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import DepartureBoardIcon from "@mui/icons-material/DepartureBoard";
import DirectionsTransitIcon from "@mui/icons-material/DirectionsTransit";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import TrainOutlinedIcon from "@mui/icons-material/TrainOutlined";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import { keyframes, styled } from "@mui/material/styles";
import { CITY_GUIDES } from "@/lib/city-guides";
import { COLORS } from "@/lib/colors";
import { TEXT } from "@/lib/constants";
import { PAGES } from "@/lib/pages";
import { SECTION } from "@/lib/sections";
import CityLandmarkArt from "./city-landmark-art";
import { IndiaFlag, forwardAllBut } from "./ui";

const pulse = keyframes({
  "0%, 100%": { opacity: 1, transform: "scale(1)" },
  "50%": { opacity: 0.45, transform: "scale(0.85)" },
});

const marquee = keyframes({
  "0%": { transform: "translateX(0)" },
  "100%": { transform: "translateX(-50%)" },
});

const glide = keyframes({
  "0%": { transform: "translateX(-340px)" },
  "100%": { transform: "translateX(560px)" },
});

const floatSlow = keyframes({
  "0%, 100%": { transform: "translateY(0px)" },
  "50%": { transform: "translateY(-5px)" },
});

const sleeperSlide = keyframes({
  "0%": { strokeDashoffset: 0 },
  "100%": { strokeDashoffset: 28 },
});

const flagWave = keyframes({
  "0%, 100%": { transform: "rotate(-12deg)" },
  "50%": { transform: "rotate(16deg)" },
});

const clockSpin = keyframes({
  "0%": { transform: "rotate(0deg)" },
  "100%": { transform: "rotate(360deg)" },
});

const CITY_GUIDE_PATH = PAGES?.cityGuide?.path ?? "/city-guide";

const QUICK_LINKS = [
  { label: PAGES.findTrain.name, href: `#${SECTION.findTrain}`, icon: SearchOutlinedIcon, color: COLORS.pageThemes["/find-a-train"].icon },
  { label: PAGES.availability.name, href: `#${SECTION.availability}`, icon: ConfirmationNumberOutlinedIcon, color: COLORS.pageThemes["/seat-availability"].icon },
  { label: PAGES.liveStatus.name, href: `#${SECTION.liveStatus}`, icon: DirectionsTransitIcon, color: COLORS.pageThemes["/live-running-status"].icon },
  { label: PAGES.stationExplorer.name, href: `#${SECTION.stationExplorer}`, icon: DepartureBoardIcon, color: COLORS.pageThemes["/station-explorer"].icon },
  { label: TEXT.cards.cityGuide.title, href: CITY_GUIDE_PATH, icon: LocationCityOutlinedIcon, color: COLORS.pageThemes["/city-guide"].icon },
  { label: PAGES.coach.name, href: `#${SECTION.coach}`, icon: ViewColumnOutlinedIcon, color: COLORS.pageThemes["/coach-position"].icon },
];

const COACH_OFFSETS = [0, 104];
const COACH_WINDOWS = [10, 34, 58];

// Shared express train coach + coupler used in the hero SVG scene.
function ExpressCoach({ x }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <rect
        x="0"
        y="256"
        width="96"
        height="34"
        rx="6"
        fill="url(#rj-express)"
        stroke="#4f46e5"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <rect x="1" y="274" width="94" height="5" fill="url(#rj-stripe)" />
      {COACH_WINDOWS.map((wx) => (
        <rect
          key={wx}
          x={wx}
          y="263"
          width="18"
          height="9"
          rx="2.5"
          fill="#1e293b"
          fillOpacity="0.82"
        />
      ))}
      <circle cx="20" cy="292" r="4" fill="#334155" />
      <circle cx="76" cy="292" r="4" fill="#334155" />
      <rect x="96" y="276" width="8" height="6" fill="#334155" />
    </g>
  );
}

// --- Hero ---

const HeroWrap = styled("section")(({ theme }) => ({
  position: "relative",
  maxWidth: "100%",
  minWidth: 0,
  overflow: "hidden",
  borderRadius: 16,
  border: `1px solid ${theme.vars.palette.surface.indigo.border}`,
  background: `linear-gradient(145deg, ${theme.vars.palette.surface.indigo.bg} 0%, ${theme.vars.palette.background.paper} 52%, ${theme.vars.palette.surface.teal.bg} 100%)`,
  padding: theme.spacing(2.5, 2, 2),
  marginBottom: theme.spacing(3),
  [theme.breakpoints.up("sm")]: {
    borderRadius: 20,
    padding: theme.spacing(4, 3.5, 3),
    marginBottom: theme.spacing(4),
  },
  [theme.breakpoints.up("lg")]: {
    padding: theme.spacing(5, 5, 3.5),
  },
}));

const HeroGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  alignItems: "center",
  gap: theme.spacing(2.5),
  [theme.breakpoints.up("sm")]: {
    gap: theme.spacing(3.5),
  },
  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "minmax(0, 1.08fr) minmax(0, 0.92fr)",
    gap: theme.spacing(4),
  },
}));

const HeroCopy = styled("div")(({ theme }) => ({
  minWidth: 0,
  textAlign: "center",
  [theme.breakpoints.up("lg")]: {
    textAlign: "left",
  },
}));

const HeroVisual = styled("div")(({ theme }) => ({
  position: "relative",
  minWidth: 0,
  width: "100%",
  maxWidth: 560,
  margin: "0 auto",
  overflow: "hidden",
  borderRadius: 14,
  "& svg": {
    width: "100%",
    height: "auto",
    display: "block",
    overflow: "hidden",
  },
  "& .rj-train": {
    animation: `${glide} 9.5s cubic-bezier(0.35, 0.05, 0.65, 0.95) infinite`,
  },
  "& .rj-sleepers": {
    animation: `${sleeperSlide} 1.4s linear infinite`,
  },
  "& .rj-float": {
    animation: `${floatSlow} 4.2s ease-in-out infinite`,
  },
  "& .rj-float-delay": {
    animation: `${floatSlow} 4.8s ease-in-out 1.2s infinite`,
  },
  "& .rj-flag": {
    animation: `${flagWave} 1.5s ease-in-out infinite`,
    transformOrigin: "178px 228px",
  },
  "& .rj-clock-sec": {
    animation: `${clockSpin} 10s linear infinite`,
    transformOrigin: "96px 158px",
  },
  "& .rj-signal-glow": {
    animation: `${pulse} 2.2s ease-in-out infinite`,
    transformBox: "fill-box",
    transformOrigin: "center",
  },
  "@media (prefers-reduced-motion: reduce)": {
    "& .rj-train, & .rj-sleepers, & .rj-float, & .rj-float-delay, & .rj-flag, & .rj-clock-sec, & .rj-signal-glow": {
      animation: "none",
    },
    "& .rj-train": { transform: "translateX(80px)" },
  },
  ...theme.applyStyles("dark", {
    "& .rj-card-bg": { fill: "rgba(15, 23, 42, 0.85)", stroke: "rgba(148, 163, 184, 0.25)" },
    "& .rj-card-text": { fill: "#f1f5f9" },
    "& .rj-card-muted": { fill: "#94a3b8" },
  }),
}));

const Eyebrow = styled("span")(({ theme }) => ({
  display: "inline-flex",
  flexWrap: "wrap",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(0.75),
  maxWidth: "100%",
  padding: theme.spacing(0.5, 1.25),
  borderRadius: 999,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.surface.emerald.accent,
  fontSize: "0.75rem",
  fontWeight: 700,
  textAlign: "center",
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(0.5, 1.5),
    fontSize: "0.8125rem",
  },
}));

const LiveDot = styled("span")(({ theme }) => ({
  width: 8,
  height: 8,
  flexShrink: 0,
  borderRadius: "50%",
  backgroundColor: theme.vars.palette.success.main,
  animation: `${pulse} 2s ease-in-out infinite`,
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
}));

const HeroTitle = styled("h1")(({ theme }) => ({
  margin: theme.spacing(1.75, 0, 0),
  fontSize: "1.625rem",
  fontWeight: 800,
  letterSpacing: "-0.03em",
  lineHeight: 1.15,
  overflowWrap: "break-word",
  color: theme.vars.palette.text.primary,
  [theme.breakpoints.up("sm")]: {
    marginTop: theme.spacing(2),
    fontSize: "2.375rem",
    lineHeight: 1.12,
  },
  [theme.breakpoints.up("lg")]: { fontSize: "2.875rem" },
}));

const HeroAccent = styled("span")(({ theme }) => ({
  color: theme.vars.palette.primary.main,
}));

const HeroSubtitle = styled("p")(({ theme }) => ({
  margin: theme.spacing(1.5, "auto", 0),
  maxWidth: 560,
  fontSize: "0.9375rem",
  lineHeight: 1.6,
  color: theme.vars.palette.text.secondary,
  [theme.breakpoints.up("sm")]: {
    fontSize: "1rem",
  },
  [theme.breakpoints.up("lg")]: {
    margin: theme.spacing(1.75, 0, 0),
    fontSize: "1.0625rem",
  },
}));

const QuickNav = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: theme.spacing(0.75),
  marginTop: theme.spacing(2),
  [theme.breakpoints.up("sm")]: {
    gap: theme.spacing(1),
    marginTop: theme.spacing(2.5),
  },
  [theme.breakpoints.up("lg")]: {
    justifyContent: "flex-start",
  },
}));

const QuickPill = styled(Link, forwardAllBut("iconColor"))(({ theme, iconColor }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.625),
  minHeight: 38,
  padding: theme.spacing(0.5, 1.25),
  borderRadius: 999,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
  fontSize: "0.8125rem",
  fontWeight: 600,
  textDecoration: "none",
  transition: "border-color 150ms ease, transform 150ms ease, color 150ms ease",
  "& svg": { fontSize: 16, color: iconColor ?? theme.vars.palette.primary.main },
  [theme.breakpoints.up("sm")]: {
    minHeight: 40,
    padding: theme.spacing(0.75, 1.5),
    fontSize: "0.875rem",
    "& svg": { fontSize: 18 },
  },
  "&:hover": {
    borderColor: iconColor ?? theme.vars.palette.primary.main,
    color: iconColor ?? theme.vars.palette.primary.main,
    transform: "translateY(-1px)",
  },
  "&:focus-visible": {
    outline: `2px solid ${iconColor ?? theme.vars.palette.primary.main}`,
    outlineOffset: 2,
  },
}));

const TrustRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(1, 2),
  marginTop: theme.spacing(2),
  fontSize: "0.8125rem",
  fontWeight: 600,
  color: theme.vars.palette.text.secondary,
  [theme.breakpoints.up("lg")]: {
    justifyContent: "flex-start",
  },
}));

const TickerWrap = styled("div")(({ theme }) => ({
  maxWidth: "100%",
  minWidth: 0,
  overflow: "hidden",
  marginTop: theme.spacing(2.5),
  paddingTop: theme.spacing(2),
  borderTop: `1px solid ${theme.vars.palette.divider}`,
  maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
  WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
}));

const TickerTrack = styled("div")(({ theme }) => ({
  display: "flex",
  width: "max-content",
  gap: theme.spacing(1.5),
  animation: `${marquee} 36s linear infinite`,
  "&:hover": { animationPlayState: "paused" },
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
    flexWrap: "wrap",
    justifyContent: "center",
    width: "auto",
  },
}));

const TickerChip = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.75),
  padding: theme.spacing(0.5, 1.25),
  borderRadius: 999,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.secondary,
  fontSize: "0.8125rem",
  fontWeight: 600,
  whiteSpace: "nowrap",
  "& svg": { fontSize: 15, color: theme.vars.palette.primary.main },
}));

// --- Product pillars ---

const SectionBlock = styled("section")(({ theme }) => ({
  marginTop: theme.spacing(5),
}));

const SectionHead = styled("div")(({ theme }) => ({
  textAlign: "center",
  maxWidth: 700,
  margin: theme.spacing(0, "auto", 3),
}));

const SectionEyebrow = styled("span")(({ theme }) => ({
  display: "inline-block",
  fontSize: "0.75rem",
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: theme.vars.palette.primary.main,
}));

const SectionTitle = styled("h2")(({ theme }) => ({
  margin: theme.spacing(0.75, 0, 0),
  fontSize: "1.5rem",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  lineHeight: 1.25,
  color: theme.vars.palette.text.primary,
  [theme.breakpoints.up("sm")]: { fontSize: "1.875rem" },
}));

const SectionLead = styled("p")(({ theme }) => ({
  margin: theme.spacing(1, 0, 0),
  fontSize: "0.9375rem",
  lineHeight: 1.6,
  color: theme.vars.palette.text.secondary,
}));

const PillarGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(2.5),
  marginBottom: theme.spacing(4),
  [theme.breakpoints.up("md")]: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" },
}));

const PillarCard = styled("article", forwardAllBut("tone"))(({ theme, tone }) => {
  const surface = theme.vars.palette.surface?.[tone] ?? theme.vars.palette.surface.indigo;
  return {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    padding: theme.spacing(2),
    borderRadius: 16,
    border: `1px solid ${surface?.border}`,
    backgroundColor: surface?.bg,
    transition: "transform 200ms ease, box-shadow 200ms ease",
    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: `0 12px 24px ${COLORS.shadows.subtle}`,
    },
    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",
      "&:hover": { transform: "none" },
    },
    [theme.breakpoints.up("sm")]: {
      padding: theme.spacing(2.5),
    },
  };
});

const PillarTag = styled("span", forwardAllBut("tone"))(({ theme, tone }) => {
  const surface = theme.vars.palette.surface?.[tone] ?? theme.vars.palette.surface.indigo;
  return {
    alignSelf: "flex-start",
    padding: "3px 10px",
    borderRadius: 999,
    backgroundColor: theme.vars.palette.background.paper,
    border: `1px solid ${surface?.border}`,
    color: surface?.accent,
    fontSize: "0.75rem",
    fontWeight: 700,
  };
});

const PillarTitle = styled("h3")(({ theme }) => ({
  margin: theme.spacing(1.5, 0, 0),
  fontSize: "1.125rem",
  fontWeight: 700,
  color: theme.vars.palette.text.primary,
}));

const PillarSummary = styled("p")(({ theme }) => ({
  margin: theme.spacing(0.75, 0, 0),
  fontSize: "0.9375rem",
  lineHeight: 1.55,
  color: theme.vars.palette.text.secondary,
}));

const BulletList = styled("ul")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(0.75, 1.5),
  margin: theme.spacing(2, 0, 0),
  padding: 0,
  listStyle: "none",
  fontSize: "0.8125rem",
  fontWeight: 600,
  color: theme.vars.palette.text.primary,
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
  [theme.breakpoints.only("md")]: {
    gridTemplateColumns: "minmax(0, 1fr)",
  },
}));

const BulletItem = styled("li")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  "& svg": { fontSize: 15, color: theme.vars.palette.success.main, flexShrink: 0 },
}));

const PillarLink = styled("a")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  marginTop: "auto",
  paddingTop: theme.spacing(2),
  fontSize: "0.875rem",
  fontWeight: 700,
  color: theme.vars.palette.primary.main,
  textDecoration: "none",
  "& svg": { fontSize: 16 },
  "&:hover": { textDecoration: "underline" },
}));

// --- Problem vs Answers ---

const CompareGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(2.5),
  [theme.breakpoints.up("md")]: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
}));

const CompareCard = styled("div", forwardAllBut("tone"))(({ theme, tone }) => {
  const surface = theme.vars.palette.surface?.[tone] ?? theme.vars.palette.surface.indigo;
  return {
    minWidth: 0,
    padding: theme.spacing(2.25),
    borderRadius: 16,
    border: `1px solid ${surface?.border}`,
    backgroundColor: surface?.bg,
    [theme.breakpoints.up("sm")]: {
      padding: theme.spacing(3),
    },
  };
});

const CompareHeading = styled("h3", forwardAllBut("tone"))(({ theme, tone }) => {
  const surface = theme.vars.palette.surface?.[tone] ?? theme.vars.palette.surface.indigo;
  return {
    margin: 0,
    fontSize: "1.0625rem",
    fontWeight: 700,
    color: surface?.accent,
  };
});

const CompareList = styled("ul")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1.25),
  margin: theme.spacing(2, 0, 0),
  padding: 0,
  listStyle: "none",
}));

const CompareItem = styled("li")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1),
  fontSize: "0.9375rem",
  lineHeight: 1.5,
  color: theme.vars.palette.text.primary,
  "& svg": { fontSize: 19, flexShrink: 0, marginTop: 2 },
}));

// --- Feature Bento Grid ---

const BentoGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(2.5),
  [theme.breakpoints.up("md")]: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
  [theme.breakpoints.up("lg")]: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" },
}));

const BentoCard = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  minWidth: 0,
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  borderRadius: 16,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  transition: "transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease",
  "&:hover": {
    transform: "translateY(-3px)",
    borderColor: theme.vars.palette.surface.indigo.border,
    boxShadow: `0 12px 24px ${COLORS.shadows.subtle}`,
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover": { transform: "none" },
  },
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(2.5),
  },
}));

const CityGalleryGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: theme.spacing(1.5),
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
  },
}));

const CityTeaserCard = styled(Link)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  borderRadius: 16,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  textDecoration: "none",
  transition: "transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease",
  "&:hover": {
    transform: "translateY(-4px)",
    borderColor: theme.vars.palette.surface.teal.accent,
    boxShadow: `0 12px 26px ${COLORS.shadows.subtle}`,
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover": { transform: "none" },
  },
}));

const CityTeaserArt = styled("div")({
  width: "100%",
  height: 92,
});

const CityTeaserBody = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(0.75),
  padding: theme.spacing(1.25, 1.4),
}));

const CityTeaserName = styled("span")(({ theme }) => ({
  display: "block",
  fontSize: "0.9375rem",
  fontWeight: 800,
  color: theme.vars.palette.text.primary,
  lineHeight: 1.2,
}));

const CityTeaserSub = styled("span")(({ theme }) => ({
  display: "block",
  marginTop: 2,
  fontSize: "0.75rem",
  fontWeight: 600,
  color: theme.vars.palette.text.secondary,
}));

const CityTeaserBadge = styled("span")(({ theme }) => ({
  padding: "2px 8px",
  borderRadius: 999,
  backgroundColor: theme.vars.palette.surface.teal.bg,
  color: theme.vars.palette.surface.teal.accent,
  fontSize: "0.72rem",
  fontWeight: 800,
  flexShrink: 0,
}));

const CityCtaRow = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  marginTop: theme.spacing(2.5),
}));

const CityCtaBtn = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.75),
  padding: theme.spacing(1, 2.25),
  borderRadius: 999,
  backgroundColor: theme.vars.palette.surface.teal.accent,
  color: COLORS.common.white,
  fontSize: "0.9rem",
  fontWeight: 700,
  textDecoration: "none",
  transition: "transform 160ms ease, opacity 160ms ease",
  "& svg": { fontSize: 18 },
  "&:hover": { transform: "translateY(-1px)", opacity: 0.92 },
}));

const BentoTitle = styled("h3")(({ theme }) => ({
  margin: 0,
  fontSize: "1.0625rem",
  fontWeight: 700,
  color: theme.vars.palette.text.primary,
}));

const BentoCopy = styled("p")(({ theme }) => ({
  margin: theme.spacing(0.5, 0, 0),
  fontSize: "0.875rem",
  lineHeight: 1.5,
  color: theme.vars.palette.text.secondary,
}));

const PreviewBox = styled("div")(({ theme }) => ({
  padding: theme.spacing(1.5),
  borderRadius: 12,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.default,
  fontSize: "0.8125rem",
}));

const PreviewRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(0.75, 1),
}));

const ProgressTrack = styled("div")(({ theme }) => ({
  height: 8,
  marginTop: theme.spacing(1),
  borderRadius: 999,
  overflow: "hidden",
  backgroundColor: theme.vars.palette.divider,
}));

const ProgressFill = styled("div")(({ theme }) => ({
  height: "100%",
  width: "92%",
  borderRadius: 999,
  backgroundColor: theme.vars.palette.success.main,
}));

const Pill = styled("span", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.tone?.[tone] ?? theme.vars.palette.tone.slate;
  return {
    display: "inline-flex",
    alignItems: "center",
    padding: "2px 8px",
    borderRadius: 6,
    backgroundColor: palette?.bg,
    color: palette?.fg,
    fontSize: "0.75rem",
    fontWeight: 700,
  };
});

const CoachRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(0.75),
}));

const CoachChip = styled("span", forwardAllBut("kind"))(({ theme, kind }) => {
  const palette = theme.vars.palette.coach?.[kind] ?? theme.vars.palette.coach.other;
  return {
    padding: "4px 9px",
    borderRadius: 6,
    backgroundColor: palette?.bg,
    color: palette?.fg,
    fontSize: "0.75rem",
    fontWeight: 700,
  };
});

const MutedNote = styled("p")(({ theme }) => ({
  margin: theme.spacing(2, 0, 0),
  textAlign: "center",
  fontSize: "0.8125rem",
  color: theme.vars.palette.text.secondary,
}));

const BentoLink = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  marginTop: theme.spacing(1.25),
  fontSize: "0.8125rem",
  fontWeight: 600,
  color: theme.vars.palette.primary.main,
  textDecoration: "none",
  "& svg": { fontSize: 15 },
  "&:hover": { textDecoration: "underline" },
}));

export function HomeHero() {
  const { hero, pillars } = TEXT.home;
  const popularTrains = hero?.popularTrains ?? [];
  const tickerItems = [...popularTrains, ...popularTrains];

  return (
    <>
      <HeroWrap aria-label="Rail Junction overview">
        <HeroGrid>
          <HeroCopy>
            <Eyebrow>
              <LiveDot aria-hidden="true" />
              <IndiaFlag />
              {hero?.eyebrow}
            </Eyebrow>

            <HeroTitle>
              {hero?.titleLead} <HeroAccent>{hero?.titleAccent}</HeroAccent>
            </HeroTitle>

            <HeroSubtitle>{hero?.subtitle}</HeroSubtitle>

            <QuickNav aria-label="Jump to tool">
              {QUICK_LINKS.map((item) => {
                const Icon = item?.icon;
                return (
                  <QuickPill key={item?.href} href={item?.href} iconColor={item?.color}>
                    {Icon ? <Icon aria-hidden="true" /> : null}
                    <span>{item?.label}</span>
                  </QuickPill>
                );
              })}
            </QuickNav>

            <TrustRow>
              {hero?.trustItems?.map((item, index) => (
                <span key={item} style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
                  {index > 0 ? <span aria-hidden="true">·</span> : null}
                  <span>{item}</span>
                </span>
              ))}
            </TrustRow>
          </HeroCopy>

          <HeroVisual aria-hidden="true">
            <svg viewBox="0 0 540 340" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="rj-glow-a" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="rj-glow-b" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0f766e" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#0f766e" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="rj-canopy" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.88" />
                </linearGradient>
                <linearGradient id="rj-express" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#eef2ff" stopOpacity="0.98" />
                </linearGradient>
                <linearGradient id="rj-stripe" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4f46e5" />
                  <stop offset="65%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#0f766e" />
                </linearGradient>
                <linearGradient id="rj-beam" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
                </linearGradient>
                <clipPath id="rj-track-clip">
                  <rect x="16" y="218" width="508" height="106" rx="14" />
                </clipPath>
              </defs>

              {/* Soft transparent ambient glows */}
              <circle cx="170" cy="145" r="140" fill="url(#rj-glow-a)" />
              <circle cx="385" cy="195" r="135" fill="url(#rj-glow-b)" />

              {/* Overhead catenary wire & poles */}
              <line x1="24" y1="88" x2="516" y2="88" stroke="#6366f1" strokeOpacity="0.22" strokeWidth="1.5" />
              <path d="M 24 88 Q 148 110 272 88 T 516 88" stroke="#6366f1" strokeOpacity="0.18" strokeWidth="1.2" />
              <line x1="468" y1="82" x2="468" y2="294" stroke="#64748b" strokeOpacity="0.35" strokeWidth="3.5" />
              <line x1="448" y1="90" x2="484" y2="90" stroke="#64748b" strokeOpacity="0.4" strokeWidth="2.5" />

              {/* Modern arched station canopy */}
              <path
                d="M 42 128 Q 190 96 346 128 L 346 138 L 42 138 Z"
                fill="url(#rj-canopy)"
              />
              <rect x="42" y="135" width="304" height="4" rx="2" fill="#c7d2fe" fillOpacity="0.8" />
              {/* Canopy pillars */}
              <rect x="68" y="138" width="6" height="122" fill="#6366f1" fillOpacity="0.32" />
              <rect x="314" y="138" width="6" height="122" fill="#6366f1" fillOpacity="0.32" />

              {/* Hanging Indian Railways yellow station name board */}
              <line x1="168" y1="138" x2="168" y2="148" stroke="#4338ca" strokeOpacity="0.5" strokeWidth="1.5" />
              <line x1="274" y1="138" x2="274" y2="148" stroke="#4338ca" strokeOpacity="0.5" strokeWidth="1.5" />
              <rect x="156" y="148" width="130" height="28" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
              <rect x="160" y="152" width="122" height="20" rx="3" fill="none" stroke="#92400e" strokeOpacity="0.35" strokeWidth="1" />
              <text
                x="221"
                y="165.5"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="800"
                fill="#1e293b"
                letterSpacing="1"
              >
                {hero?.boardTitle}
              </text>

              {/* Hanging analog station clock + digital departure timing */}
              <line x1="96" y1="138" x2="96" y2="143" stroke="#4338ca" strokeOpacity="0.6" strokeWidth="2" />
              <circle cx="96" cy="158" r="16" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.2" />
              <circle cx="96" cy="158" r="12.5" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="1.5 5" />
              <line x1="96" y1="158" x2="96" y2="149" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
              <line x1="96" y1="158" x2="104" y2="158" stroke="#0f766e" strokeWidth="1.8" strokeLinecap="round" />
              <line className="rj-clock-sec" x1="96" y1="158" x2="96" y2="146" stroke="#e11d48" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="96" cy="158" r="2" fill="#4f46e5" />

              {/* Digital timing display under clock */}
              <rect x="64" y="178" width="64" height="20" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="1" />
              <text x="96" y="191.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6ee7b7" fontFamily="monospace">
                {hero?.clockTime}
              </text>

              {/* Platform deck & tactile yellow edge */}
              <rect x="34" y="256" width="326" height="16" rx="4" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
              <rect x="36" y="257" width="322" height="3.5" rx="1.5" fill="#f59e0b" fillOpacity="0.85" />

              {/* Platform bench & trolley luggage */}
              <rect x="82" y="241" width="46" height="5" rx="2" fill="#6366f1" fillOpacity="0.45" />
              <rect x="82" y="233" width="46" height="5" rx="2" fill="#6366f1" fillOpacity="0.32" />
              <line x1="88" y1="246" x2="88" y2="256" stroke="#4338ca" strokeOpacity="0.5" strokeWidth="2.5" />
              <line x1="122" y1="246" x2="122" y2="256" stroke="#4338ca" strokeOpacity="0.5" strokeWidth="2.5" />
              {/* Suitcase */}
              <rect x="136" y="238" width="14" height="18" rx="3" fill="#0f766e" fillOpacity="0.75" />
              <line x1="143" y1="238" x2="143" y2="231" stroke="#0f766e" strokeWidth="2" />
              <line x1="139" y1="231" x2="147" y2="231" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" />

              {/* Station Master in crisp white uniform & cap waving green departure flag */}
              <g>
                {/* Cap */}
                <path d="M 157 216 H 173 L 171 211 H 159 Z" fill="#1e293b" />
                <rect x="159" y="213" width="12" height="2" fill="#f59e0b" />
                {/* Head */}
                <circle cx="165" cy="221" r="5" fill="#fed7aa" stroke="#c2410c" strokeOpacity="0.35" strokeWidth="0.8" />
                {/* White uniform coat & tie */}
                <rect x="159" y="227" width="12" height="16" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                <line x1="165" y1="227" x2="165" y2="238" stroke="#4f46e5" strokeWidth="1.6" />
                {/* Trousers */}
                <line x1="162.5" y1="243" x2="161.5" y2="256" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
                <line x1="167.5" y1="243" x2="168.5" y2="256" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
                {/* Raised arm holding green flag */}
                <line x1="170" y1="231" x2="178" y2="228" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <line x1="170" y1="231" x2="178" y2="228" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" />
                <g className="rj-flag">
                  <line x1="178" y1="228" x2="178" y2="202" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M 178 203 L 204 208 L 178 218 Z" fill="#059669" />
                  <path d="M 178 203 L 204 208 L 178 211 Z" fill="#34d399" fillOpacity="0.45" />
                </g>
              </g>

              {/* 3-aspect railway signal post on right */}
              <g>
                <line x1="436" y1="156" x2="436" y2="292" stroke="#475569" strokeWidth="4" />
                <rect x="424" y="160" width="24" height="54" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
                <circle cx="436" cy="173" r="4.5" fill="#e11d48" fillOpacity="0.25" />
                <circle cx="436" cy="187" r="4.5" fill="#f59e0b" fillOpacity="0.25" />
                <circle className="rj-signal-glow" cx="436" cy="201" r="8" fill="#10b981" fillOpacity="0.28" />
                <circle cx="436" cy="201" r="4.8" fill="#10b981" />
              </g>

              {/* Foreground track bed & animated sleepers */}
              <line x1="20" y1="296" x2="520" y2="296" stroke="#4f46e5" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
              <line
                className="rj-sleepers"
                x1="20"
                y1="301"
                x2="520"
                y2="301"
                stroke="#64748b"
                strokeOpacity="0.35"
                strokeWidth="4"
                strokeDasharray="6 8"
              />

              {/* Gliding modern aerodynamic express train (clipped cleanly to hero scene) */}
              <g clipPath="url(#rj-track-clip)">
                <g className="rj-train">
                  {/* Headlamp light cone */}
                  <polygon points="316,282 372,272 372,294" fill="url(#rj-beam)" />

                  {COACH_OFFSETS.map((offset) => (
                    <ExpressCoach key={offset} x={offset} />
                  ))}

                  {/* Aerodynamic Vande Bharat-inspired nose */}
                  <path
                    d="M 208 256 H 276 C 296 256, 314 268, 322 284 C 323 287, 321 290, 316 290 H 208 Z"
                    fill="url(#rj-express)"
                    stroke="#4f46e5"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                  />
                  <path d="M 209 274 H 314 L 317 279 H 209 Z" fill="url(#rj-stripe)" />
                  {/* Cab windshield */}
                  <path d="M 268 261 H 289 C 297 261, 304 266, 308 272 H 268 Z" fill="#1e293b" fillOpacity="0.88" />
                  <rect x="218" y="263" width="20" height="9" rx="2.5" fill="#1e293b" fillOpacity="0.82" />
                  <rect x="244" y="263" width="18" height="9" rx="2.5" fill="#1e293b" fillOpacity="0.82" />
                  {/* Headlamp */}
                  <circle cx="315" cy="283" r="3.2" fill="#f59e0b" />
                  <circle cx="228" cy="292" r="4" fill="#334155" />
                  <circle cx="290" cy="292" r="4" fill="#334155" />
                </g>
              </g>

              {/* Floating translucent UI status cards for modern SaaS polish */}
              <g className="rj-float">
                <rect
                  className="rj-card-bg"
                  x="332"
                  y="32"
                  width="184"
                  height="52"
                  rx="12"
                  fill="rgba(255,255,255,0.9)"
                  stroke="#c7d2fe"
                  strokeWidth="1.2"
                />
                <circle cx="350" cy="50" r="5" fill="#059669" />
                <text className="rj-card-text" x="362" y="53" fontSize="11" fontWeight="700" fill="#0f172a">
                  {hero?.floatTrain}
                </text>
                <text className="rj-card-muted" x="345" y="71" fontSize="9.5" fontWeight="600" fill="#475569">
                  {hero?.floatStatus}
                </text>
              </g>

              <g className="rj-float-delay">
                <rect
                  className="rj-card-bg"
                  x="18"
                  y="38"
                  width="154"
                  height="48"
                  rx="12"
                  fill="rgba(255,255,255,0.9)"
                  stroke="#99f6e4"
                  strokeWidth="1.2"
                />
                <rect x="30" y="50" width="44" height="18" rx="6" fill="#d1fae5" />
                <text x="52" y="62.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065f46">
                  {hero?.floatSeats}
                </text>
                <text className="rj-card-text" x="82" y="58" fontSize="10.5" fontWeight="700" fill="#0f172a">
                  {hero?.floatFare}
                </text>
                <text className="rj-card-muted" x="82" y="72" fontSize="9" fontWeight="600" fill="#475569">
                  {hero?.floatRoute}
                </text>
              </g>
            </svg>
          </HeroVisual>
        </HeroGrid>

        <TickerWrap aria-label="Popular Indian Railways trains">
          <TickerTrack>
            {tickerItems.map((label, index) => (
              <TickerChip key={`${label}-${index}`} aria-hidden={index >= popularTrains.length}>
                <TrainOutlinedIcon aria-hidden="true" />
                <span>{label}</span>
              </TickerChip>
            ))}
          </TickerTrack>
        </TickerWrap>
      </HeroWrap>

      <PillarGrid aria-label="Core railway tools">
        {pillars?.map((pillar) => (
          <PillarCard key={pillar?.title} tone={pillar?.tone}>
            <PillarTag tone={pillar?.tone}>{pillar?.tag}</PillarTag>
            <PillarTitle>{pillar?.title}</PillarTitle>
            <PillarSummary>{pillar?.summary}</PillarSummary>
            <BulletList>
              {pillar?.bullets?.map((bullet) => (
                <BulletItem key={bullet}>
                  <CheckCircleOutlinedIcon aria-hidden="true" />
                  <span>{bullet}</span>
                </BulletItem>
              ))}
            </BulletList>
            <PillarLink href={`#${SECTION?.[pillar?.sectionKey] ?? ""}`}>
              {pillar?.cta} <ArrowForwardIcon aria-hidden="true" />
            </PillarLink>
          </PillarCard>
        ))}
      </PillarGrid>
    </>
  );
}

export function HomeShowcase() {
  const { compare, bento } = TEXT.home;

  return (
    <>
      <SectionBlock aria-labelledby="city-guides-showcase">
        <SectionHead>
          <SectionEyebrow>Multi-Station City Guides</SectionEyebrow>
          <SectionTitle id="city-guides-showcase">
            Explore India&apos;s 10 biggest railway hubs before you travel
          </SectionTitle>
          <SectionLead>
            Compare terminals, metro &amp; airport transfers, bus stands, temples, malls, and best
            neighbourhoods — or rank stations by live direct trains.
          </SectionLead>
        </SectionHead>

        <CityGalleryGrid>
          {CITY_GUIDES.map((hub) => (
            <CityTeaserCard
              key={hub?.id}
              href={`${CITY_GUIDE_PATH}?city=${encodeURIComponent(hub?.id ?? "")}`}
            >
              <CityTeaserArt>
                <CityLandmarkArt cityId={hub?.id} animateTrain={false} />
              </CityTeaserArt>
              <CityTeaserBody>
                <div>
                  <CityTeaserName>{hub?.name}</CityTeaserName>
                  <CityTeaserSub>{hub?.stations?.length ?? 0} terminals</CityTeaserSub>
                </div>
                <CityTeaserBadge>{hub?.hubCode}</CityTeaserBadge>
              </CityTeaserBody>
            </CityTeaserCard>
          ))}
        </CityGalleryGrid>

        <CityCtaRow>
          <CityCtaBtn href={CITY_GUIDE_PATH}>
            <span>Open Full City Guide</span>
            <ArrowForwardIcon aria-hidden="true" />
          </CityCtaBtn>
        </CityCtaRow>
      </SectionBlock>

      <SectionBlock aria-labelledby="why-rail-junction">
        <SectionHead>
          <SectionEyebrow>{compare?.eyebrow}</SectionEyebrow>
          <SectionTitle id="why-rail-junction">{compare?.title}</SectionTitle>
          <SectionLead>{compare?.lead}</SectionLead>
        </SectionHead>

        <CompareGrid>
          <CompareCard tone="rose">
            <CompareHeading tone="rose">{compare?.painHeading}</CompareHeading>
            <CompareList>
              {compare?.painPoints?.map((point) => (
                <CompareItem key={point}>
                  <ErrorOutlineOutlinedIcon sx={{ color: "error.main" }} aria-hidden="true" />
                  <span>{point}</span>
                </CompareItem>
              ))}
            </CompareList>
          </CompareCard>

          <CompareCard tone="indigo">
            <CompareHeading tone="indigo">{compare?.answerHeading}</CompareHeading>
            <CompareList>
              {compare?.answers?.map((answer) => (
                <CompareItem key={answer}>
                  <CheckCircleOutlinedIcon sx={{ color: "success.main" }} aria-hidden="true" />
                  <span>{answer}</span>
                </CompareItem>
              ))}
            </CompareList>
          </CompareCard>
        </CompareGrid>
      </SectionBlock>

      <SectionBlock aria-labelledby="feature-previews">
        <SectionHead>
          <SectionEyebrow>{bento?.eyebrow}</SectionEyebrow>
          <SectionTitle id="feature-previews">{bento?.title}</SectionTitle>
          <SectionLead>{bento?.lead}</SectionLead>
        </SectionHead>

        <BentoGrid>
          <BentoCard>
            <div>
              <BentoTitle>Confirmation probability</BentoTitle>
              <BentoCopy>
                Hover any class cell in seat availability to see confirmation odds and waitlist
                context.
              </BentoCopy>
            </div>
            <div>
              <PreviewBox>
                <PreviewRow>
                  <strong>3A · RAC 4</strong>
                  <Pill tone="green">92% High chance</Pill>
                </PreviewRow>
                <ProgressTrack>
                  <ProgressFill />
                </ProgressTrack>
              </PreviewBox>
              <BentoLink href={PAGES.availability.path}>
                Check seat availability <ArrowForwardIcon aria-hidden="true" />
              </BentoLink>
            </div>
          </BentoCard>

          <BentoCard>
            <div>
              <BentoTitle>Live train running status</BentoTitle>
              <BentoCopy>
                Follow current location, delay minutes, and platform numbers across every stop.
              </BentoCopy>
            </div>
            <div>
              <PreviewBox>
                <PreviewRow>
                  <strong>12951 · Rajdhani</strong>
                  <Pill tone="green">On time</Pill>
                </PreviewRow>
                <PreviewRow style={{ marginTop: 8 }}>
                  <span>RTM → KOTA</span>
                  <Pill tone="running">PF 2</Pill>
                </PreviewRow>
              </PreviewBox>
              <BentoLink href={PAGES.liveStatus.path}>
                Track live status <ArrowForwardIcon aria-hidden="true" />
              </BentoLink>
            </div>
          </BentoCard>

          <BentoCard>
            <div>
              <BentoTitle>Multi-station city guide</BentoTitle>
              <BentoCopy>
                Pick any city station to rank all terminals in that city by direct trains to your
                destination.
              </BentoCopy>
            </div>
            <div>
              <PreviewBox>
                <PreviewRow>
                  <strong>NDLS · New Delhi</strong>
                  <Pill tone="green">29 today</Pill>
                </PreviewRow>
                <PreviewRow style={{ marginTop: 6 }}>
                  <span>GZB · Ghaziabad</span>
                  <Pill tone="superfast">21 today</Pill>
                </PreviewRow>
              </PreviewBox>
              <BentoLink href={CITY_GUIDE_PATH}>
                Open city guide <ArrowForwardIcon aria-hidden="true" />
              </BentoLink>
            </div>
          </BentoCard>

          <BentoCard>
            <div>
              <BentoTitle>Coach position layout</BentoTitle>
              <BentoCopy>
                See every coach in order from the engine, adjusted for direction reversals at your
                station.
              </BentoCopy>
            </div>
            <div>
              <PreviewBox>
                <CoachRow>
                  <CoachChip kind="loco">ENG</CoachChip>
                  <CoachChip kind="ac">A1</CoachChip>
                  <CoachChip kind="ac">B1</CoachChip>
                  <CoachChip kind="ac">B2</CoachChip>
                  <CoachChip kind="pantry">PC</CoachChip>
                  <CoachChip kind="sleeper">S1</CoachChip>
                  <CoachChip kind="general">GEN</CoachChip>
                </CoachRow>
              </PreviewBox>
              <BentoLink href={PAGES.coach.path}>
                Check coach position <ArrowForwardIcon aria-hidden="true" />
              </BentoLink>
            </div>
          </BentoCard>

          <BentoCard>
            <div>
              <BentoTitle>Live station board</BentoTitle>
              <BentoCopy>
                See departures and arrivals due in the last 2 hours and next 8 hours with platform
                hints.
              </BentoCopy>
            </div>
            <div>
              <PreviewBox>
                <PreviewRow>
                  <strong>12009 · Shatabdi</strong>
                  <Pill tone="amber">+12 min</Pill>
                </PreviewRow>
                <PreviewRow style={{ marginTop: 6 }}>
                  <span>Dep 06:20 · PF 1</span>
                  <Pill tone="premium">Superfast</Pill>
                </PreviewRow>
              </PreviewBox>
              <BentoLink href={PAGES.stationExplorer.path}>
                Open station explorer <ArrowForwardIcon aria-hidden="true" />
              </BentoLink>
            </div>
          </BentoCard>

          <BentoCard>
            <div>
              <BentoTitle>All classes &amp; fares at a glance</BentoTitle>
              <BentoCopy>
                Compare 1A, 2A, 3A, SL and Chair Car fares side by side without switching tabs.
              </BentoCopy>
            </div>
            <div>
              <PreviewBox>
                <PreviewRow>
                  <Pill tone="green">3A · AVL 24</Pill>
                  <Pill tone="amber">SL · RAC 6</Pill>
                  <Pill tone="orange">2A · WL 8</Pill>
                </PreviewRow>
              </PreviewBox>
              <BentoLink href={PAGES.availability.path}>
                Compare fares <ArrowForwardIcon aria-hidden="true" />
              </BentoLink>
            </div>
          </BentoCard>
        </BentoGrid>

        <MutedNote>{bento?.disclaimer}</MutedNote>
      </SectionBlock>
    </>
  );
}
