"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import DirectionsBusFilledOutlinedIcon from "@mui/icons-material/DirectionsBusFilledOutlined";
import FlightOutlinedIcon from "@mui/icons-material/FlightOutlined";
import HistoryIcon from "@mui/icons-material/History";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import SearchIcon from "@mui/icons-material/Search";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import WbTwilightOutlinedIcon from "@mui/icons-material/WbTwilightOutlined";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { keyframes, styled } from "@mui/material/styles";
import { getAlternativeTravelAffiliates } from "@/lib/affiliates";
import { COLORS } from "@/lib/colors";
import { FEATURES } from "@/lib/features";
import { apiFetch } from "@/lib/human-client";
import { RUNNING_DAYS } from "@/lib/constants";
import { formatDuration, formatRupees } from "@/lib/format";
import { SECTION } from "@/lib/sections";
import { TRAIN_TYPES, getTrainType } from "@/lib/trains";
import { isValidStationCode, normalizeStationCode } from "@/lib/validators";
import { useAppContext } from "./app-context";
import AffiliateLink from "./affiliate-link";
import AlternateSeatDialog from "./alternate-seat-dialog";
import Card from "./card";
import DateField from "./date-field";
import DateStrip from "./date-strip";
import StationInput from "./station-input";
import { PrimaryButton, forwardAllBut } from "./ui";

const RECENT_STORAGE_KEY = "rj_recent_find_routes";
const MAX_RECENT_ROUTES = 5;
const EMPTY_RECENT = [];
let recentListeners = [];
let cachedRecentRaw = null;
let cachedRecentList = EMPTY_RECENT;

const subscribeRecent = (listener) => {
  recentListeners.push(listener);
  return () => {
    recentListeners = recentListeners.filter((l) => l !== listener);
  };
};

const getRecentSnapshot = () => {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY) ?? "[]";
    if (raw === cachedRecentRaw) return cachedRecentList;
    const parsed = JSON.parse(raw);
    cachedRecentRaw = raw;
    cachedRecentList = Array.isArray(parsed) ? parsed.slice(0, MAX_RECENT_ROUTES) : EMPTY_RECENT;
    return cachedRecentList;
  } catch {
    return EMPTY_RECENT;
  }
};

const getServerRecentSnapshot = () => EMPTY_RECENT;

const writeRecentRoute = (fromCode, toCode) => {
  const prev = getRecentSnapshot();
  const next = [
    { from: fromCode, to: toCode },
    ...prev.filter((r) => !(r?.from === fromCode && r?.to === toCode)),
  ].slice(0, MAX_RECENT_ROUTES);
  try {
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
    cachedRecentRaw = null;
    recentListeners.forEach((l) => l());
  } catch {
    // Ignore storage errors.
  }
};

const formatAmPm = (time) => {
  const [h, m] = String(time ?? "").split(":").map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return time ?? "";
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 || 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
};

const TIME_BANDS = [
  { id: "early", label: "Early", range: "12am – 6am", min: 0, max: 360, icon: WbTwilightOutlinedIcon, color: COLORS.timeBands.early, anim: "float" },
  { id: "morning", label: "Morning", range: "6am – 12pm", min: 360, max: 720, icon: WbTwilightOutlinedIcon, color: COLORS.timeBands.morning, anim: "shine" },
  { id: "afternoon", label: "Afternoon", range: "12pm – 4pm", min: 720, max: 960, icon: WbSunnyOutlinedIcon, color: COLORS.timeBands.afternoon, anim: "spin" },
  { id: "evening", label: "Evening", range: "4pm – 8pm", min: 960, max: 1200, icon: WbTwilightOutlinedIcon, color: COLORS.timeBands.evening, anim: "float" },
  { id: "night", label: "Night", range: "8pm – 12am", min: 1200, max: 1440, icon: DarkModeOutlinedIcon, color: COLORS.timeBands.night, anim: "sway" },
];

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const weekdayOf = (iso) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? "" : WEEKDAYS[d.getUTCDay()];
};

const addDays = (iso, days) => {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

const toMinutes = (time) => {
  const [h, m] = String(time ?? "").split(":").map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return -1;
  return h * 60 + m;
};

const formatDateShort = (iso) => {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(d);
};

const FormGrid = styled("form")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(2),
}));

const StationRow = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(1.5),
  alignItems: "end",
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)",
  },
}));

const SwapBtn = styled(IconButton)(({ theme }) => ({
  justifySelf: "center",
  width: 40,
  height: 40,
  borderRadius: 10,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  "&:hover": { backgroundColor: theme.vars.palette.action.hover },
}));

const DateActionRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-end",
  gap: theme.spacing(1.5),
}));

const DateBox = styled("div")({
  flex: "1 1 220px",
  minWidth: 0,
});

const PopularRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const StripWrap = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(2),
  minWidth: 0,
}));

const BandSection = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(2.5),
  padding: theme.spacing(2.5),
  borderRadius: 16,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  boxShadow: "0 2px 10px -4px rgba(15, 23, 42, 0.06)",
}));

const BandHeader = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(2),
}));

const TimelineWrap = styled("div")(({ theme }) => ({
  position: "relative",
  height: 48,
  marginBottom: theme.spacing(0.75),
  borderRadius: 10,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.subtle,
  overflow: "hidden",
}));

const TimelineShade = styled("div")(({ theme }) => ({
  position: "absolute",
  top: 0,
  bottom: 0,
  backgroundColor: theme.vars.palette.surface.indigo.bg,
  opacity: 0.45,
}));

const TimelineTick = styled("span")(({ theme }) => ({
  position: "absolute",
  bottom: 8,
  width: 4,
  height: 20,
  borderRadius: 99,
  backgroundColor: theme.vars.palette.primary.main,
  boxShadow: "0 0 6px rgba(79, 70, 229, 0.35)",
  transform: "translateX(-50%)",
}));

const TimelineAxis = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  marginBottom: theme.spacing(2),
  paddingInline: theme.spacing(0.5),
  fontSize: "0.75rem",
  fontWeight: 600,
  color: theme.vars.palette.text.secondary,
  fontVariantNumeric: "tabular-nums",
}));

const BandGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: theme.spacing(1),
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
    gap: theme.spacing(1.25),
  },
}));

const sunSpin = keyframes({
  from: { transform: "rotate(0deg)" },
  to: { transform: "rotate(360deg)" },
});

const sunShine = keyframes({
  "0%, 100%": { transform: "scale(1)", filter: `drop-shadow(0 0 2px ${COLORS.timeBands.morningGlowSoft})` },
  "50%": { transform: "scale(1.12)", filter: `drop-shadow(0 0 7px ${COLORS.timeBands.morningGlowBright})` },
});

const iconFloat = keyframes({
  "0%, 100%": { transform: "translateY(0)" },
  "50%": { transform: "translateY(-3px)" },
});

const moonSway = keyframes({
  "0%, 100%": { transform: "rotate(-8deg)" },
  "50%": { transform: "rotate(10deg)" },
});

const BandIconWrap = styled("span", forwardAllBut("anim"))(({ anim }) => ({
  display: "inline-grid",
  placeItems: "center",
  width: 28,
  height: 28,
  borderRadius: "50%",
  "& svg": { fontSize: 21 },
  animation:
    anim === "spin"
      ? `${sunSpin} 14s linear infinite`
      : anim === "shine"
        ? `${sunShine} 2.4s ease-in-out infinite`
        : anim === "sway"
          ? `${moonSway} 3.6s ease-in-out infinite`
          : `${iconFloat} 2.8s ease-in-out infinite`,
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
}));

const BandCard = styled("button", forwardAllBut("active", "empty"))(({ theme, active, empty }) => ({
  display: "grid",
  justifyItems: "center",
  gap: 4,
  padding: theme.spacing(1.5, 1.25),
  borderRadius: 12,
  border: `1px solid ${active ? theme.vars.palette.primary.main : theme.vars.palette.divider}`,
  backgroundColor: active
    ? theme.vars.palette.surface.indigo.bg
    : theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
  opacity: empty && !active ? 0.5 : 1,
  textAlign: "center",
  cursor: "pointer",
  font: "inherit",
  boxShadow: active ? "0 4px 12px -4px rgba(79, 70, 229, 0.28)" : "none",
  transition: "border-color 150ms ease, background-color 150ms ease, transform 150ms ease",
  "&:hover": {
    borderColor: theme.vars.palette.primary.main,
    transform: "translateY(-1px)",
  },
}));

const BandCountPill = styled("span", forwardAllBut("active", "empty"))(({ theme, active, empty }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 28,
  height: 22,
  paddingInline: 8,
  borderRadius: 999,
  fontSize: "0.75rem",
  fontWeight: 700,
  backgroundColor: active
    ? theme.vars.palette.primary.main
    : empty
      ? theme.vars.palette.background.subtle
      : theme.vars.palette.surface.indigo.bg,
  color: active
    ? "#ffffff"
    : empty
      ? theme.vars.palette.text.disabled
      : theme.vars.palette.primary.main,
}));

const ResultsBar = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(2.5),
  marginBottom: theme.spacing(1.5),
}));

const ClassFilterRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(0.75),
  marginBottom: theme.spacing(2),
}));

const ClassFilterBtn = styled("button", forwardAllBut("active"))(({ theme, active }) => ({
  minWidth: 40,
  height: 32,
  padding: theme.spacing(0, 1.5),
  borderRadius: 999,
  border: `1px solid ${active ? theme.vars.palette.primary.main : theme.vars.palette.divider}`,
  backgroundColor: active
    ? theme.vars.palette.primary.main
    : theme.vars.palette.background.paper,
  color: active ? "#ffffff" : theme.vars.palette.text.primary,
  fontSize: "0.8125rem",
  fontWeight: 700,
  cursor: "pointer",
  font: "inherit",
  transition: "all 150ms ease",
}));

const cardEnter = keyframes({
  from: { opacity: 0, transform: "translateY(8px)" },
  to: { opacity: 1, transform: "translateY(0)" },
});

const trackGlide = keyframes({
  "0%": { left: "8%" },
  "100%": { left: "92%" },
});

const smokePuff = keyframes({
  "0%": { transform: "translate(0, 0) scale(0.7)", opacity: 0.75 },
  "100%": { transform: "translate(-9px, -7px) scale(1.45)", opacity: 0 },
});

const classToneOf = (cls) => {
  if (cls?.tone) return cls.tone;
  const text = `${cls?.status ?? ""} ${cls?.detail ?? ""}`.toUpperCase();
  if (text.includes("AVAILABLE") && !text.includes("NOT AVAILABLE")) return "green";
  if (text.includes("RAC")) return "amber";
  if (text.includes("WL") || text.includes("CANCEL") || text.includes("REGRET")) return "red";
  return "neutral";
};

const formatClassStatus = (cls) => {
  const raw = String(cls?.detail || cls?.status || "").trim();
  if (!raw) {
    return cls?.classCode === "GS" ? "General · Unreserved" : "Status unavailable";
  }
  const availMatch = raw.match(/AVAILABLE[-\s]*(\d+)/i);
  if (availMatch) {
    const n = Number(availMatch[1]);
    return `${n} ${n === 1 ? "seat" : "seats"} left`;
  }
  return raw;
};

const formatStationLabel = (name) => {
  if (!name) return "";
  return String(name)
    .toLowerCase()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
};

const TrainList = styled("div")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(1.75),
  width: "100%",
}));

const TrainCard = styled("article")(({ theme }) => ({
  position: "relative",
  width: "100%",
  padding: theme.spacing(2.25, 2.5),
  borderRadius: 16,
  border: `1px solid ${theme.vars.palette.divider}`,
  borderLeft: `4px solid ${theme.vars.palette.primary.main}`,
  backgroundColor: theme.vars.palette.background.paper,
  animation: `${cardEnter} 260ms ease both`,
  transition: "border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease",
  "&:hover": {
    borderColor: theme.vars.palette.primary.light,
    borderLeftColor: theme.vars.palette.primary.main,
    transform: "translateY(-2px)",
    boxShadow: "0 10px 24px -12px rgba(79, 70, 229, 0.28)",
  },
  "&:hover .rj-glide-engine": {
    animation: `${trackGlide} 4.2s ease-in-out infinite`,
  },
  "&:hover .rj-smoke-1": {
    animation: `${smokePuff} 0.9s ease-out infinite`,
  },
  "&:hover .rj-smoke-2": {
    animation: `${smokePuff} 0.9s ease-out 0.45s infinite`,
  },
  "&:hover .rj-engine-beam": {
    opacity: 0.55,
  },
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
    transition: "none",
    "&:hover": { transform: "none" },
    "&:hover .rj-glide-engine": { animation: "none" },
    "&:hover .rj-smoke-1, &:hover .rj-smoke-2": { animation: "none", opacity: 0 },
  },
}));

