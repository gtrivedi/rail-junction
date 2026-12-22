"use client";

import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";
import { forwardAllBut } from "./ui.styles";

export const AffiliateSection = styled("section", forwardAllBut("tone"))(
  ({ theme, tone = "indigo" }) => {
    const surface = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
    return {
      position: "relative",
      overflow: "hidden",
      marginTop: theme.spacing(3.5),
      padding: theme.spacing(2.5),
      borderRadius: 20,
      border: `1.5px solid ${surface.border}`,
      borderTop: `4px solid ${surface.accent}`,
      background: `linear-gradient(135deg, ${surface.bg} 0%, ${theme.vars.palette.background.paper} 100%)`,
      boxShadow: "0 10px 28px -18px rgba(15, 23, 42, 0.28)",
      [theme.breakpoints.up("md")]: {
        padding: theme.spacing(3),
      },
    };
  },
);

export const HeaderRow = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(2),
}));

export const Heading = styled(Typography)(({ theme }) => ({
  fontSize: "1.08rem",
  fontWeight: 800,
  letterSpacing: "-0.01em",
  color: theme.vars.palette.text.primary,
}));

export const PartnerTag = styled("span", forwardAllBut("tone"))(
  ({ theme, tone = "indigo" }) => {
    const surface = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
    return {
      display: "inline-flex",
      alignItems: "center",
      gap: theme.spacing(0.5),
      padding: theme.spacing(0.35, 1),
      borderRadius: 999,
      backgroundColor: surface.accent,
      color: COLORS.common.white,
      fontSize: "0.72rem",
      fontWeight: 800,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
    };
  },
);

export const CardGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(1.75),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  },
}));

export const PartnerCard = styled("a", forwardAllBut("tone"))(
  ({ theme, tone = "indigo" }) => {
    const surface = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
    const cta = COLORS.ctaGradients[tone] ?? COLORS.ctaGradients.indigo;
    const gradient = `linear-gradient(135deg, ${cta.start} 0%, ${cta.end} 100%)`;
    return {
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      gap: theme.spacing(1.25),
      padding: theme.spacing(2),
      borderRadius: 16,
      border: `1px solid ${surface.border}`,
      backgroundColor: theme.vars.palette.background.paper,
      textDecoration: "none",
      boxShadow: "0 4px 14px -10px rgba(15, 23, 42, 0.22)",
      transition: "transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
      "&:hover": {
        transform: "translateY(-3px)",
        borderColor: surface.accent,
        boxShadow: "0 14px 26px -14px rgba(15, 23, 42, 0.32)",
      },
      "&:hover .rj-aff-cta": {
        backgroundColor: cta.start,
        backgroundImage: gradient,
        borderColor: "transparent",
        color: COLORS.common.white,
        boxShadow: `0 8px 18px -8px ${cta.shadow}`,
      },
      "&:focus-visible": {
        outline: `2px solid ${surface.accent}`,
        outlineOffset: 2,
      },
      "@media (prefers-reduced-motion: reduce)": {
        transition: "none",
        "&:hover": { transform: "none" },
      },
    };
  },
);

export const CardTopRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1),
  marginBottom: theme.spacing(1),
}));

export const IconBadge = styled("span", forwardAllBut("tone"))(
  ({ theme, tone = "indigo" }) => {
    const surface = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
    return {
      display: "inline-grid",
      placeItems: "center",
      width: 36,
      height: 36,
      borderRadius: 10,
      backgroundColor: surface.bg,
      border: `1px solid ${surface.border}`,
      color: surface.accent,
      "& svg": { fontSize: 20 },
    };
  },
);

export const BadgePill = styled("span", forwardAllBut("tone"))(
  ({ theme, tone = "indigo" }) => {
    const surface = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
    return {
      padding: theme.spacing(0.2, 0.75),
      borderRadius: 999,
      backgroundColor: surface.bg,
      border: `1px solid ${surface.border}`,
      color: surface.accent,
      fontSize: "0.7rem",
      fontWeight: 700,
    };
  },
);

export const CategoryLabel = styled("span", forwardAllBut("tone"))(
  ({ theme, tone = "indigo" }) => {
    const surface = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
    return {
      fontSize: "0.72rem",
      fontWeight: 800,
      textTransform: "uppercase",
      letterSpacing: "0.05em",
      color: surface.accent,
    };
  },
);

export const CardTitle = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(0.35),
  fontSize: "0.975rem",
  fontWeight: 800,
  color: theme.vars.palette.text.primary,
  lineHeight: 1.35,
}));

export const CardDesc = styled("p")(({ theme }) => ({
  margin: theme.spacing(0.5, 0, 0),
  fontSize: "0.825rem",
  lineHeight: 1.5,
  color: theme.vars.palette.text.secondary,
}));

export const CtaPill = styled("span", forwardAllBut("tone"))(
  ({ theme, tone = "indigo" }) => {
    const cta = COLORS.ctaGradients[tone] ?? COLORS.ctaGradients.indigo;
    return {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing(0.6),
      width: "100%",
      padding: theme.spacing(0.75, 1.25),
      borderRadius: 10,
      backgroundColor: "transparent",
      border: `1.5px solid ${cta.border}`,
      fontSize: "0.825rem",
      fontWeight: 700,
      color: cta.text,
      transition: "background-color 180ms ease, color 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
      "& svg": { fontSize: 15 },
    };
  },
);

export const Disclosure = styled("p")(({ theme }) => ({
  margin: theme.spacing(1.75, 0, 0),
  fontSize: "0.75rem",
  lineHeight: 1.5,
  color: theme.vars.palette.text.secondary,
}));
