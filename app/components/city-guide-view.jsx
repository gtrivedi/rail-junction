"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import CommuteOutlinedIcon from "@mui/icons-material/CommuteOutlined";
import DirectionsBusOutlinedIcon from "@mui/icons-material/DirectionsBusOutlined";
import DirectionsRailwayOutlinedIcon from "@mui/icons-material/DirectionsRailwayOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import FlightTakeoffOutlinedIcon from "@mui/icons-material/FlightTakeoffOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import SubwayOutlinedIcon from "@mui/icons-material/SubwayOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import TempleHinduOutlinedIcon from "@mui/icons-material/TempleHinduOutlined";
import TipsAndUpdatesOutlinedIcon from "@mui/icons-material/TipsAndUpdatesOutlined";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import { keyframes, styled } from "@mui/material/styles";
import { CITY_EXTRAS, RAILWAY_HELPLINES } from "@/lib/city-extras";
import {
  CITY_GUIDES,
  findCityGuideById,
  findCityGuideByStation,
} from "@/lib/city-guides";
import { COLORS } from "@/lib/colors";
import { TEXT } from "@/lib/constants";
import { todayIso } from "@/lib/dates";
import { formatDuration } from "@/lib/format";
import { apiFetch } from "@/lib/human-client";
import { PAGES } from "@/lib/pages";
import { SECTION } from "@/lib/sections";
import { fixStationCode, getStationName } from "@/lib/stations";
import { isValidStationCode, normalizeStationCode } from "@/lib/validators";
import { useAppContext } from "./app-context";
import Card, { ErrorMessage } from "./card";
import CityLandmarkArt, { CITY_LANDMARK_LABELS } from "./city-landmark-art";
import StationInput from "./station-input";
import TrainLoader from "./train-loader";
import { PrimaryButton, forwardAllBut } from "./ui";

const fadeSlideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const floatSlow = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
`;

const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 ${COLORS.cityGuide.heroGlow}; }
  50% { box-shadow: 0 0 0 10px transparent; }
`;

const barGrow = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

const HubGallery = styled("div")(({ theme }) => ({
  display: "grid",
  gridAutoFlow: "column",
  gridAutoColumns: "minmax(154px, 1fr)",
  gap: theme.spacing(1.25),
  overflowX: "auto",
  paddingBottom: theme.spacing(1),
  marginBottom: theme.spacing(2.5),
  scrollSnapType: "x proximity",
  [theme.breakpoints.up("md")]: {
    gridAutoFlow: "row",
    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
    overflowX: "visible",
    paddingBottom: 0,
  },
}));

