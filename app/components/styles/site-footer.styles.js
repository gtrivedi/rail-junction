"use client";

import Link from "next/link";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

const SOCIAL_SIZE = 36;

export const Footer = styled("footer")(({ theme }) => ({
  "--footer-bg": "#0f172a",
  "--footer-heading": "#f8fafc",
  "--footer-text": "#cbd5e1",
  "--footer-muted": "#94a3b8",
  "--footer-accent": "#a5b4fc",
  "--footer-line": "#1e293b",
  "--footer-badge": "rgba(255, 255, 255, 0.08)",
  "--footer-icon": "#e2e8f0",
  "--footer-hover": "#4f46e5",
  marginTop: theme.spacing(2),
  borderTop: "1px solid var(--footer-line)",
  backgroundColor: "var(--footer-bg)",
}));

export const Inner = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(5),
  paddingBottom: theme.spacing(3),
  [theme.breakpoints.up("md")]: { paddingTop: theme.spacing(7) },
}));

export const Columns = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  paddingBottom: theme.spacing(5),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "minmax(0, 1.45fr) repeat(3, minmax(0, 1fr))",
    gap: theme.spacing(4),
  },
}));

export const BrandBlock = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  [theme.breakpoints.up("md")]: { alignItems: "flex-start", textAlign: "left" },
}));

export const Brand = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(1),
  margin: 0,
  fontSize: "1.375rem",
  fontWeight: 700,
  letterSpacing: "-0.01em",
  color: "var(--footer-heading)",
  textDecoration: "none",
  borderRadius: 8,
  "& .rj-train-lamp": { fill: "#0f172a", transition: "fill 180ms ease, filter 180ms ease" },
  "& .rj-train-beam": { transition: "opacity 180ms ease" },
  "&:hover .rj-train-lamp": {
    fill: "#fef08a",
    filter: "drop-shadow(0 0 4px #fde047)",
  },
  "&:hover .rj-train-beam": { opacity: 0.45 },
  "&:focus-visible": { outline: "2px solid var(--footer-accent)", outlineOffset: 4 },
}));

export const BrandIconWrap = styled("span")({
  display: "inline-flex",
  color: "var(--footer-accent)",
});

export const Accent = styled("span")({ color: "var(--footer-accent)" });

export const About = styled(Typography)(({ theme }) => ({
  maxWidth: 360,
  marginTop: theme.spacing(1.5),
  color: "var(--footer-text)",
  lineHeight: 1.6,
}));

export const Social = styled("ul")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1.5),
  margin: 0,
  marginTop: theme.spacing(3),
  padding: 0,
  listStyle: "none",
}));

export const SocialLink = styled("a")({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: SOCIAL_SIZE,
  height: SOCIAL_SIZE,
  borderRadius: "50%",
  backgroundColor: "var(--footer-badge)",
  color: "var(--footer-icon)",
  transition: "background-color 150ms ease, color 150ms ease, transform 150ms ease",
  "& svg": { fontSize: 18 },
  "&:hover": {
    backgroundColor: "var(--footer-hover)",
    color: "#ffffff",
    transform: "translateY(-2px)",
  },
  "&:focus-visible": { outline: "2px solid var(--footer-accent)", outlineOffset: 3 },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover": { transform: "none" },
  },
});

export const NavColumn = styled("nav")(({ theme }) => ({
  display: "none",
  [theme.breakpoints.up("md")]: { display: "block" },
}));

export const ColumnTitle = styled(Typography)({
  fontSize: "0.875rem",
  fontWeight: 700,
  lineHeight: 1.5,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: "var(--footer-heading)",
});

export const LinkList = styled("ul")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(0.25),
  margin: 0,
  marginTop: theme.spacing(1.5),
  padding: 0,
  listStyle: "none",
}));

export const FooterLink = styled(Link)({
  display: "inline-flex",
  alignItems: "center",
  minHeight: 28,
  color: "var(--footer-text)",
  fontSize: "0.9375rem",
  textDecoration: "none",
  transition: "color 150ms ease",
  "@media (pointer: coarse)": { minHeight: 44 },
  "&:hover": { color: "var(--footer-heading)", textDecoration: "underline" },
  "&:focus-visible": {
    outline: "2px solid var(--footer-accent)",
    outlineOffset: 2,
    borderRadius: 4,
  },
});

export const Bottom = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
  paddingTop: theme.spacing(3),
  borderTop: "1px solid var(--footer-line)",
  textAlign: "center",
  color: "var(--footer-muted)",
  [theme.breakpoints.up("md")]: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: theme.spacing(4),
    textAlign: "left",
  },
}));

export const Disclaimer = styled(Typography)({ maxWidth: 760, lineHeight: 1.6 });

export const Copyright = styled(Typography)({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  whiteSpace: "nowrap",
});
