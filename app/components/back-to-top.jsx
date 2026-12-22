"use client";

import { useEffect, useState } from "react";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";
import { styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";
import { forwardAllBut } from "./ui";

const FloatButton = styled("button", forwardAllBut("visible"))(({ theme, visible }) => ({
  position: "fixed",
  right: 22,
  bottom: 24,
  zIndex: theme.zIndex.fab,
  appearance: "none",
  cursor: "pointer",
  display: "inline-grid",
  placeItems: "center",
  width: 48,
  height: 48,
  borderRadius: "50%",
  border: `2px solid ${COLORS.common.white}`,
  background: `linear-gradient(135deg, ${COLORS.brand.gradientStart} 0%, ${COLORS.brand.gradientEnd} 100%)`,
  color: COLORS.common.white,
  boxShadow: `0 10px 24px ${COLORS.shadows.primaryGlow}`,
  opacity: visible ? 1 : 0,
  transform: visible ? "translateY(0) scale(1)" : "translateY(14px) scale(0.88)",
  pointerEvents: visible ? "auto" : "none",
  transition: "opacity 200ms ease, transform 200ms ease, box-shadow 200ms ease",
  "& svg": { fontSize: 28 },
  "&:hover": {
    transform: "translateY(-3px) scale(1.05)",
    boxShadow: `0 14px 28px ${COLORS.shadows.primaryHover}`,
  },
  "&:focus-visible": {
    outline: `3px solid ${theme.vars.palette.primary.main}`,
    outlineOffset: 3,
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover": { transform: "none" },
  },
}));

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <FloatButton
      type="button"
      visible={visible}
      onClick={handleClick}
      aria-label="Back to top"
      title="Back to top"
    >
      <KeyboardArrowUpRoundedIcon aria-hidden="true" />
    </FloatButton>
  );
}
