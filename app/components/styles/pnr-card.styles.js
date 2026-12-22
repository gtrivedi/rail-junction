"use client";

import Link from "next/link";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { forwardAllBut } from "./ui.styles";

export const PnrFormRow = styled("form")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(1.5),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "minmax(0, 1fr) auto",
    alignItems: "end",
  },
}));

export const DigitHint = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginTop: theme.spacing(0.75),
  fontSize: "0.78rem",
  color: theme.vars.palette.text.secondary,
}));

export const TicketBox = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(2.5),
  padding: theme.spacing(2),
  border: `1px solid ${theme.vars.palette.surface.rose.border}`,
  borderRadius: 14,
  backgroundColor: theme.vars.palette.background.paper,
}));

export const TicketTop = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1),
}));

export const ChartBadge = styled("span", forwardAllBut("prepared"))(({ theme, prepared }) => ({
  display: "inline-flex",
  alignItems: "center",
  padding: theme.spacing(0.35, 1.1),
  borderRadius: 999,
  fontSize: "0.78rem",
  fontWeight: 700,
  backgroundColor: prepared
    ? theme.vars.palette.surface.emerald.bg
    : theme.vars.palette.surface.amber.bg,
  color: prepared
    ? theme.vars.palette.surface.emerald.accent
    : theme.vars.palette.surface.amber.accent,
  border: `1px solid ${
    prepared ? theme.vars.palette.surface.emerald.border : theme.vars.palette.surface.amber.border
  }`,
}));

export const MetaGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
  gap: theme.spacing(1.25),
  marginTop: theme.spacing(1.5),
  padding: theme.spacing(1.25, 1.5),
  borderRadius: 10,
  backgroundColor: theme.vars.palette.surface.rose.bg,
  border: `1px solid ${theme.vars.palette.surface.rose.border}`,
}));

export const MetaItem = styled("div")({});

export const MetaLabel = styled("div")(({ theme }) => ({
  fontSize: "0.72rem",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  color: theme.vars.palette.text.secondary,
}));

export const MetaValue = styled("div")(({ theme }) => ({
  marginTop: 2,
  fontSize: "0.875rem",
  fontWeight: 700,
  color: theme.vars.palette.text.primary,
}));

export const Detail = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(0.5),
  color: theme.vars.palette.text.secondary,
}));

export const PassengerTable = styled(TableContainer)(({ theme }) => ({
  marginTop: theme.spacing(2),
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: 10,
}));

export const HeadCell = styled(TableCell)(({ theme }) => ({
  padding: theme.spacing(1, 1.5),
  backgroundColor: theme.vars.palette.action.hover,
  color: theme.vars.palette.text.secondary,
  fontSize: "0.8125rem",
  fontWeight: 600,
}));

export const BodyCell = styled(TableCell)(({ theme }) => ({
  padding: theme.spacing(1, 1.5),
  fontSize: "0.9375rem",
  borderColor: theme.vars.palette.divider,
  "tr:last-of-type > &": { borderBottom: 0 },
}));

export const ActionLinks = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1),
  marginTop: theme.spacing(2),
}));

export const QuickToolLink = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.6),
  padding: theme.spacing(0.65, 1.25),
  borderRadius: 10,
  border: `1px solid ${theme.vars.palette.surface.rose.border}`,
  backgroundColor: theme.vars.palette.surface.rose.bg,
  color: theme.vars.palette.surface.rose.accent,
  fontSize: "0.8125rem",
  fontWeight: 700,
  textDecoration: "none",
  transition: "transform 140ms ease, background-color 140ms ease",
  "& svg": { fontSize: 16 },
  "&:hover": {
    transform: "translateY(-1px)",
    backgroundColor: theme.vars.palette.background.paper,
  },
}));

export const Unavailable = styled("p")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1),
  margin: theme.spacing(2, 0, 0),
  color: theme.vars.palette.text.secondary,
  fontSize: "0.875rem",
  lineHeight: 1.5,
  "& svg": { flexShrink: 0, marginTop: 1, fontSize: 18 },
}));
