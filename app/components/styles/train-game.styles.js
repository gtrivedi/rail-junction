"use client";

import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";

export const Page = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(3),
  paddingBottom: theme.spacing(5),
  [theme.breakpoints.up("lg")]: {
    paddingTop: theme.spacing(4.5),
    paddingBottom: theme.spacing(6),
  },
}));

export const HeroBand = styled("section")(({ theme }) => ({
  padding: theme.spacing(2.5),
  marginBottom: theme.spacing(3),
  borderRadius: 20,
  border: `1px solid ${theme.vars.palette.surface.violet.border}`,
  backgroundColor: theme.vars.palette.surface.violet.bg,
  [theme.breakpoints.up("md")]: {
    padding: theme.spacing(3.25),
  },
}));

export const HeroRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(2),
}));

export const HeroTitle = styled("h1")(({ theme }) => ({
  margin: 0,
  fontSize: "1.65rem",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  color: theme.vars.palette.text.primary,
  [theme.breakpoints.up("md")]: {
    fontSize: "2rem",
  },
}));

export const HeroSub = styled("p")(({ theme }) => ({
  margin: theme.spacing(0.75, 0, 0),
  maxWidth: 620,
  fontSize: "0.95rem",
  lineHeight: 1.55,
  color: theme.vars.palette.text.secondary,
}));

export const GameCard = styled("section")(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: 20,
  border: `1px solid ${theme.vars.palette.surface.violet.border}`,
  backgroundColor: theme.vars.palette.background.paper,
  boxShadow: "0 10px 28px -18px rgba(15, 23, 42, 0.25)",
  [theme.breakpoints.up("md")]: {
    padding: theme.spacing(3),
  },
}));

export const HudBar = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: theme.spacing(1.25),
  marginBottom: theme.spacing(2),
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  },
}));

export const HudStat = styled("div")(({ theme }) => ({
  padding: theme.spacing(1, 1.4),
  borderRadius: 12,
  border: `1px solid ${theme.vars.palette.surface.violet.border}`,
  backgroundColor: theme.vars.palette.surface.violet.bg,
}));

export const HudLabel = styled("div")(({ theme }) => ({
  fontSize: "0.7rem",
  fontWeight: 800,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: theme.vars.palette.surface.violet.accent,
}));

export const HudValue = styled("div")(({ theme }) => ({
  marginTop: 2,
  fontSize: "1.15rem",
  fontWeight: 800,
  color: theme.vars.palette.text.primary,
}));

export const CanvasWrap = styled("div")(({ theme }) => ({
  position: "relative",
  width: "100%",
  borderRadius: 16,
  overflow: "hidden",
  border: `1.5px solid ${theme.vars.palette.surface.violet.border}`,
  backgroundColor: "#0f172a",
  touchAction: "none",
  userSelect: "none",
}));

export const Overlay = styled("div")(({ theme }) => ({
  position: "absolute",
  inset: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1.5),
  padding: theme.spacing(2.5),
  backgroundColor: "rgba(15, 23, 42, 0.72)",
  backdropFilter: "blur(4px)",
  textAlign: "center",
  color: COLORS.common.white,
}));

export const ControlsRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1.25),
  marginTop: theme.spacing(2),
}));

export const LaneBtnGroup = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

export const ControlBtn = styled("button")(({ theme }) => {
  const cta = COLORS.ctaGradients.violet;
  const gradient = `linear-gradient(135deg, ${cta.start} 0%, ${cta.end} 100%)`;
  return {
    appearance: "none",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing(0.6),
    padding: theme.spacing(0.85, 1.45),
    borderRadius: 12,
    border: `1.5px solid ${cta.border}`,
    backgroundColor: "transparent",
    color: cta.text,
    fontSize: "0.875rem",
    fontWeight: 700,
    transition: "transform 160ms ease, color 160ms ease, border-color 160ms ease, box-shadow 160ms ease",
    "&:hover": {
      backgroundImage: gradient,
      borderColor: "transparent",
      color: COLORS.common.white,
      boxShadow: `0 8px 18px -8px ${cta.shadow}`,
      transform: "translateY(-1px)",
    },
    "&:active": {
      transform: "scale(0.97)",
    },
  };
});

export const PrimaryPlayBtn = styled("button")(({ theme }) => {
  const cta = COLORS.ctaGradients.violet;
  const gradient = `linear-gradient(135deg, ${cta.start} 0%, ${cta.end} 100%)`;
  return {
    appearance: "none",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing(0.75),
    padding: theme.spacing(1.05, 2.5),
    borderRadius: 12,
    border: `2px solid ${COLORS.common.white}`,
    backgroundColor: "transparent",
    color: COLORS.common.white,
    fontSize: "0.95rem",
    fontWeight: 800,
    transition: "transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease",
    "&:hover": {
      backgroundImage: gradient,
      borderColor: "transparent",
      boxShadow: `0 10px 22px -8px ${cta.shadow}`,
      transform: "translateY(-2px)",
    },
  };
});

export const HelpHint = styled("p")(({ theme }) => ({
  margin: 0,
  fontSize: "0.8125rem",
  color: theme.vars.palette.text.secondary,
}));