const TrainTop = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(2),
  alignItems: "center",
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "minmax(0, 1.15fr) minmax(320px, 1fr)",
  },
}));

const JourneyBlock = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "82px minmax(72px, 1fr) 82px",
  alignItems: "center",
  gap: theme.spacing(1),
  width: "100%",
  minWidth: 0,
  padding: theme.spacing(1.25, 1.25),
  borderRadius: 12,
  backgroundColor: theme.vars.palette.background.subtle,
  border: `1px solid ${theme.vars.palette.divider}`,
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "104px minmax(110px, 1fr) 104px",
    gap: theme.spacing(1.5),
    padding: theme.spacing(1.25, 1.75),
  },
}));

const TimeCol = styled("div")({
  display: "grid",
  gap: 2,
  minWidth: 0,
});

const BigTime = styled("span")(({ theme }) => ({
  fontSize: "1.0625rem",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  lineHeight: 1.15,
  whiteSpace: "nowrap",
  fontVariantNumeric: "tabular-nums",
  color: theme.vars.palette.text.primary,
  [theme.breakpoints.up("sm")]: {
    fontSize: "1.25rem",
  },
}));

const TrainName = styled("span")(({ theme }) => ({
  fontSize: "1.0625rem",
  fontWeight: 800,
  lineHeight: 1.25,
  color: theme.vars.palette.text.primary,
}));

const StationTag = styled("span")(({ theme }) => ({
  fontSize: "0.75rem",
  fontWeight: 700,
  letterSpacing: "0.04em",
  color: theme.vars.palette.primary.main,
}));

const StationSub = styled("span")(({ theme }) => ({
  fontSize: "0.75rem",
  fontWeight: 500,
  color: theme.vars.palette.text.secondary,
  maxWidth: 120,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
}));

const RouteLine = styled(Typography)(({ theme }) => ({
  fontSize: "0.8125rem",
  fontWeight: 600,
  color: theme.vars.palette.text.secondary,
}));

const DurationTrack = styled("div")({
  display: "grid",
  justifyItems: "center",
  gap: 8,
});

const DurationLine = styled("div")(({ theme }) => ({
  position: "relative",
  width: "100%",
  height: 2,
  marginTop: 18,
  backgroundColor: theme.vars.palette.primary.light,
  borderRadius: 99,
  "&::before, &::after": {
    content: '""',
    position: "absolute",
    top: "50%",
    width: 7,
    height: 7,
    borderRadius: "50%",
    backgroundColor: theme.vars.palette.primary.main,
    transform: "translateY(-50%)",
  },
  "&::before": { left: 0 },
  "&::after": { right: 0 },
}));

const EngineRunner = styled("span")({
  position: "absolute",
  bottom: 2,
  left: "10%",
  transform: "translateX(-50%)",
  pointerEvents: "none",
  "& .rj-smoke": { opacity: 0 },
  "& .rj-engine-beam": { opacity: 0.2, transition: "opacity 180ms ease" },
});

function MiniEngine() {
  return (
    <EngineRunner className="rj-glide-engine" aria-hidden="true">
      <svg
        width="48"
        height="26"
        viewBox="0 0 38 20"
        fill="none"
        style={{ display: "block", overflow: "visible" }}
      >
        {/* Smoke puffs (animate on card hover) */}
        <circle className="rj-smoke rj-smoke-1" cx="22" cy="3.5" r="2.2" fill={COLORS.engine.smokePrimary} />
        <circle className="rj-smoke rj-smoke-2" cx="19" cy="2.5" r="1.8" fill={COLORS.engine.smokeSecondary} />
        {/* Front headlight beam */}
        <polygon className="rj-engine-beam" points="28,11 38,7.5 38,14.5" fill={COLORS.engine.beam} />
        {/* Old-style black steam locomotive cab & boiler */}
        <rect x="3" y="5" width="9" height="10" rx="1.2" fill={COLORS.engine.cab} />
        <rect x="2" y="4" width="11" height="1.8" rx="0.8" fill={COLORS.engine.roof} />
        <rect x="5" y="7" width="4.5" height="3.2" rx="0.5" fill={COLORS.engine.lamp} opacity="0.85" />
        <rect x="12" y="8" width="14" height="7" rx="1.4" fill={COLORS.engine.boiler} />
        {/* Steam dome & tall flared funnel */}
        <rect x="15.5" y="6.2" width="3" height="2" rx="1" fill={COLORS.engine.dome} />
        <path d="M21 8V4.2h3.4V8Z" fill={COLORS.engine.cab} />
        <rect x="20.4" y="3.5" width="4.6" height="1.3" rx="0.5" fill={COLORS.engine.roof} />
        {/* Cowcatcher & front glowing brass lamp */}
        <polygon points="26,15 29.5,15 26,12" fill={COLORS.engine.roof} />
        <circle cx="26.8" cy="10.8" r="1.6" fill={COLORS.engine.lamp} />
        {/* Classic spoked wheels */}
        <circle cx="7.5" cy="16" r="2.5" fill={COLORS.engine.cab} stroke={COLORS.engine.wheelRim} strokeWidth="0.9" />
        <circle cx="15.5" cy="16.3" r="2.1" fill={COLORS.engine.cab} stroke={COLORS.engine.wheelRim} strokeWidth="0.8" />
        <circle cx="22.5" cy="16.3" r="2.1" fill={COLORS.engine.cab} stroke={COLORS.engine.wheelRim} strokeWidth="0.8" />
      </svg>
    </EngineRunner>
  );
}

