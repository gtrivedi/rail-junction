"use client";

import Link from "next/link";
import { styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";
import { forwardAllBut } from "./ui.styles";

export const Aside = styled("aside", forwardAllBut("collapsed"))(({ theme, collapsed }) => ({
  display: "none",
  [theme.breakpoints.up("lg")]: {
    display: "block",
    width: collapsed ? 68 : 236,
    flexShrink: 0,
    transition: "width 200ms ease",
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
  },
}));

export const StickyInner = styled("div")({
  position: "sticky",
  top: 84,
});

export const PanelCard = styled("nav")(({ theme }) => ({
  padding: theme.spacing(1.25),
  borderRadius: 16,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  boxShadow: `0 4px 16px ${COLORS.shadows.subtle}`,
}));

export const PanelTop = styled("div", forwardAllBut("collapsed"))(({ theme, collapsed }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: collapsed ? "center" : "space-between",
  gap: theme.spacing(1),
  padding: collapsed ? theme.spacing(0.25, 0, 1) : theme.spacing(0.25, 0.5, 1, 1),
  marginBottom: theme.spacing(0.75),
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
}));

export const PanelHeading = styled("span")(({ theme }) => ({
  fontSize: "0.9375rem",
  fontWeight: 800,
  color: theme.vars.palette.text.primary,
  whiteSpace: "nowrap",
}));

export const ToggleBtn = styled("button")(({ theme }) => ({
  appearance: "none",
  cursor: "pointer",
  display: "inline-grid",
  placeItems: "center",
  width: 32,
  height: 32,
  borderRadius: 8,
  border: "none",
  backgroundColor: "transparent",
  color: theme.vars.palette.text.secondary,
  transition: "background-color 150ms ease, color 150ms ease",
  "&:hover": {
    backgroundColor: theme.vars.palette.action.hover,
    color: theme.vars.palette.text.primary,
  },
  "&:focus-visible": {
    outline: `2px solid ${theme.vars.palette.primary.main}`,
    outlineOffset: 2,
  },
}));

export const GroupLabel = styled("div")(({ theme }) => ({
  padding: theme.spacing(0.5, 1, 0.5),
  fontSize: "0.68rem",
  fontWeight: 800,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: theme.vars.palette.text.secondary,
}));

export const List = styled("ul")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(0.35),
  margin: 0,
  padding: 0,
  listStyle: "none",
}));

export const SideLink = styled(Link, forwardAllBut("active", "tone", "collapsed"))(
  ({ theme, active, tone, collapsed }) => {
    const surface = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
    return {
      display: "flex",
      alignItems: "center",
      justifyContent: collapsed ? "center" : "flex-start",
      gap: theme.spacing(1.1),
      padding: collapsed ? theme.spacing(0.75) : theme.spacing(0.8, 1.15),
      borderRadius: 10,
      fontSize: "0.875rem",
      fontWeight: active ? 700 : 600,
      textDecoration: "none",
      color: active ? surface.accent : theme.vars.palette.text.primary,
      backgroundColor: active ? surface.bg : "transparent",
      border: `1px solid ${active ? surface.border : "transparent"}`,
      transition: "background-color 150ms ease, transform 150ms ease",
      "&:hover": {
        backgroundColor: active ? surface.bg : theme.vars.palette.action.hover,
        transform: collapsed ? "none" : "translateX(2px)",
      },
      "@media (prefers-reduced-motion: reduce)": {
        transition: "none",
        "&:hover": { transform: "none" },
      },
    };
  },
);

export const IconDot = styled("span", forwardAllBut("iconColor"))(({ iconColor }) => ({
  display: "inline-grid",
  placeItems: "center",
  width: 28,
  height: 28,
  borderRadius: 8,
  flexShrink: 0,
  backgroundColor: `${iconColor}18`,
  color: iconColor,
  "& svg": { fontSize: 17 },
}));

export const DividerLine = styled("div")(({ theme }) => ({
  height: 1,
  margin: theme.spacing(1.15, 0.25),
  backgroundColor: theme.vars.palette.divider,
}));

export const DesktopShell = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(3),
}));

export const MainColumn = styled("div")({
  flex: "1 1 0%",
  minWidth: 0,
});
