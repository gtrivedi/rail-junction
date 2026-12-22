"use client";

import Button from "@mui/material/Button";
import FormLabel from "@mui/material/FormLabel";
import { styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";

// Shared styled() option helper to stop custom styling props from leaking onto DOM nodes.
export const forwardAllBut = (...names) => ({
  shouldForwardProp: (prop) => !names.includes(prop),
});

export const FieldLabel = styled(FormLabel)(({ theme }) => ({
  display: "block",
  marginBottom: theme.spacing(0.5),
  fontSize: "0.8125rem",
  fontWeight: 500,
  color: theme.vars.palette.text.secondary,
  "&.Mui-focused": { color: theme.vars.palette.text.secondary },
}));

export const FieldBox = styled("div")({ minWidth: 0 });

// Standard CTA pattern across Rail Junction:
// Default: transparent background + 2px themed border + themed text.
// Hover: fills smoothly with the section/page's theme gradient + crisp white text + soft lift.
export const StyledPrimaryButton = styled(Button, forwardAllBut("inlineFrom", "tone"))(
  ({ theme, inlineFrom, tone = "indigo" }) => {
    const cta = COLORS.ctaGradients[tone] ?? COLORS.ctaGradients.indigo;
    const gradient = `linear-gradient(135deg, ${cta.start} 0%, ${cta.end} 100%)`;
    return {
      position: "relative",
      overflow: "hidden",
      width: "100%",
      padding: theme.spacing(1.35, 2.5),
      borderRadius: 12,
      border: `2px solid ${cta.border}`,
      backgroundColor: "transparent",
      backgroundImage: "none",
      color: cta.text,
      fontSize: "0.9375rem",
      fontWeight: 700,
      letterSpacing: "0.01em",
      textTransform: "none",
      boxShadow: "none",
      transition:
        "transform 200ms ease, box-shadow 200ms ease, color 200ms ease, border-color 200ms ease, background-color 200ms ease",
      "&::after": {
        content: '""',
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        width: "45%",
        background: "linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.32), transparent)",
        transform: "translateX(-130%)",
        pointerEvents: "none",
      },
      "& .MuiButton-endIcon": { transition: "transform 200ms ease" },
      "&:hover": {
        backgroundColor: cta.start,
        backgroundImage: gradient,
        borderColor: "transparent",
        color: COLORS.common.white,
        boxShadow: `0 10px 22px -8px ${cta.shadow}`,
        transform: "translateY(-2px)",
      },
      "&:hover::after": { transform: "translateX(270%)", transition: "transform 650ms ease" },
      "&:hover .MuiButton-endIcon": { transform: "translateX(4px)" },
      "&:active": { transform: "translateY(0)", filter: "brightness(0.96)" },
      "&.Mui-focusVisible": {
        outline: `3px solid ${cta.border}`,
        outlineOffset: 2,
      },
      "&.Mui-disabled": {
        backgroundColor: "transparent",
        backgroundImage: "none",
        borderColor: theme.vars.palette.divider,
        color: theme.vars.palette.text.disabled,
        boxShadow: "none",
        opacity: 0.65,
      },
      "@media (prefers-reduced-motion: reduce)": {
        transition: "none",
        "&:hover": { transform: "none" },
        "&:hover::after": { transition: "none" },
      },
      ...(inlineFrom && {
        [theme.breakpoints.up(inlineFrom)]: {
          width: "auto",
          minWidth: 196,
          height: 42,
          paddingBlock: 0,
          paddingInline: theme.spacing(2.75),
          whiteSpace: "nowrap",
        },
      }),
    };
  },
);
