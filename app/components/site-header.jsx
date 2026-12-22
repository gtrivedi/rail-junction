"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import CloseIcon from "@mui/icons-material/Close";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import DepartureBoardIcon from "@mui/icons-material/DepartureBoard";
import DirectionsTransitIcon from "@mui/icons-material/DirectionsTransit";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import PrivacyTipOutlinedIcon from "@mui/icons-material/PrivacyTipOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";
import { TEXT } from "@/lib/constants";
import { PAGES, TOOL_PAGES } from "@/lib/pages";
import { IndiaFlag, TrainLogoMark, forwardAllBut } from "./ui";

const Bar = styled("header")(({ theme }) => ({
  position: "sticky",
  top: 0,
  zIndex: theme.zIndex.appBar,
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: "rgba(255, 255, 255, 0.88)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
  ...theme.applyStyles("dark", {
    backgroundColor: "rgba(15, 23, 42, 0.86)",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.25)",
  }),
}));

const Inner = styled(Container)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(2),
  minHeight: 64,
  paddingTop: theme.spacing(0.75),
  paddingBottom: theme.spacing(0.75),
}));

const Brand = styled(Link)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.25),
  minWidth: 0,
  color: theme.vars.palette.text.primary,
  textDecoration: "none",
  borderRadius: 10,
  "& .rj-train-lamp": { transition: "fill 180ms ease, filter 180ms ease" },
  "& .rj-train-beam": { transition: "opacity 180ms ease" },
  "&:hover .rj-logo": { transform: "scale(1.04)" },
  "&:hover .rj-train-lamp": {
    fill: "#fef08a",
    filter: "drop-shadow(0 0 3px #fde047)",
  },
  "&:hover .rj-train-beam": { opacity: 0.42 },
  "&:focus-visible": { outline: `2px solid ${theme.vars.palette.primary.main}`, outlineOffset: 4 },
}));

const Logo = styled("span")(({ theme }) => ({
  display: "inline-grid",
  placeItems: "center",
  flexShrink: 0,
  color: theme.vars.palette.primary.main,
  transition: "transform 150ms ease",
}));

const Words = styled("span")({ display: "flex", flexDirection: "column", minWidth: 0 });

const NameRow = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.75),
}));

const Name = styled("span")({
  fontSize: "1.35rem",
  fontWeight: 900,
  letterSpacing: "-0.03em",
  lineHeight: 1.12,
});

const Accent = styled("span")({
  background: `linear-gradient(90deg, ${COLORS.brand.gradientStart} 0%, ${COLORS.brand.gradientMid} 52%, ${COLORS.brand.gradientEnd} 100%)`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
});

const SubLabel = styled("span")(({ theme }) => ({
  display: "none",
  fontSize: "0.75rem",
  fontWeight: 500,
  color: theme.vars.palette.text.secondary,
  lineHeight: 1.3,
  [theme.breakpoints.up("sm")]: { display: "block" },
}));

const Nav = styled("nav")(({ theme }) => ({
  display: "none",
  [theme.breakpoints.up("md")]: { display: "block" },
}));

const NavList = styled("ul")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  margin: 0,
  padding: 0,
  listStyle: "none",
}));

const NavLink = styled(Link, forwardAllBut("active", "iconColor", "tone"))(
  ({ theme, active, iconColor, tone }) => {
    const surface = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
    return {
      display: "inline-flex",
      alignItems: "center",
      gap: theme.spacing(0.75),
      padding: theme.spacing(0.875, 1.3),
      borderRadius: 10,
      fontSize: "0.875rem",
      fontWeight: active ? 700 : 600,
      textDecoration: "none",
      whiteSpace: "nowrap",
      color: active ? surface.accent : theme.vars.palette.text.primary,
      backgroundColor: active ? surface.bg : "transparent",
      boxShadow: active ? `inset 0 -2px 0 ${iconColor ?? surface.accent}` : "none",
      transition: "color 150ms ease, background-color 150ms ease, transform 150ms ease",
      "& svg": {
        fontSize: 18,
        color: iconColor ?? surface.accent,
        transition: "transform 150ms ease",
      },
      "&:hover": {
        color: surface.accent,
        backgroundColor: theme.vars.palette.action.hover,
        "& svg": { transform: "scale(1.1)" },
      },
      "&:focus-visible": {
        outline: `2px solid ${surface.accent}`,
        outlineOffset: 2,
      },
      "@media (prefers-reduced-motion: reduce)": {
        transition: "none",
        "& svg": { transition: "none" },
        "&:hover svg": { transform: "none" },
      },
    };
  },
);

const LivePill = styled("span")(({ theme }) => ({
  display: "none",
  alignItems: "center",
  gap: theme.spacing(0.75),
  padding: theme.spacing(0.5, 1.25),
  borderRadius: 999,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  backgroundColor: theme.vars.palette.surface.emerald.bg,
  color: theme.vars.palette.surface.emerald.accent,
  fontSize: "0.75rem",
  fontWeight: 700,
  whiteSpace: "nowrap",
  [theme.breakpoints.up("xl")]: { display: "inline-flex" },
}));

const LiveDot = styled("span")(({ theme }) => ({
  width: 7,
  height: 7,
  borderRadius: "50%",
  backgroundColor: theme.vars.palette.success.main,
}));

const MenuLink = styled(NavLink)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
  minHeight: 46,
  padding: theme.spacing(0, 1.5),
  fontSize: "0.9375rem",
}));

const MenuButton = styled(IconButton)(({ theme }) => ({
  width: 42,
  height: 42,
  flexShrink: 0,
  borderRadius: 10,
  border: `1px solid ${theme.vars.palette.divider}`,
  color: theme.vars.palette.text.primary,
  [theme.breakpoints.up("md")]: { display: "none" },
}));