const HubCard = styled("button", forwardAllBut("active"))(({ theme, active }) => ({
  appearance: "none",
  cursor: "pointer",
  display: "flex",
  flexDirection: "column",
  padding: 0,
  borderRadius: 14,
  overflow: "hidden",
  textAlign: "left",
  scrollSnapAlign: "start",
  border: `2px solid ${active ? theme.vars.palette.surface.teal.accent : theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  boxShadow: active ? `0 8px 20px ${COLORS.cityGuide.highlightRing}` : "none",
  fontFamily: "inherit",
  transition: "transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease",
  "&:hover": {
    transform: "translateY(-3px)",
    borderColor: theme.vars.palette.surface.teal.accent,
    boxShadow: `0 10px 22px ${COLORS.shadows.subtle}`,
  },
  "&:focus-visible": {
    outline: `2px solid ${theme.vars.palette.surface.teal.accent}`,
    outlineOffset: 2,
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover": { transform: "none" },
  },
}));

const HubCardArt = styled("div")({
  position: "relative",
  width: "100%",
  height: 76,
});

const HubCardBody = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(0.75),
  padding: theme.spacing(1, 1.25),
}));

const HubCardName = styled("span")(({ theme }) => ({
  fontSize: "0.875rem",
  fontWeight: 800,
  color: theme.vars.palette.text.primary,
  lineHeight: 1.2,
}));

const HubCardSub = styled("span")(({ theme }) => ({
  display: "block",
  marginTop: 2,
  fontSize: "0.72rem",
  fontWeight: 600,
  color: theme.vars.palette.text.secondary,
}));

const HubCodeTag = styled("span", forwardAllBut("active"))(({ theme, active }) => ({
  fontSize: "0.7rem",
  fontWeight: 800,
  padding: "2px 7px",
  borderRadius: 999,
  flexShrink: 0,
  backgroundColor: active
    ? theme.vars.palette.surface.teal.accent
    : theme.vars.palette.surface.teal.bg,
  color: active ? COLORS.common.white : theme.vars.palette.surface.teal.accent,
}));

const Form = styled("form")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(1.5),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr) auto",
    alignItems: "end",
  },
}));

const HeroBanner = styled("section")(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  marginTop: theme.spacing(3),
  padding: theme.spacing(2.5),
  borderRadius: 20,
  background: `linear-gradient(135deg, ${COLORS.cityGuide.heroStart} 0%, ${COLORS.cityGuide.heroEnd} 100%)`,
  color: COLORS.common.white,
  animation: `${fadeSlideUp} 420ms ease-out both`,
  [theme.breakpoints.up("md")]: {
    padding: theme.spacing(3.25),
  },
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
  },
}));

const HeroLayout = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(2.5),
  alignItems: "center",
  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "minmax(0, 1.35fr) minmax(280px, 0.9fr)",
  },
}));

const HeroArtCard = styled("div")({
  position: "relative",
  borderRadius: 16,
  overflow: "hidden",
  height: 210,
  border: "1px solid rgba(255, 255, 255, 0.28)",
  boxShadow: "0 14px 32px rgba(15, 23, 42, 0.25)",
});

const HeroArtCaption = styled("div")({
  position: "absolute",
  left: 10,
  bottom: 10,
  padding: "4px 10px",
  borderRadius: 999,
  backgroundColor: "rgba(15, 23, 42, 0.72)",
  backdropFilter: "blur(6px)",
  color: COLORS.common.white,
  fontSize: "0.75rem",
  fontWeight: 700,
});

const HeroTop = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: theme.spacing(2),
}));

const HeroTitleGroup = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1.75),
  minWidth: 0,
  flex: "1 1 320px",
}));

const HeroIconBadge = styled("div")({
  display: "inline-grid",
  placeItems: "center",
  width: 52,
  height: 52,
  flexShrink: 0,
  borderRadius: 14,
  backgroundColor: "rgba(255, 255, 255, 0.16)",
  border: "1px solid rgba(255, 255, 255, 0.28)",
  animation: `${floatSlow} 3.6s ease-in-out infinite, ${pulseGlow} 3.6s ease-in-out infinite`,
  "& svg": { fontSize: 28, color: COLORS.common.white },
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
  },
});

const HeroHeading = styled("h2")({
  margin: 0,
  fontSize: "clamp(1.35rem, 2.6vw, 1.85rem)",
  fontWeight: 800,
  lineHeight: 1.2,
  letterSpacing: "-0.02em",
});

const HeroBadges = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(0.75),
  marginTop: theme.spacing(0.75),
}));

const HeroTag = styled("span")({
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  padding: "3px 10px",
  borderRadius: 999,
  fontSize: "0.75rem",
  fontWeight: 700,
  backgroundColor: "rgba(255, 255, 255, 0.18)",
  border: "1px solid rgba(255, 255, 255, 0.24)",
});

const HeroSummary = styled("p")(({ theme }) => ({
  margin: theme.spacing(1.5, 0, 0),
  fontSize: "0.9375rem",
  lineHeight: 1.6,
  color: "rgba(255, 255, 255, 0.92)",
  maxWidth: "78ch",
}));

const StatGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: theme.spacing(1.25),
  marginTop: theme.spacing(2.5),
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  },
}));

const StatTile = styled("div")(({ theme }) => ({
  padding: theme.spacing(1.25, 1.5),
  borderRadius: 12,
  backgroundColor: "rgba(255, 255, 255, 0.13)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  backdropFilter: "blur(6px)",
}));

const StatValue = styled("div")({
  fontSize: "1.35rem",
  fontWeight: 800,
  lineHeight: 1.2,
});

const StatLabel = styled("div")({
  marginTop: 3,
  fontSize: "0.75rem",
  fontWeight: 600,
  color: "rgba(255, 255, 255, 0.84)",
});

const ConnectivityGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(2.5),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
}));

const InfoCard = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.75),
  padding: theme.spacing(2),
  borderRadius: 14,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  animation: `${fadeSlideUp} 460ms ease-out both`,
  transition: "transform 200ms ease, border-color 200ms ease",
  "&:hover": {
    transform: "translateY(-2px)",
    borderColor: theme.vars.palette.surface.teal.border,
  },
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
    transition: "none",
    "&:hover": { transform: "none" },
  },
}));

const InfoCardHead = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  fontSize: "0.9375rem",
  fontWeight: 800,
  color: theme.vars.palette.surface.teal.accent,
  "& svg": { fontSize: 20 },
}));

const InfoCardBody = styled("p")(({ theme }) => ({
  margin: 0,
  fontSize: "0.875rem",
  lineHeight: 1.55,
  color: theme.vars.palette.text.secondary,
}));

const QuickRankBar = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(1),
  marginTop: theme.spacing(2.5),
  padding: theme.spacing(1.5, 2),
  borderRadius: 14,
  border: `1px solid ${theme.vars.palette.surface.teal.border}`,
  backgroundColor: theme.vars.palette.surface.teal.bg,
}));

const QuickRankLabel = styled("span")(({ theme }) => ({
  fontSize: "0.8125rem",
  fontWeight: 800,
  color: theme.vars.palette.surface.teal.accent,
  marginRight: theme.spacing(0.5),
}));

const DestChip = styled("button", forwardAllBut("active"))(({ theme, active }) => ({
  appearance: "none",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  padding: theme.spacing(0.5, 1.15),
  borderRadius: 999,
  border: `1px solid ${active ? theme.vars.palette.surface.teal.accent : theme.vars.palette.surface.teal.border}`,
  backgroundColor: active
    ? theme.vars.palette.surface.teal.accent
    : theme.vars.palette.background.paper,
  color: active ? COLORS.common.white : theme.vars.palette.text.primary,
  fontFamily: "inherit",
  fontSize: "0.8125rem",
  fontWeight: 700,
  transition: "transform 160ms ease, background-color 160ms ease",
  "&:hover": {
    transform: "translateY(-1px)",
    borderColor: theme.vars.palette.surface.teal.accent,
  },
}));

const FilterBar = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(2.5),
  paddingBottom: theme.spacing(1.25),
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
}));

const FilterGroup = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(0.75),
}));

const FilterPill = styled("button", forwardAllBut("active"))(({ theme, active }) => ({
  appearance: "none",
  cursor: "pointer",
  padding: theme.spacing(0.5, 1.15),
  borderRadius: 999,
  border: `1px solid ${active ? theme.vars.palette.primary.main : theme.vars.palette.divider}`,
  backgroundColor: active
    ? theme.vars.palette.surface.indigo.bg
    : theme.vars.palette.background.paper,
  color: active ? theme.vars.palette.primary.main : theme.vars.palette.text.secondary,
  fontFamily: "inherit",
  fontSize: "0.8125rem",
  fontWeight: 700,
}));

const WinnerBanner = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1.25),
  marginTop: theme.spacing(2),
  padding: theme.spacing(1.5, 2),
  borderRadius: 12,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  backgroundColor: theme.vars.palette.surface.emerald.bg,
  color: theme.vars.palette.surface.emerald.accent,
  fontSize: "0.9375rem",
  animation: `${fadeSlideUp} 360ms ease-out both`,
  "& svg": { fontSize: 22, flexShrink: 0, marginTop: 1 },
}));

const StationGrid = styled("ul")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(2),
  margin: theme.spacing(2.25, 0, 0),
  padding: 0,
  listStyle: "none",
}));

const StationCard = styled("li", forwardAllBut("highlighted", "delayMs"))(
  ({ theme, highlighted, delayMs = 0 }) => ({
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: theme.spacing(2),
    padding: theme.spacing(2.25),
    borderRadius: 16,
    border: `1.5px solid ${
      highlighted ? theme.vars.palette.surface.teal.accent : theme.vars.palette.divider
    }`,
    backgroundColor: theme.vars.palette.background.paper,
    boxShadow: highlighted ? `0 0 0 4px ${COLORS.cityGuide.highlightRing}` : "none",
    animation: `${fadeSlideUp} 420ms ease-out both`,
    animationDelay: `${delayMs}ms`,
    transition: "transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease",
    "&:hover": {
      transform: "translateY(-3px)",
      borderColor: theme.vars.palette.surface.teal.accent,
      boxShadow: `0 12px 26px ${COLORS.shadows.subtle}`,
    },
    [theme.breakpoints.up("md")]: {
      gridTemplateColumns: "minmax(0, 1fr) auto",
      alignItems: "center",
    },
    "@media (prefers-reduced-motion: reduce)": {
      animation: "none",
      transition: "none",
      "&:hover": { transform: "none" },
    },
  }),
);

const StationHeader = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(1),
}));

const RankBadge = styled("span", forwardAllBut("top"))(({ theme, top }) => ({
  display: "inline-grid",
  placeItems: "center",
  width: 28,
  height: 28,
  borderRadius: "50%",
  fontSize: "0.8125rem",
  fontWeight: 800,
  backgroundColor: top
    ? theme.vars.palette.surface.emerald.accent
    : theme.vars.palette.surface.teal.bg,
  color: top ? COLORS.common.white : theme.vars.palette.surface.teal.accent,
}));

const StationCode = styled("span")(({ theme }) => ({
  padding: theme.spacing(0.3, 0.9),
  borderRadius: 8,
  backgroundColor: theme.vars.palette.surface.teal.bg,
  border: `1px solid ${theme.vars.palette.surface.teal.border}`,
  color: theme.vars.palette.surface.teal.accent,
  fontSize: "0.875rem",
  fontWeight: 800,
  letterSpacing: "0.03em",
}));

const StationName = styled("h3")(({ theme }) => ({
  margin: 0,
  fontSize: "1.0625rem",
  fontWeight: 800,
  color: theme.vars.palette.text.primary,
}));

const TypePill = styled("span")(({ theme }) => ({
  padding: "2px 8px",
  borderRadius: 999,
  fontSize: "0.75rem",
  fontWeight: 700,
  backgroundColor: theme.vars.palette.surface.sky.bg,
  color: theme.vars.palette.surface.sky.accent,
}));

const HighlightPill = styled("span")(({ theme }) => ({
  padding: "2px 9px",
  borderRadius: 999,
  fontSize: "0.75rem",
  fontWeight: 800,
  backgroundColor: theme.vars.palette.surface.emerald.bg,
  color: theme.vars.palette.surface.emerald.accent,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
}));

const MetaRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(1),
  fontSize: "0.8125rem",
  fontWeight: 600,
  color: theme.vars.palette.text.secondary,
}));

const VolumeTrack = styled("div")(({ theme }) => ({
  width: "100%",
  maxWidth: 320,
  height: 7,
  marginTop: theme.spacing(1),
  borderRadius: 999,
  backgroundColor: theme.vars.palette.divider,
  overflow: "hidden",
}));

const VolumeFill = styled("div", forwardAllBut("pct"))(({ pct }) => ({
  width: `${Math.max(8, Math.min(100, pct ?? 0))}%`,
  height: "100%",
  borderRadius: 999,
  transformOrigin: "left center",
  background: `linear-gradient(90deg, ${COLORS.cityGuide.barStart}, ${COLORS.cityGuide.barEnd})`,
  animation: `${barGrow} 700ms cubic-bezier(0.22, 1, 0.36, 1) both`,
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
  },
}));

const DetailLine = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(0.75),
  marginTop: theme.spacing(0.9),
  fontSize: "0.875rem",
  lineHeight: 1.5,
  color: theme.vars.palette.text.secondary,
  "& svg": {
    fontSize: 18,
    flexShrink: 0,
    marginTop: 2,
    color: theme.vars.palette.surface.teal.accent,
  },
  "& strong": { color: theme.vars.palette.text.primary },
}));

const FacilityRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(0.75),
  marginTop: theme.spacing(1.25),
}));

const FacilityChip = styled("span")(({ theme }) => ({
  padding: "3px 9px",
  borderRadius: 8,
  fontSize: "0.75rem",
  fontWeight: 600,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.default,
  color: theme.vars.palette.text.secondary,
}));

const StationRight = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: theme.spacing(1),
  minWidth: 190,
  [theme.breakpoints.up("md")]: {
    alignItems: "flex-end",
    textAlign: "right",
  },
}));

const DirectScore = styled("div")(({ theme }) => ({
  padding: theme.spacing(1, 1.5),
  borderRadius: 12,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  backgroundColor: theme.vars.palette.surface.emerald.bg,
  color: theme.vars.palette.surface.emerald.accent,
}));

const DirectNumber = styled("div")({
  fontSize: "1.45rem",
  fontWeight: 800,
  lineHeight: 1.1,
});

const DirectNote = styled("div")({
  fontSize: "0.75rem",
  fontWeight: 700,
  marginTop: 2,
});

const ActionGroup = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(0.75),
  [theme.breakpoints.up("md")]: {
    justifyContent: "flex-end",
  },
}));

const ActionLink = styled(Link, forwardAllBut("primary"))(({ theme, primary }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  padding: theme.spacing(0.65, 1.15),
  borderRadius: 10,
  fontSize: "0.8125rem",
  fontWeight: 700,
  textDecoration: "none",
  border: `1px solid ${primary ? theme.vars.palette.surface.teal.accent : theme.vars.palette.divider}`,
  backgroundColor: primary
    ? theme.vars.palette.surface.teal.accent
    : theme.vars.palette.background.paper,
  color: primary ? COLORS.common.white : theme.vars.palette.text.primary,
  transition: "transform 160ms ease, opacity 160ms ease",
  "& svg": { fontSize: 15 },
  "&:hover": {
    transform: "translateY(-1px)",
    opacity: 0.92,
  },
}));

const BottomGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(2),
  marginTop: theme.spacing(3),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
}));

const NoteBox = styled("div", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.amber;
  return {
    padding: theme.spacing(2.25),
    borderRadius: 16,
    border: `1px solid ${palette.border}`,
    backgroundColor: palette.bg,
  };
});

const NoteHeading = styled("h3", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.amber;
  return {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.85),
    margin: 0,
    fontSize: "0.95rem",
    fontWeight: 800,
    color: palette.accent,
    "& svg": { fontSize: 20 },
  };
});

const NoteList = styled("ul")(({ theme }) => ({
  margin: theme.spacing(1.25, 0, 0),
  paddingLeft: theme.spacing(2.25),
  display: "grid",
  gap: theme.spacing(0.75),
  fontSize: "0.875rem",
  lineHeight: 1.55,
  color: theme.vars.palette.text.primary,
}));

const AmenitiesSection = styled("section")(({ theme }) => ({
  marginTop: theme.spacing(3.5),
  paddingTop: theme.spacing(3),
  borderTop: `1px solid ${theme.vars.palette.divider}`,
  contentVisibility: "auto",
  containIntrinsicSize: "480px",
}));

const SectionTitle = styled("h2")(({ theme }) => ({
  margin: 0,
  fontSize: "1.2rem",
  fontWeight: 800,
  color: theme.vars.palette.text.primary,
}));

const SectionSub = styled("p")(({ theme }) => ({
  margin: theme.spacing(0.5, 0, 0),
  fontSize: "0.875rem",
  color: theme.vars.palette.text.secondary,
}));

const AmenitiesGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(2),
  marginTop: theme.spacing(2.25),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
}));

const AmenityCard = styled("div")(({ theme }) => ({
  padding: theme.spacing(2.25),
  borderRadius: 16,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  transition: "transform 180ms ease, border-color 180ms ease",
  "&:hover": {
    transform: "translateY(-2px)",
    borderColor: theme.vars.palette.surface.teal.border,
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover": { transform: "none" },
  },
}));

const AmenityHead = styled("h3")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.9),
  margin: 0,
  fontSize: "0.975rem",
  fontWeight: 800,
  color: theme.vars.palette.surface.teal.accent,
  "& svg": { fontSize: 21 },
}));

const AmenityList = styled("ul")(({ theme }) => ({
  margin: theme.spacing(1.5, 0, 0),
  padding: 0,
  listStyle: "none",
  display: "grid",
  gap: theme.spacing(1.25),
}));

const AmenityItem = styled("li")(({ theme }) => ({
  paddingBottom: theme.spacing(1.1),
  borderBottom: `1px dashed ${theme.vars.palette.divider}`,
  "&:last-of-type": { paddingBottom: 0, borderBottom: "none" },
}));

const AmenityTitleRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(0.75),
}));

const AmenityName = styled("span")(({ theme }) => ({
  fontSize: "0.875rem",
  fontWeight: 700,
  color: theme.vars.palette.text.primary,
}));

const NearTag = styled("span")(({ theme }) => ({
  padding: "2px 8px",
  borderRadius: 999,
  fontSize: "0.72rem",
  fontWeight: 700,
  backgroundColor: theme.vars.palette.surface.sky.bg,
  color: theme.vars.palette.surface.sky.accent,
}));

const AmenityNote = styled("p")(({ theme }) => ({
  margin: theme.spacing(0.35, 0, 0),
  fontSize: "0.8125rem",
  lineHeight: 1.5,
  color: theme.vars.palette.text.secondary,
}));

const HelplineBar = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(1.25),
  marginTop: theme.spacing(2.25),
  padding: theme.spacing(2),
  borderRadius: 16,
  border: `1px solid ${theme.vars.palette.surface.teal.border}`,
  backgroundColor: theme.vars.palette.surface.teal.bg,
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
}));

const HelplineItem = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1.1),
  "& svg": {
    fontSize: 22,
    flexShrink: 0,
    marginTop: 2,
    color: theme.vars.palette.surface.teal.accent,
  },
}));

const HelplineNum = styled("span")(({ theme }) => ({
  display: "inline-block",
  marginRight: theme.spacing(0.75),
  padding: "1px 8px",
  borderRadius: 999,
  backgroundColor: theme.vars.palette.surface.teal.accent,
  color: COLORS.common.white,
  fontSize: "0.78rem",
  fontWeight: 800,
}));

const ClearBtn = styled("button")(({ theme }) => ({
  appearance: "none",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  padding: theme.spacing(0.45, 1),
  borderRadius: 999,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.secondary,
  fontFamily: "inherit",
  fontSize: "0.78rem",
  fontWeight: 700,
  "& svg": { fontSize: 15 },
}));

const STOP_WORDS = new Set([
  "junction",
  "jn",
  "central",
  "terminus",
  "terminal",
  "cantonment",
  "cantt",
  "city",
  "town",
  "road",
  "new",
  "old",
  "east",
  "west",
  "north",
  "south",
  "station",
]);

const buildDynamicCity = (stationCode) => {
  const curated = findCityGuideByStation(stationCode);
  if (curated) return curated;

  const fullName = getStationName(stationCode);
  const words = fullName
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
  const cityWord = words[0] || fullName.split(/\s+/)[0]?.toLowerCase() || "";
  const cityLabel = cityWord
    ? cityWord.charAt(0).toUpperCase() + cityWord.slice(1)
    : fullName;

  const list = [{ code: stationCode, name: fullName }];

  return {
    id: `custom-${stationCode.toLowerCase()}`,
    name: cityLabel,
    state: "Indian Railways",
    zone: "Multi-Station Lookup",
    hubCode: stationCode,
    tagline: `Stations serving the ${cityLabel} rail area.`,
    summary: `Showing stations matched around ${fullName} (${stationCode}). Pick any destination below to rank these stations by today's live direct trains.`,
    airport: null,
    localTransit: null,
    peakHours: null,
    popularDestinations: [
      { code: "NDLS", label: "New Delhi" },
      { code: "CSMT", label: "Mumbai" },
      { code: "HWH", label: "Kolkata" },
      { code: "SBC", label: "Bengaluru" },
    ],
    stations: list.map((st, idx) => ({
      code: st.code,
      name: st.name,
      type: idx === 0 ? "Primary Station" : "Area Station",
      platforms: null,
      trainsPerDay: null,
      originating: 0,
      distanceKm: 0,
      direction: "",
      metro: "",
      facilities: ["Live Station Board", "IRCTC Booking"],
      bestFor: "",
      majorRoutes: "",
    })),
    mixUps: [],
    travelTips: [
      "Always verify the exact 3–4 letter station code printed on your IRCTC ticket before leaving for the station.",
    ],
  };
};

export default function CityGuideView() {
  const { config, apiRoutes, buildApiUrl } = useAppContext();
  const [city, setCity] = useState(CITY_GUIDES[0]);
  const [highlightedCode, setHighlightedCode] = useState("");
  const [cityInput, setCityInput] = useState("NDLS");
  const [destInput, setDestInput] = useState("");
  const [activeDest, setActiveDest] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [liveByStation, setLiveByStation] = useState(null);
  const [failedCount, setFailedCount] = useState(0);
  const reqRef = useRef(0);

  // Read ?city=<id> or ?station=<code> when linked from Station Explorer.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cityParam = params.get("city");
    const stationParam = normalizeStationCode(params.get("station"));

    const byId = findCityGuideById(cityParam);
    const byStation = isValidStationCode(stationParam)
      ? buildDynamicCity(fixStationCode(stationParam))
      : null;

    const target = byId ?? byStation;
    if (!target) return;

    Promise.resolve().then(() => {
      setCity(target);
      setCityInput(isValidStationCode(stationParam) ? fixStationCode(stationParam) : target.hubCode);
      if (isValidStationCode(stationParam)) {
        setHighlightedCode(fixStationCode(stationParam));
      }
    });
  }, []);

  const selectHub = (hub) => {
    reqRef.current += 1;
    setCity(hub);
    setCityInput(hub?.hubCode ?? "");
    setHighlightedCode("");
    setFilterType("all");
    setActiveDest("");
    setDestInput("");
    setLiveByStation(null);
    setFailedCount(0);
    setError("");
    setLoading(false);
  };

  const runLiveRank = async (targetCity, destCodeRaw) => {
    const destCode = fixStationCode(normalizeStationCode(destCodeRaw));
    if (!isValidStationCode(destCode)) {
      setError("Pick a valid destination station to rank live direct trains.");
      return;
    }

    const reqId = ++reqRef.current;
    setLoading(true);
    setError("");
    setActiveDest(destCode);
    setDestInput(destCode);
    setFailedCount(0);

    const date = todayIso();
    const codes = (targetCity?.stations ?? []).map((st) => st?.code).filter(Boolean);
    const map = new Map();
    let failed = 0;

    // Query live schedules sequentially so we stay gentle on rate limits.
    for (const fromCode of codes) {
      if (reqRef.current !== reqId) return;
      if (fromCode === destCode) continue;
      try {
        const url = buildApiUrl(apiRoutes?.availability, {
          from: fromCode,
          to: destCode,
          date,
          quota: config?.defaultQuota,
        });
        const res = await apiFetch(url, { cache: "no-store" });
        const body = await res.json().catch(() => null);
        if (!res.ok) {
          failed += 1;
          continue;
        }
        const trains = Array.isArray(body?.data) ? body.data : [];
        for (const train of trains) {
          const code = train?.from?.code || fromCode;
          const prev = map.get(code) ?? { count: 0, fastest: Infinity, seen: new Set() };
          const key = `${train?.trainNumber ?? ""}-${train?.from?.time ?? ""}`;
          if (prev.seen.has(key)) continue;
          prev.seen.add(key);
          prev.count += 1;
          if (Number.isFinite(train?.durationMinutes) && train.durationMinutes > 0) {
            prev.fastest = Math.min(prev.fastest, train.durationMinutes);
          }
          map.set(code, prev);
        }
      } catch {
        failed += 1;
      }
    }

    if (reqRef.current !== reqId) return;
    setLiveByStation(map);
    setFailedCount(failed);
    setLoading(false);
    if (failed === codes.length && codes.length > 0) {
      setError("Live destination ranking is temporarily unavailable (rate limit or network). Curated station guide is still shown below.");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const fromCode = fixStationCode(normalizeStationCode(cityInput));
    const destCode = fixStationCode(normalizeStationCode(destInput));

    if (!isValidStationCode(fromCode)) {
      setError(TEXT.cards.cityGuide.needStation);
      return;
    }

    const nextCity = buildDynamicCity(fromCode);
    setCity(nextCity);
    setHighlightedCode(fromCode);
    setFilterType("all");
    setError("");

    if (destInput.trim()) {
      if (!isValidStationCode(destCode)) {
        setError("Enter a valid destination station code.");
        return;
      }
      runLiveRank(nextCity, destCode);
    } else {
      setActiveDest("");
      setLiveByStation(null);
    }
  };

  const totalTrains = useMemo(
    () => (city?.stations ?? []).reduce((sum, st) => sum + (st?.trainsPerDay ?? 0), 0),
    [city],
  );
  const totalOriginating = useMemo(
    () => (city?.stations ?? []).reduce((sum, st) => sum + (st?.originating ?? 0), 0),
    [city],
  );
  const maxDaily = useMemo(
    () => Math.max(1, ...(city?.stations ?? []).map((st) => st?.trainsPerDay ?? 0)),
    [city],
  );

  const displayedStations = useMemo(() => {
    const base = (city?.stations ?? []).map((station) => {
      const live = liveByStation?.get(station?.code);
      return {
        station,
        count: live?.count ?? 0,
        fastest: Number.isFinite(live?.fastest) ? live.fastest : null,
      };
    });

    const filtered = base.filter(({ station }) => {
      if (filterType === "terminus") return /terminus/i.test(station?.type ?? "");
      if (filterType === "junction") return /junction/i.test(station?.type ?? "");
      if (filterType === "originating") return (station?.originating ?? 0) >= 30;
      return true;
    });

    if (activeDest && liveByStation) {
      return [...filtered].sort(
        (a, b) =>
          (b?.count ?? 0) - (a?.count ?? 0) ||
          (b?.station?.trainsPerDay ?? 0) - (a?.station?.trainsPerDay ?? 0),
      );
    }
    return filtered;
  }, [city, liveByStation, filterType, activeDest]);

  const topMatch =
    activeDest && !loading && displayedStations?.[0]?.count > 0 ? displayedStations[0] : null;
  const destName = activeDest ? getStationName(activeDest) : "";
  const extras = CITY_EXTRAS[city?.id] ?? null;

  return (
    <Card
      id={SECTION.cityGuide}
      tone={COLORS.cardTones.cityGuide}
      title="Indian Railway City Guide"
      description="Explore every major station in India's multi-terminal cities — platforms, metro & airport links, bus stands, temples, malls, city areas, and live direct train ranking."
    >
      <HubGallery role="tablist" aria-label="Major Indian railway city hubs">
        {CITY_GUIDES.map((hub) => {
          const isSelected = hub?.id === city?.id;
          return (
            <HubCard
              key={hub?.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              active={isSelected}
              onClick={() => selectHub(hub)}
            >
              <HubCardArt>
                <CityLandmarkArt cityId={hub?.id} animateTrain={false} />
              </HubCardArt>
              <HubCardBody>
                <div>
                  <HubCardName>{hub?.name}</HubCardName>
                  <HubCardSub>{hub?.stations?.length ?? 0} stations</HubCardSub>
                </div>
                <HubCodeTag active={isSelected}>{hub?.hubCode}</HubCodeTag>
              </HubCardBody>
            </HubCard>
          );
        })}
      </HubGallery>

      <Form onSubmit={handleSubmit}>
        <StationInput
          label="Search any city or station"
          value={cityInput}
          onChange={setCityInput}
          placeholder="e.g. New Delhi (NDLS), Mumbai, Kanpur"
          showSearchIcon
        />
        <StationInput
          label="Rank by direct trains to (optional)"
          value={destInput}
          onChange={setDestInput}
          placeholder="e.g. Mumbai (MMCT), Patna (PNBE)"
          showSearchIcon
        />
        <PrimaryButton tone={COLORS.cardTones.cityGuide} inlineFrom="md" disabled={loading}>
          {loading ? "Ranking…" : "Explore city"}
        </PrimaryButton>
      </Form>

      <ErrorMessage>{error}</ErrorMessage>

      {city ? (
        <>
          <HeroBanner key={city?.id}>
            <HeroLayout>
              <div>
                <HeroTop>
                  <HeroTitleGroup>
                    <HeroIconBadge aria-hidden="true">
                      <LocationCityOutlinedIcon />
                    </HeroIconBadge>
                    <div>
                      <HeroHeading>{city?.name} Railway Guide</HeroHeading>
                      <HeroBadges>
                        {city?.state ? <HeroTag>{city.state}</HeroTag> : null}
                        {city?.zone ? (
                          <HeroTag>
                            <HubOutlinedIcon sx={{ fontSize: 14 }} /> {city.zone}
                          </HeroTag>
                        ) : null}
                        <HeroTag>Main Hub: {city?.hubCode}</HeroTag>
                      </HeroBadges>
                    </div>
                  </HeroTitleGroup>
                </HeroTop>

                {city?.summary ? <HeroSummary>{city.summary}</HeroSummary> : null}

                <StatGrid>
                  <StatTile>
                    <StatValue>{city?.stations?.length ?? 0}</StatValue>
                    <StatLabel>Long-distance stations</StatLabel>
                  </StatTile>
                  <StatTile>
                    <StatValue>{totalTrains > 0 ? `${totalTrains}+` : "Live"}</StatValue>
                    <StatLabel>Combined trains / day</StatLabel>
                  </StatTile>
                  <StatTile>
                    <StatValue>{totalOriginating > 0 ? `${totalOriginating}+` : "—"}</StatValue>
                    <StatLabel>Originating trains</StatLabel>
                  </StatTile>
                  <StatTile>
                    <StatValue>{city?.hubCode}</StatValue>
                    <StatLabel>Primary city terminal</StatLabel>
                  </StatTile>
                </StatGrid>
              </div>

              <HeroArtCard>
                <CityLandmarkArt cityId={city?.id} animateTrain />
                <HeroArtCaption>
                  {CITY_LANDMARK_LABELS[city?.id] ?? `${city?.name} Railway Hub`}
                </HeroArtCaption>
              </HeroArtCard>
            </HeroLayout>
          </HeroBanner>

          {city?.airport || city?.localTransit || city?.peakHours ? (
            <ConnectivityGrid>
              {city?.airport ? (
                <InfoCard>
                  <InfoCardHead>
                    <FlightTakeoffOutlinedIcon aria-hidden="true" />
                    <span>
                      Airport Transfer ({city.airport.code})
                    </span>
                  </InfoCardHead>
                  <InfoCardBody>
                    <strong>{city.airport.name}:</strong> {city.airport.transferTip}
                  </InfoCardBody>
                </InfoCard>
              ) : null}

              {city?.localTransit ? (
                <InfoCard>
                  <InfoCardHead>
                    <SubwayOutlinedIcon aria-hidden="true" />
                    <span>Metro &amp; Local Rail</span>
                  </InfoCardHead>
                  <InfoCardBody>{city.localTransit}</InfoCardBody>
                </InfoCard>
              ) : null}

              {city?.peakHours ? (
                <InfoCard>
                  <InfoCardHead>
                    <AccessTimeOutlinedIcon aria-hidden="true" />
                    <span>Peak Traffic &amp; Buffer</span>
                  </InfoCardHead>
                  <InfoCardBody>{city.peakHours}</InfoCardBody>
                </InfoCard>
              ) : null}
            </ConnectivityGrid>
          ) : null}

          {city?.popularDestinations?.length > 0 ? (
            <QuickRankBar>
              <QuickRankLabel>Rank by live direct trains to:</QuickRankLabel>
              {city.popularDestinations.map((dest) => (
                <DestChip
                  key={dest?.code}
                  type="button"
                  active={activeDest === dest?.code}
                  onClick={() => runLiveRank(city, dest?.code)}
                  disabled={loading}
                >
                  <span>{dest?.label}</span>
                  <span>({dest?.code})</span>
                </DestChip>
              ))}
              {activeDest ? (
                <ClearBtn
                  type="button"
                  onClick={() => {
                    setActiveDest("");
                    setDestInput("");
                    setLiveByStation(null);
                    setError("");
                  }}
                >
                  <span>Clear rank</span>
                  <CloseIcon />
                </ClearBtn>
              ) : null}
            </QuickRankBar>
          ) : null}

          {loading ? (
            <TrainLoader
              message={`Checking live direct trains from all ${city?.name} stations to ${destName} (${activeDest})…`}
            />
          ) : null}

          {topMatch ? (
            <WinnerBanner>
              <EmojiEventsOutlinedIcon aria-hidden="true" />
              <span>
                <strong>
                  {topMatch?.station?.name} ({topMatch?.station?.code})
                </strong>{" "}
                is the best terminal in {city?.name} for {destName}:{" "}
                <strong>{topMatch?.count} direct {topMatch?.count === 1 ? "train" : "trains"}</strong>{" "}
                today
                {topMatch?.fastest ? `, fastest ${formatDuration(topMatch.fastest)}` : ""}.
                {failedCount > 0 ? " (Some stations could not be checked due to rate limits.)" : ""}
              </span>
            </WinnerBanner>
          ) : null}

          <FilterBar>
            <FilterGroup>
              {[
                { id: "all", label: `All stations (${city?.stations?.length ?? 0})` },
                { id: "terminus", label: "Terminus" },
                { id: "junction", label: "Junction" },
                { id: "originating", label: "Major Originating" },
              ].map((item) => (
                <FilterPill
                  key={item.id}
                  type="button"
                  active={filterType === item.id}
                  onClick={() => setFilterType(item.id)}
                >
                  {item.label}
                </FilterPill>
              ))}
            </FilterGroup>
          </FilterBar>

          <StationGrid>
            {displayedStations.map(({ station, count, fastest }, index) => {
              const isHighlighted =
                Boolean(highlightedCode) && station?.code === highlightedCode;
              const volumePct = station?.trainsPerDay
                ? Math.round((station.trainsPerDay / maxDaily) * 100)
                : 0;

              return (
                <StationCard
                  key={station?.code}
                  highlighted={isHighlighted}
                  delayMs={Math.min(index * 55, 320)}
                >
                  <div>
                    <StationHeader>
                      {activeDest && liveByStation ? (
                        <RankBadge top={index === 0 && count > 0}>{index + 1}</RankBadge>
                      ) : null}
                      <StationCode>{station?.code}</StationCode>
                      <StationName>{station?.name}</StationName>
                      {station?.type ? <TypePill>{station.type}</TypePill> : null}
                      {station?.direction ? <TypePill>{station.direction}</TypePill> : null}
                      {isHighlighted ? <HighlightPill>Selected Station</HighlightPill> : null}
                    </StationHeader>

                    <MetaRow>
                      {station?.platforms ? <span>{station.platforms} platforms</span> : null}
                      {station?.trainsPerDay ? (
                        <span>~{station.trainsPerDay} trains/day</span>
                      ) : null}
                      {station?.originating > 0 ? (
                        <span>{station.originating} trains start here</span>
                      ) : null}
                      {station?.distanceKm > 0 ? (
                        <span>
                          {station.distanceKm} km from {city?.hubCode}
                        </span>
                      ) : station?.code === city?.hubCode ? (
                        <span>Primary city hub</span>
                      ) : null}
                    </MetaRow>

                    {volumePct > 0 ? (
                      <VolumeTrack aria-hidden="true">
                        <VolumeFill pct={volumePct} />
                      </VolumeTrack>
                    ) : null}

                    {station?.metro ? (
                      <DetailLine>
                        <CommuteOutlinedIcon aria-hidden="true" />
                        <span>
                          <strong>Transit:</strong> {station.metro}
                        </span>
                      </DetailLine>
                    ) : null}

                    {station?.bestFor ? (
                      <DetailLine>
                        <DirectionsRailwayOutlinedIcon aria-hidden="true" />
                        <span>
                          <strong>Best for:</strong> {station.bestFor}
                        </span>
                      </DetailLine>
                    ) : null}

                    {station?.majorRoutes ? (
                      <DetailLine>
                        <LocationOnOutlinedIcon aria-hidden="true" />
                        <span>
                          <strong>Key routes:</strong> {station.majorRoutes}
                        </span>
                      </DetailLine>
                    ) : null}

                    {station?.facilities?.length > 0 ? (
                      <FacilityRow>
                        {station.facilities.map((item) => (
                          <FacilityChip key={item}>{item}</FacilityChip>
                        ))}
                      </FacilityRow>
                    ) : null}
                  </div>

                  <StationRight>
                    {activeDest && liveByStation ? (
                      <DirectScore>
                        <DirectNumber>{count}</DirectNumber>
                        <DirectNote>
                          direct {count === 1 ? "train" : "trains"} to {activeDest}
                        </DirectNote>
                        {fastest ? (
                          <DirectNote>fastest {formatDuration(fastest)}</DirectNote>
                        ) : null}
                      </DirectScore>
                    ) : null}

                    <ActionGroup>
                      <ActionLink
                        primary
                        href={`${PAGES.stationExplorer.path}?${config?.stationBoardQueryKey}=${encodeURIComponent(station?.code ?? "")}`}
                      >
                        <span>Live board</span>
                        <ArrowForwardIcon aria-hidden="true" />
                      </ActionLink>
                      <ActionLink href={PAGES.findTrain.path}>Find trains</ActionLink>
                      <ActionLink href={PAGES.availability.path}>Seats &amp; fares</ActionLink>
                    </ActionGroup>
                  </StationRight>
                </StationCard>
              );
            })}
          </StationGrid>

          {extras ? (
            <AmenitiesSection aria-labelledby="city-amenities-heading">
              <SectionTitle id="city-amenities-heading">
                Complete {city?.name} Traveller &amp; Area Guide
              </SectionTitle>
              <SectionSub>
                Bus terminals, famous temples &amp; heritage sites, malls &amp; markets, best neighbourhoods by railway station, and local food &amp; stay tips.
              </SectionSub>

              <AmenitiesGrid>
                {extras?.busStands?.length > 0 ? (
                  <AmenityCard>
                    <AmenityHead>
                      <DirectionsBusOutlinedIcon aria-hidden="true" />
                      <span>Major Bus Stands (ISBT &amp; Intercity)</span>
                    </AmenityHead>
                    <AmenityList>
                      {extras.busStands.map((bus) => (
                        <AmenityItem key={bus?.name}>
                          <AmenityTitleRow>
                            <AmenityName>{bus?.name}</AmenityName>
                            <NearTag>Near {bus?.near}</NearTag>
                          </AmenityTitleRow>
                          <AmenityNote>{bus?.routes}</AmenityNote>
                        </AmenityItem>
                      ))}
                    </AmenityList>
                  </AmenityCard>
                ) : null}

                {extras?.temples?.length > 0 ? (
                  <AmenityCard>
                    <AmenityHead>
                      <TempleHinduOutlinedIcon aria-hidden="true" />
                      <span>Famous Temples &amp; Spiritual Sites</span>
                    </AmenityHead>
                    <AmenityList>
                      {extras.temples.map((place) => (
                        <AmenityItem key={place?.name}>
                          <AmenityTitleRow>
                            <AmenityName>{place?.name}</AmenityName>
                            <NearTag>{place?.near}</NearTag>
                          </AmenityTitleRow>
                          <AmenityNote>{place?.note}</AmenityNote>
                        </AmenityItem>
                      ))}
                    </AmenityList>
                  </AmenityCard>
                ) : null}

                {extras?.mallsAndMarkets?.length > 0 ? (
                  <AmenityCard>
                    <AmenityHead>
                      <ShoppingBagOutlinedIcon aria-hidden="true" />
                      <span>Malls &amp; Popular Markets</span>
                    </AmenityHead>
                    <AmenityList>
                      {extras.mallsAndMarkets.map((shop) => (
                        <AmenityItem key={shop?.name}>
                          <AmenityTitleRow>
                            <AmenityName>{shop?.name}</AmenityName>
                            <NearTag>{shop?.near}</NearTag>
                          </AmenityTitleRow>
                          <AmenityNote>{shop?.note}</AmenityNote>
                        </AmenityItem>
                      ))}
                    </AmenityList>
                  </AmenityCard>
                ) : null}

                {extras?.areas?.length > 0 ? (
                  <AmenityCard>
                    <AmenityHead>
                      <MapOutlinedIcon aria-hidden="true" />
                      <span>City Areas &amp; Which Station to Pick</span>
                    </AmenityHead>
                    <AmenityList>
                      {extras.areas.map((zone) => (
                        <AmenityItem key={zone?.area}>
                          <AmenityTitleRow>
                            <AmenityName>{zone?.area}</AmenityName>
                            <NearTag>Use {zone?.bestStation}</NearTag>
                          </AmenityTitleRow>
                          <AmenityNote>{zone?.note}</AmenityNote>
                        </AmenityItem>
                      ))}
                    </AmenityList>
                  </AmenityCard>
                ) : null}
              </AmenitiesGrid>

              {extras?.foodAndStay ? (
                <AmenityCard sx={{ mt: 2 }}>
                  <AmenityHead>
                    <RestaurantOutlinedIcon aria-hidden="true" />
                    <span>Local Food &amp; Recommended Stay Areas</span>
                  </AmenityHead>
                  <AmenityNote sx={{ mt: 1, fontSize: "0.875rem" }}>
                    {extras.foodAndStay}
                  </AmenityNote>
                </AmenityCard>
              ) : null}

              <HelplineBar aria-label="Indian Railways passenger helplines">
                {RAILWAY_HELPLINES.map((help) => (
                  <HelplineItem key={help?.number}>
                    <SupportAgentOutlinedIcon aria-hidden="true" />
                    <div>
                      <div>
                        <HelplineNum>{help?.number}</HelplineNum>
                        <AmenityName>{help?.label}</AmenityName>
                      </div>
                      <AmenityNote>{help?.detail}</AmenityNote>
                    </div>
                  </HelplineItem>
                ))}
              </HelplineBar>
            </AmenitiesSection>
          ) : null}

          {city?.mixUps?.length > 0 || city?.travelTips?.length > 0 ? (
            <BottomGrid>
              {city?.mixUps?.length > 0 ? (
                <NoteBox tone="teal">
                  <NoteHeading tone="teal">
                    <WarningAmberRoundedIcon aria-hidden="true" />
                    <span>Common station mix-ups in {city?.name}</span>
                  </NoteHeading>
                  <NoteList>
                    {city.mixUps.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </NoteList>
                </NoteBox>
              ) : null}

              {city?.travelTips?.length > 0 ? (
                <NoteBox tone="teal">
                  <NoteHeading tone="teal">
                    <TipsAndUpdatesOutlinedIcon aria-hidden="true" />
                    <span>Smart local tips for {city?.name}</span>
                  </NoteHeading>
                  <NoteList>
                    {city.travelTips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </NoteList>
                </NoteBox>
              ) : null}
            </BottomGrid>
          ) : null}
        </>
      ) : null}
    </Card>
  );
}