const IdentityBlock = styled("div")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(0.75),
  minWidth: 0,
}));

const TitleLine = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const TrainNumBadge = styled("span")(({ theme }) => ({
  padding: "3px 9px",
  borderRadius: 7,
  border: `1px solid ${theme.vars.palette.surface.indigo.border}`,
  backgroundColor: theme.vars.palette.surface.indigo.bg,
  fontSize: "0.8125rem",
  fontWeight: 800,
  letterSpacing: "0.02em",
  fontVariantNumeric: "tabular-nums",
  color: theme.vars.palette.primary.main,
}));

const InfoPill = styled("span", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.tone?.[tone] ?? theme.vars.palette.tone?.neutral;
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "2px 9px",
    borderRadius: 999,
    border: `1px solid ${palette?.border ?? theme.vars.palette.divider}`,
    backgroundColor: palette?.bg ?? theme.vars.palette.background.subtle,
    color: palette?.text ?? theme.vars.palette.text.secondary,
    fontSize: "0.75rem",
    fontWeight: 700,
  };
});

const DayOffsetTag = styled("span")(({ theme }) => ({
  marginLeft: 4,
  fontSize: "0.6875rem",
  fontWeight: 700,
  color: theme.vars.palette.primary.main,
}));

const HighlightBadge = styled("span")(({ theme }) => ({
  padding: "2px 9px",
  borderRadius: 999,
  backgroundColor: theme.vars.palette.text.primary,
  color: theme.vars.palette.background.paper,
  fontSize: "0.6875rem",
  fontWeight: 700,
}));

const MetaLine = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const TypePill = styled("span")(({ theme }) => ({
  padding: "2px 9px",
  borderRadius: 999,
  border: `1px solid ${theme.vars.palette.surface.indigo.border}`,
  backgroundColor: theme.vars.palette.surface.indigo.bg,
  color: theme.vars.palette.surface.indigo.accent,
  fontSize: "0.75rem",
  fontWeight: 600,
}));

const DaysRow = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  fontSize: "0.75rem",
  fontWeight: 700,
  color: theme.vars.palette.text.secondary,
}));

const DayChip = styled("span", forwardAllBut("active"))(({ theme, active }) => ({
  display: "inline-grid",
  placeItems: "center",
  width: 20,
  height: 20,
  borderRadius: 5,
  fontSize: "0.6875rem",
  fontWeight: 700,
  backgroundColor: active ? theme.vars.palette.surface.indigo.bg : "transparent",
  color: active ? theme.vars.palette.primary.main : theme.vars.palette.text.disabled,
}));

const ClassPillsRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1),
  marginTop: theme.spacing(1.75),
  paddingTop: theme.spacing(1.5),
  borderTop: `1px solid ${theme.vars.palette.divider}`,
}));

const ClassChip = styled("div", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.tone?.[tone] ?? theme.vars.palette.tone?.neutral;
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing(1),
    padding: theme.spacing(0.75, 1.375),
    borderRadius: 12,
    border: `1px solid ${palette?.border ?? theme.vars.palette.divider}`,
    backgroundColor: palette?.bg ?? theme.vars.palette.background.subtle,
    color: palette?.text ?? theme.vars.palette.text.primary,
    fontSize: "0.8125rem",
    transition: "transform 150ms ease, box-shadow 150ms ease",
    "&:hover": {
      transform: "translateY(-1px)",
      boxShadow: "0 4px 10px -6px rgba(15, 23, 42, 0.25)",
    },
  };
});

const ClassCodeTag = styled("span")(({ theme }) => ({
  padding: "1px 6px",
  borderRadius: 6,
  backgroundColor: theme.vars.palette.background.paper,
  fontWeight: 800,
  fontSize: "0.75rem",
  color: theme.vars.palette.text.primary,
}));

const ClassCardCol = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: 6,
});

const AltSeatBtn = styled("button")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 4,
  padding: "4px 10px",
  borderRadius: 9,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  backgroundColor: theme.vars.palette.surface.emerald.bg,
  color: theme.vars.palette.surface.emerald.accent,
  fontSize: "0.75rem",
  fontWeight: 700,
  cursor: "pointer",
  font: "inherit",
  transition: "transform 140ms ease, filter 140ms ease",
  "&:hover": {
    transform: "translateY(-1px)",
    filter: "brightness(0.96)",
  },
}));