const MenuPanel = styled("nav")(({ theme }) => ({
  width: "min(320px, 85vw)",
  padding: theme.spacing(1.5, 1.5, 3),
}));

const MenuHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(0, 0.5, 1.25, 1),
  marginBottom: theme.spacing(1),
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
  fontWeight: 700,
  color: theme.vars.palette.text.primary,
}));

const MenuList = styled("ul")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(0.5),
  margin: 0,
  padding: 0,
  listStyle: "none",
}));

const ICON_BY_PATH = {
  "/": HomeOutlinedIcon,
  [PAGES.findTrain.path]: SearchOutlinedIcon,
  [PAGES.availability.path]: ConfirmationNumberOutlinedIcon,
  [PAGES.pnr.path]: ReceiptLongOutlinedIcon,
  [PAGES.liveStatus.path]: DirectionsTransitIcon,
  [PAGES.stationExplorer.path]: DepartureBoardIcon,
  [PAGES?.cityGuide?.path ?? "/city-guide"]: LocationCityOutlinedIcon,
  [PAGES.coach.path]: ViewColumnOutlinedIcon,
  "/about-us": InfoOutlinedIcon,
  "/privacy-policy": PrivacyTipOutlinedIcon,
  "/contact-us": MailOutlineOutlinedIcon,
};

const COLOR_BY_PATH = {
  "/": COLORS.navIcons.home,
  [PAGES.findTrain.path]: COLORS.navIcons.findTrain,
  [PAGES.availability.path]: COLORS.navIcons.availability,
  [PAGES.pnr.path]: COLORS.navIcons.pnr,
  [PAGES.liveStatus.path]: COLORS.navIcons.liveStatus,
  [PAGES.stationExplorer.path]: COLORS.navIcons.stationExplorer,
  [PAGES?.cityGuide?.path ?? "/city-guide"]: COLORS.navIcons.cityGuide,
  [PAGES.coach.path]: COLORS.navIcons.coach,
  "/about-us": COLORS.navIcons.aboutUs,
  "/privacy-policy": COLORS.navIcons.privacyPolicy,
  "/contact-us": COLORS.navIcons.contactUs,
};

const MOBILE_INFO_LINKS = [
  { path: "/about-us", name: "About Us" },
  { path: "/privacy-policy", name: "Privacy Policy" },
  { path: "/contact-us", name: "Contact Us" },
];

const NAV_LINKS = [
  { path: "/", name: TEXT.nav.home },
  ...TOOL_PAGES.filter((page) => page.indexable).map(({ path, name }) => ({ path, name })),
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <Bar>
      <Inner maxWidth="xl">
        <Brand href="/" aria-label={`${TEXT.site.name} ${TEXT.nav.homeLabel}`}>
          <Logo className="rj-logo" aria-hidden="true">
            <TrainLogoMark size={36} />
          </Logo>
          <Words>
            <NameRow>
              <Name>
                {TEXT.site.lead} <Accent>{TEXT.site.accent}</Accent>
              </Name>
              <IndiaFlag />
            </NameRow>
            <SubLabel>Indian Railways Guide</SubLabel>
          </Words>
        </Brand>

        <Nav aria-label={TEXT.nav.main}>
          <NavList>
            {NAV_LINKS.map(({ path, name }) => {
              const Icon = ICON_BY_PATH[path];
              return (
                <li key={path}>
                  <NavLink
                    href={path}
                    active={pathname === path}
                    iconColor={COLORS.pageThemes[path]?.icon ?? COLOR_BY_PATH[path]}
                    tone={COLORS.pageThemes[path]?.tone ?? "indigo"}
                    aria-current={pathname === path ? "page" : undefined}
                  >
                    {Icon ? <Icon aria-hidden="true" /> : null}
                    <span>{name}</span>
                  </NavLink>
                </li>
              );
            })}
          </NavList>
        </Nav>

        <LivePill>
          <LiveDot aria-hidden="true" />
          <span>Live · Free</span>
        </LivePill>

        <MenuButton
          aria-label={TEXT.nav.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(true)}
        >
          <MenuIcon />
        </MenuButton>
      </Inner>

      <Drawer anchor="right" open={menuOpen} onClose={closeMenu}>
        <MenuPanel id="mobile-menu" aria-label={TEXT.nav.main}>
          <MenuHeader>
            <NameRow>
              <span>
                {TEXT.site.lead} <Accent>{TEXT.site.accent}</Accent>
              </span>
              <IndiaFlag />
            </NameRow>
            <IconButton
              aria-label={TEXT.nav.closeMenu}
              onClick={closeMenu}
              sx={{ width: 40, height: 40 }}
            >
              <CloseIcon />
            </IconButton>
          </MenuHeader>
          <MenuList>
            {[...NAV_LINKS, ...MOBILE_INFO_LINKS].map(({ path, name }) => {
              const Icon = ICON_BY_PATH[path];
              return (
                <li key={path}>
                  <MenuLink
                    href={path}
                    active={pathname === path}
                    iconColor={COLORS.pageThemes[path]?.icon ?? COLOR_BY_PATH[path]}
                    tone={COLORS.pageThemes[path]?.tone ?? "indigo"}
                    aria-current={pathname === path ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {Icon ? <Icon aria-hidden="true" /> : null}
                    <span>{name}</span>
                  </MenuLink>
                </li>
              );
            })}
          </MenuList>
        </MenuPanel>
      </Drawer>
    </Bar>
  );
}