export default function FindTrainCard() {
  const { today, config, apiRoutes, buildApiUrl } = useAppContext();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [trains, setTrains] = useState(null);
  const recentRoutes = useSyncExternalStore(
    subscribeRecent,
    getRecentSnapshot,
    getServerRecentSnapshot,
  );
  const [countsByDate, setCountsByDate] = useState({});
  const [countsByWeekday, setCountsByWeekday] = useState({});
  const [queried, setQueried] = useState(null);
  const routeKeyRef = useRef("");
  const weekFetchRef = useRef(0);
  const [selectedBand, setSelectedBand] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [sortBy, setSortBy] = useState("departure");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [altChecked, setAltChecked] = useState({});
  const [altModal, setAltModal] = useState({
    open: false,
    loading: false,
    error: "",
    data: null,
    trainNumber: "",
    trainName: "",
    classCode: "",
  });

  const handleOpenAlternate = async (train, classCode) => {
    if (!queried?.date || !train?.trainNumber || !classCode) return;
    const altKey = `${train.trainNumber}:${classCode}`;
    const prechecked = altChecked?.[altKey];
    if (prechecked?.found) {
      setAltModal({
        open: true,
        loading: false,
        error: "",
        data: prechecked,
        trainNumber: train.trainNumber,
        trainName: train.trainName ?? "",
        classCode,
      });
      return;
    }
    setAltModal({
      open: true,
      loading: true,
      error: "",
      data: null,
      trainNumber: train.trainNumber,
      trainName: train.trainName ?? "",
      classCode,
    });
    try {
      const url = buildApiUrl(apiRoutes.alternateSeat, {
        train: train.trainNumber,
        from: train?.from?.code || queried.fromCode,
        to: train?.to?.code || queried.toCode,
        date: queried.date,
        class: classCode,
        quota: config?.defaultQuota,
      });
      const res = await apiFetch(url, { cache: "no-store" });
      const body = await res.json().catch(() => null);
      if (!res.ok) throw new Error(body?.error ?? "Could not check alternate seats right now.");
      const payload = body?.data ?? null;
      setAltChecked((prev) => ({
        ...prev,
        [altKey]: payload ?? { found: false },
      }));
      setAltModal((prev) => ({ ...prev, loading: false, data: payload }));
    } catch (err) {
      setAltModal((prev) => ({
        ...prev,
        loading: false,
        error: err?.message ?? "Could not check alternate seats right now.",
      }));
    }
  };

  // Proactively check wider-station confirmed alternate seats per train (1 batch call per train,
  // 2 trains at a time) so the "Alternate Seat" CTA is ONLY shown when an option actually exists.
  useEffect(() => {
    if (!queried?.date || !Array.isArray(trains) || trains.length === 0) return;

    const controller = new AbortController();
    const jobs = trains
      .slice(0, 10)
      .map((train) => {
        const eligibleClasses = (train?.classes ?? [])
          .filter((cls) => {
            const tone = classToneOf(cls);
            return (
              Boolean(cls?.classCode) &&
              cls.classCode !== "GS" &&
              tone !== "green" &&
              cls?.status !== "TRAIN_CANCELLED" &&
              cls?.status !== "TRAIN_DEPARTED"
            );
          })
          .map((cls) => cls.classCode);

        return eligibleClasses.length > 0 ? { train, classes: eligibleClasses } : null;
      })
      .filter(Boolean);

    if (jobs.length === 0) return;

    let cursor = 0;
    const worker = async () => {
      while (cursor < jobs.length && !controller.signal.aborted) {
        const current = jobs[cursor++];
        const { train, classes } = current;
        try {
          const url = buildApiUrl(apiRoutes.alternateSeat, {
            train: train.trainNumber,
            from: train?.from?.code || queried.fromCode,
            to: train?.to?.code || queried.toCode,
            date: queried.date,
            classes: classes.join(","),
            quota: config?.defaultQuota,
          });
          const res = await apiFetch(url, { cache: "no-store", signal: controller.signal });
          const body = await res?.json?.().catch(() => null);
          if (controller.signal.aborted) return;

          const byClass = body?.data?.byClass;
          if (res?.ok && byClass && typeof byClass === "object") {
            setAltChecked((prev) => {
              const next = { ...prev };
              for (const code of classes) {
                next[`${train.trainNumber}:${code}`] = byClass[code] ?? { found: false };
              }
              return next;
            });
          }
        } catch {
          // Ignore aborted/failed background checks; CTA stays hidden unless confirmed available.
        }
      }
    };

    Promise.all([worker(), worker()]);

    return () => controller.abort();
  }, [trains, queried?.date, queried?.fromCode, queried?.toCode, apiRoutes.alternateSeat, config?.defaultQuota, buildApiUrl]);

  const activeDate = date || today;

  const runSearch = async (fromRaw, toRaw, travelDate) => {
    const fromCode = normalizeStationCode(fromRaw);
    const toCode = normalizeStationCode(toRaw);
    if (!isValidStationCode(fromCode) || !isValidStationCode(toCode)) {
      setError("Pick both From and To stations from the list.");
      return;
    }
    if (fromCode === toCode) {
      setError("From and To stations must be different.");
      return;
    }
    if (!travelDate) return;

    setLoading(true);
    setError("");
    setAltChecked({});
    setSelectedBand(null);
    setSelectedClass(null);
    writeRecentRoute(fromCode, toCode);
    try {
      const url = buildApiUrl(apiRoutes.availability, {
        from: fromCode,
        to: toCode,
        date: travelDate,
        quota: config?.defaultQuota,
      });
      const response = await apiFetch(url, { cache: "no-store" });
      const body = await response.json().catch(() => null);
      if (!response.ok) throw new Error(body?.error ?? "Could not load trains right now.");
      const list = Array.isArray(body?.data) ? body.data : [];
      const routeKey = `${fromCode}-${toCode}`;
      const isNewRoute = routeKeyRef.current !== routeKey;
      routeKeyRef.current = routeKey;
      const dayCode = weekdayOf(travelDate);

      setTrains(list);
      setCountsByDate((prev) =>
        isNewRoute ? { [travelDate]: list.length } : { ...prev, [travelDate]: list.length },
      );
      setCountsByWeekday((prev) =>
        isNewRoute
          ? dayCode
            ? { [dayCode]: list.length }
            : {}
          : dayCode
            ? { ...prev, [dayCode]: list.length }
            : prev,
      );
      setQueried({ fromCode, toCode, date: travelDate });

      // On a new route, fetch the remaining 6 weekdays sequentially so every date in the strip
      // displays the real API train count for its weekday (7 total requests, within 10 req/min).
      if (isNewRoute) {
        const fetchId = ++weekFetchRef.current;
        const base = travelDate >= today ? travelDate : today;
        const otherDays = [];
        for (let offset = 1; offset <= 6; offset += 1) {
          const iso = addDays(base, offset);
          if (iso) otherDays.push(iso);
        }
        (async () => {
          for (const iso of otherDays) {
            if (weekFetchRef.current !== fetchId) return;
            try {
              const dayUrl = buildApiUrl(apiRoutes.availability, {
                from: fromCode,
                to: toCode,
                date: iso,
                quota: config?.defaultQuota,
              });
              const res = await fetch(dayUrl, { cache: "no-store" });
              if (!res.ok) continue;
              const json = await res.json().catch(() => null);
              if (weekFetchRef.current !== fetchId) return;
              if (!Array.isArray(json?.data)) continue;
              const cnt = json.data.length;
              const wd = weekdayOf(iso);
              setCountsByDate((prev) => ({ ...prev, [iso]: cnt }));
              if (wd) setCountsByWeekday((prev) => ({ ...prev, [wd]: cnt }));
            } catch {
              // Ignore individual background day errors; user can still click that date directly.
            }
          }
        })();
      }
    } catch (err) {
      setError(err?.message ?? "Could not load trains right now.");
      setTrains(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event?.preventDefault?.();
    runSearch(from, to, activeDate);
  };

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const bandCounts = useMemo(() => {
    const list = trains ?? [];
    return TIME_BANDS.map((band) => ({
      ...band,
      count: list.filter((train) => {
        const mins = toMinutes(train?.from?.time);
        return mins >= band.min && mins < band.max;
      }).length,
    }));
  }, [trains]);

  const availableClasses = useMemo(() => {
    const set = new Set();
    for (const train of trains ?? []) {
      for (const cls of train?.classes ?? []) {
        if (cls?.classCode) set.add(cls.classCode);
      }
    }
    if ((trains?.length ?? 0) > 0) set.add("GS");
    return Array.from(set);
  }, [trains]);

  const fastestNumber = useMemo(() => {
    if (!trains || trains.length < 2) return null;
    const valid = trains.filter((t) => Number.isFinite(t?.durationMinutes) && t.durationMinutes > 0);
    if (valid.length < 2) return null;
    return valid.reduce((best, cur) => (cur.durationMinutes < best.durationMinutes ? cur : best))
      .trainNumber;
  }, [trains]);

  const earliestArrivalNumber = useMemo(() => {
    if (!trains || trains.length < 2) return null;
    const score = (t) => (t?.to?.dayOffset ?? 0) * 1440 + Math.max(0, toMinutes(t?.to?.time));
    return trains.reduce((best, cur) => (score(cur) < score(best) ? cur : best)).trainNumber;
  }, [trains]);

  const visibleTrains = useMemo(() => {
    if (!trains) return null;
    let list = [...trains];
    if (selectedBand) {
      const band = TIME_BANDS.find((item) => item.id === selectedBand);
      if (band) {
        list = list.filter((train) => {
          const mins = toMinutes(train?.from?.time);
          return mins >= band.min && mins < band.max;
        });
      }
    }
    if (selectedClass) {
      list = list.filter((train) => {
        if (selectedClass === "GS") {
          const type = getTrainType(train?.trainNumber, train?.trainName);
          if (type === "emu" || type === "passenger") return true;
        }
        return (train?.classes ?? []).some((cls) => cls?.classCode === selectedClass);
      });
    }
    list.sort((a, b) => {
      if (sortBy === "duration") return (a?.durationMinutes ?? 0) - (b?.durationMinutes ?? 0);
      if (sortBy === "arrival") return toMinutes(a?.to?.time) - toMinutes(b?.to?.time);
      return toMinutes(a?.from?.time) - toMinutes(b?.from?.time);
    });
    return list;
  }, [trains, selectedBand, selectedClass, sortBy]);

  return (
    <Card
      id={SECTION.findTrain}
      tone={COLORS.cardTones.findTrain}
      title="Trains between stations"
      description="Every train on your route, with departure bands through the day, running days, and seats left in each class."
    >
      <FormGrid onSubmit={handleSubmit} noValidate>
        <StationRow>
          <StationInput
            id="find-train-from"
            label="From"
            value={from}
            onChange={setFrom}
            placeholder="e.g. NDLS or New Delhi"
          />
          <SwapBtn aria-label="Swap stations" onClick={handleSwap} type="button">
            <SwapHorizIcon fontSize="small" />
          </SwapBtn>
          <StationInput
            id="find-train-to"
            label="To"
            value={to}
            onChange={setTo}
            placeholder="e.g. CNB or Kanpur Central"
          />
        </StationRow>

        <DateActionRow>
          <DateBox>
            <DateField
              label="Journey date"
              value={activeDate}
              onChange={(e) => setDate(e?.target?.value ?? "")}
            />
          </DateBox>

          <PrimaryButton
            tone={COLORS.cardTones.findTrain}
            type="submit"
            variant="contained"
            inlineFrom="sm"
            disabled={loading}
            startIcon={<SearchIcon />}
          >
            {loading ? "Finding trains…" : "Find trains"}
          </PrimaryButton>
        </DateActionRow>

        {recentRoutes.length > 0 ? (
          <PopularRow>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontWeight: 600 }}
            >
              <HistoryIcon sx={{ fontSize: 15 }} />
              Recent:
            </Typography>
            {recentRoutes.map((route) => {
              const label = `${route.from} → ${route.to}`;
              return (
                <Chip
                  key={label}
                  label={label}
                  size="small"
                  variant="outlined"
                  clickable
                  onClick={() => {
                    setFrom(route.from);
                    setTo(route.to);
                    runSearch(route.from, route.to, activeDate);
                  }}
                />
              );
            })}
          </PopularRow>
        ) : null}
      </FormGrid>

      {error ? (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      ) : null}

      <StripWrap>
        <DateStrip
          selectedDate={activeDate}
          today={today}
          countsByDate={countsByDate}
          countsByWeekday={countsByWeekday}
          onSelect={(picked) => {
            setDate(picked);
            if (
              isValidStationCode(normalizeStationCode(from)) &&
              isValidStationCode(normalizeStationCode(to))
            ) {
              runSearch(from, to, picked);
            }
          }}
        />
      </StripWrap>

      {trains && trains.length > 0 ? (
        <BandSection>
          <BandHeader>
            <Typography variant="subtitle1" fontWeight={700}>
              Departures through the day
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {trains.length} trains leave {queried?.fromCode ?? "origin"} on this date. Choose a
              part of the day to narrow the list.
            </Typography>
          </BandHeader>

          <TimelineWrap aria-hidden="true">
            <TimelineShade style={{ left: "25%", width: "25%" }} />
            <TimelineShade style={{ left: "66.67%", width: "16.67%" }} />
            {trains.map((train) => {
              const mins = toMinutes(train?.from?.time);
              if (mins < 0) return null;
              const left = `${Math.min(99, Math.max(1, (mins / 1440) * 100))}%`;
              return (
                <TimelineTick
                  key={train?.trainNumber}
                  style={{ left }}
                  title={`${train?.trainNumber} ${train?.trainName} · ${formatAmPm(train?.from?.time)}`}
                />
              );
            })}
          </TimelineWrap>
          <TimelineAxis aria-hidden="true">
            <span>12 AM</span>
            <span>6 AM</span>
            <span>12 PM</span>
            <span>6 PM</span>
            <span>12 AM</span>
          </TimelineAxis>

          <BandGrid>
            {bandCounts.map((band) => {
              const BandIcon = band.icon;
              return (
                <BandCard
                  key={band.id}
                  type="button"
                  active={selectedBand === band.id}
                  empty={band.count === 0}
                  onClick={() => setSelectedBand((prev) => (prev === band.id ? null : band.id))}
                >
                  <BandIconWrap anim={band.anim} style={{ color: band.color }} aria-hidden="true">
                    <BandIcon />
                  </BandIconWrap>
                  <Typography variant="body2" sx={{ fontWeight: 800 }}>
                    {band.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {band.range}
                  </Typography>
                  <BandCountPill active={selectedBand === band.id} empty={band.count === 0}>
                    {band.count}
                  </BandCountPill>
                </BandCard>
              );
            })}
          </BandGrid>
        </BandSection>
      ) : null}

      {visibleTrains ? (
        <>
          <ResultsBar>
            <div>
              <Typography variant="h6" fontWeight={800} sx={{ lineHeight: 1.2 }}>
                {visibleTrains.length} {visibleTrains.length === 1 ? "train" : "trains"}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                on {formatDateShort(queried?.date)}
              </Typography>
            </div>

            <Select
              size="small"
              value={sortBy}
              onChange={(e) => setSortBy(e?.target?.value ?? "departure")}
              aria-label="Sort trains by"
              sx={{ minWidth: 165, borderRadius: 2.5 }}
            >
              <MenuItem value="departure">Departure time</MenuItem>
              <MenuItem value="duration">Fastest first</MenuItem>
              <MenuItem value="arrival">Arrival time</MenuItem>
            </Select>
          </ResultsBar>

          {availableClasses.length > 0 ? (
            <ClassFilterRow role="group" aria-label="Filter by class">
              {availableClasses.map((code) => (
                <ClassFilterBtn
                  key={code}
                  type="button"
                  active={selectedClass === code}
                  onClick={() => setSelectedClass((prev) => (prev === code ? null : code))}
                >
                  {code}
                </ClassFilterBtn>
              ))}
            </ClassFilterRow>
          ) : null}

          {visibleTrains.length === 0 ? (
            <Alert severity="info">
              No trains match the selected filter. Clear the time band or class filter to see all
              trains.
            </Alert>
          ) : (
            <TrainList>
              {visibleTrains.map((train) => {
                const typeKey = getTrainType(train?.trainNumber, train?.trainName);
                const typeLabel = TRAIN_TYPES[typeKey] || "Express";
                const days = Array.isArray(train?.runningDays) ? train.runningDays : [];
                const isDaily = days.length === 7;
                const isFastest = train?.trainNumber === fastestNumber;
                const isFirst = train?.trainNumber === earliestArrivalNumber;
                const avgSpeed =
                  train?.distanceKm && train?.durationMinutes > 0
                    ? Math.round((train.distanceKm / train.durationMinutes) * 60)
                    : null;

                const fromName = formatStationLabel(train?.from?.name);
                const toName = formatStationLabel(train?.to?.name);

                return (
                  <TrainCard key={train?.trainNumber}>
                    <TrainTop>
                      <IdentityBlock>
                        <TitleLine>
                          <TrainNumBadge>{train?.trainNumber}</TrainNumBadge>
                          <TrainName>{train?.trainName}</TrainName>
                          {isFirst ? <HighlightBadge>Arrives first</HighlightBadge> : null}
                          {isFastest && !isFirst ? <HighlightBadge>Fastest</HighlightBadge> : null}
                        </TitleLine>

                        {fromName || toName ? (
                          <RouteLine>
                            {fromName || train?.from?.code} ({train?.from?.code}) →{" "}
                            {toName || train?.to?.code} ({train?.to?.code})
                          </RouteLine>
                        ) : null}

                        <MetaLine>
                          <TypePill>{typeLabel}</TypePill>
                          {avgSpeed ? <InfoPill tone="neutral">{avgSpeed} km/h avg</InfoPill> : null}
                          {typeof train?.hasPantry === "boolean" ? (
                            <InfoPill tone={train.hasPantry ? "green" : "amber"}>
                              <RestaurantOutlinedIcon sx={{ fontSize: 13 }} />
                              {train.hasPantry ? "Pantry" : "No pantry"}
                            </InfoPill>
                          ) : null}
                          {isDaily ? (
                            <Typography variant="caption" fontWeight={700} color="primary">
                              Runs daily
                            </Typography>
                          ) : days.length > 0 ? (
                            <DaysRow>
                              {RUNNING_DAYS.map((d) => (
                                <DayChip key={d.code} active={days.includes(d.code)}>
                                  {d.short}
                                </DayChip>
                              ))}
                            </DaysRow>
                          ) : null}
                        </MetaLine>
                      </IdentityBlock>

                      <JourneyBlock>
                        <TimeCol>
                          <BigTime>{formatAmPm(train?.from?.time)}</BigTime>
                          <StationTag>{train?.from?.code}</StationTag>
                          {fromName ? <StationSub title={fromName}>{fromName}</StationSub> : null}
                        </TimeCol>

                        <DurationTrack>
                          <Typography
                            variant="caption"
                            color="text.primary"
                            sx={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 0.4,
                              fontWeight: 700,
                            }}
                          >
                            <AccessTimeIcon sx={{ fontSize: 13 }} />
                            {formatDuration(train?.durationMinutes)}
                          </Typography>
                          <DurationLine>
                            <MiniEngine />
                          </DurationLine>
                          {train?.distanceKm ? (
                            <Typography variant="caption" color="text.secondary" fontWeight={700}>
                              {train.distanceKm} km
                            </Typography>
                          ) : null}
                        </DurationTrack>

                        <TimeCol style={{ textAlign: "right", justifyItems: "end" }}>
                          <BigTime>
                            {formatAmPm(train?.to?.time)}
                            {train?.to?.dayOffset > 0 ? (
                              <DayOffsetTag>+{train.to.dayOffset}d</DayOffsetTag>
                            ) : null}
                          </BigTime>
                          <StationTag>{train?.to?.code}</StationTag>
                          {toName ? <StationSub title={toName}>{toName}</StationSub> : null}
                        </TimeCol>
                      </JourneyBlock>
                    </TrainTop>

                    {(train?.classes ?? []).length > 0 ? (() => {
                      const classes = train?.classes ?? [];
                      const hasAnyAvailableSeat = classes.some(
                        (cls) => classToneOf(cls) === "green",
                      );
                      const eligibleAltClasses = classes.filter((cls) => {
                        const tone = classToneOf(cls);
                        return (
                          Boolean(cls?.classCode) &&
                          cls.classCode !== "GS" &&
                          tone !== "green" &&
                          cls?.status !== "TRAIN_CANCELLED" &&
                          cls?.status !== "TRAIN_DEPARTED"
                        );
                      });
                      const hasAnyConfirmedAlt = eligibleAltClasses.some(
                        (cls) => altChecked?.[`${train?.trainNumber}:${cls?.classCode}`]?.found === true,
                      );
                      const allEligibleChecked =
                        eligibleAltClasses.length > 0 &&
                        eligibleAltClasses.every(
                          (cls) => altChecked?.[`${train?.trainNumber}:${cls?.classCode}`] !== undefined,
                        );
                      const showTravelAlternatives =
                        FEATURES.affiliates &&
                        !hasAnyAvailableSeat &&
                        !hasAnyConfirmedAlt &&
                        allEligibleChecked;
                      const altPartners = showTravelAlternatives
                        ? getAlternativeTravelAffiliates({
                            fromCode: train?.from?.code || queried?.fromCode,
                            toCode: train?.to?.code || queried?.toCode,
                          })
                        : [];

                      return (
                        <>
                          <ClassPillsRow>
                            {classes.map((cls, idx) => {
                              const tone = classToneOf(cls);
                              const altKey = `${train?.trainNumber}:${cls?.classCode}`;
                              const checked = altChecked?.[altKey];
                              const isEligibleForAlt =
                                Boolean(cls?.classCode) &&
                                cls.classCode !== "GS" &&
                                tone !== "green" &&
                                cls?.status !== "TRAIN_CANCELLED" &&
                                cls?.status !== "TRAIN_DEPARTED";
                              const showAlt = isEligibleForAlt && checked?.found === true;
                              const altTooltip = Number.isFinite(checked?.fare)
                                ? `Confirmed alternate seat in ${cls?.classCode} · ${formatRupees(checked.fare)} — Click to view`
                                : `Confirmed alternate seat in ${cls?.classCode} — Click to view`;
                              return (
                                <ClassCardCol key={cls?.classCode ?? idx}>
                                  <ClassChip tone={tone}>
                                    <ClassCodeTag>{cls?.classCode}</ClassCodeTag>
                                    <span style={{ fontWeight: 600 }}>{formatClassStatus(cls)}</span>
                                    {Number.isFinite(cls?.fare) ? (
                                      <strong style={{ marginLeft: 2 }}>{formatRupees(cls.fare)}</strong>
                                    ) : null}
                                    {showAlt ? (
                                      <Tooltip title={altTooltip} arrow placement="top">
                                        <button
                                          type="button"
                                          aria-label={altTooltip}
                                          onClick={() => handleOpenAlternate(train, cls.classCode)}
                                          style={{
                                            display: "inline-grid",
                                            placeItems: "center",
                                            width: 24,
                                            height: 24,
                                            marginLeft: 5,
                                            padding: 0,
                                            borderRadius: "50%",
                                            border: "1px solid #065f46",
                                            backgroundColor: "#047857",
                                            color: "#ffffff",
                                            boxShadow: "0 2px 6px rgba(4, 120, 87, 0.35)",
                                            cursor: "pointer",
                                            flexShrink: 0,
                                          }}
                                        >
                                          <LightbulbOutlinedIcon sx={{ fontSize: 15 }} />
                                        </button>
                                      </Tooltip>
                                    ) : null}
                                  </ClassChip>
                                </ClassCardCol>
                              );
                            })}
                          </ClassPillsRow>

                          {altPartners.length > 0 ? (
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "flex-end",
                                gap: 8,
                                flexWrap: "wrap",
                                marginTop: 10,
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 12,
                                  fontWeight: 700,
                                  color: "#475569",
                                }}
                              >
                                Ad · Partner links
                              </span>
                              {altPartners.map((partner) => {
                                const isFlight = partner?.type === "flight";
                                const PartnerIcon = isFlight
                                  ? FlightOutlinedIcon
                                  : DirectionsBusFilledOutlinedIcon;
                                const accent = isFlight ? "#0369a1" : "#c2410c";
                                const bg = isFlight ? "#f0f9ff" : "#fff7ed";
                                const border = isFlight ? "#bae6fd" : "#fed7aa";
                                return (
                                  <AffiliateLink
                                    key={partner?.id}
                                    as={AltSeatBtn}
                                    href={partner?.href}
                                    partnerId={partner?.id}
                                    category={partner?.categoryKey}
                                    placement="find-train-card"
                                    stationCode={train?.from?.code || queried?.fromCode}
                                    trainNumber={train?.trainNumber}
                                    style={{
                                      textDecoration: "none",
                                      width: "auto",
                                      color: accent,
                                      backgroundColor: bg,
                                      borderColor: border,
                                    }}
                                  >
                                    <PartnerIcon
                                      sx={{ fontSize: 16, color: accent }}
                                      aria-hidden="true"
                                    />
                                    <span>{partner?.label}</span>
                                  </AffiliateLink>
                                );
                              })}
                            </div>
                          ) : null}
                        </>
                      );
                    })() : null}
                  </TrainCard>
                );
              })}
            </TrainList>
          )}
        </>
      ) : null}
      <AlternateSeatDialog
        open={altModal.open}
        onClose={() => setAltModal((prev) => ({ ...prev, open: false }))}
        loading={altModal.loading}
        error={altModal.error}
        data={altModal.data}
        trainNumber={altModal.trainNumber}
        trainName={altModal.trainName}
        dateLabel={formatDateShort(queried?.date)}
        classCode={altModal.classCode}
        fromCode={queried?.fromCode}
        toCode={queried?.toCode}
      />
    </Card>
  );
}
