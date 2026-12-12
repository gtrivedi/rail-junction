"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import TrainIcon from "@mui/icons-material/Train";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { TOOL_PAGES } from "@/lib/pages";

const Bar = styled("header")(({ theme }) => ({
  position: "sticky",
  top: 0,
  zIndex: theme.zIndex.appBar,
  borderBottom: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
}));

const Inner = styled(Container)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(3),
  minHeight: 64,
  paddingTop: theme.spacing(1),
  paddingBottom: theme.spacing(1),
}));

const Brand = styled(Link)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
  minWidth: 0,
  color: theme.vars.palette.text.primary,
  textDecoration: "none",
  borderRadius: 8,
  "&:focus-visible": { outline: `2px solid ${theme.vars.palette.primary.main}`, outlineOffset: 4 },
}));

// Same look as the favicon: a white engine on an indigo square.
const Logo = styled("span")({
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
  width: 40,
  height: 40,
  borderRadius: 10,
  color: "#fff",
  background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
  boxShadow: "0 2px 6px rgba(79, 70, 229, 0.35)",
});

const Words = styled("span")({ display: "flex", flexDirection: "column", minWidth: 0 });

const Name = styled("span")({
  fontSize: "1.375rem",
  fontWeight: 700,
  letterSpacing: "-0.02em",
  lineHeight: 1.2,
});

const Accent = styled("span")(({ theme }) => ({ color: theme.vars.palette.primary.main }));

// The subtext needs room, so it only shows on wide screens.
const Tagline = styled("span")(({ theme }) => ({
  display: "none",
  maxWidth: 480,
  color: theme.vars.palette.text.secondary,
  fontSize: "0.875rem",
  lineHeight: 1.4,
  [theme.breakpoints.up("lg")]: { display: "block" },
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

// The current page has a light indigo tint and an indigo underline bar. Hover tints the link.
const NavLink = styled(Link, { shouldForwardProp: (prop) => prop !== "active" })(
  ({ theme, active }) => ({
    display: "block",
    padding: theme.spacing(1, 1.5),
    borderRadius: 8,
    fontSize: "0.9375rem",
    fontWeight: active ? 600 : 500,
    textDecoration: "none",
    whiteSpace: "nowrap",
    color: active ? "#4338ca" : theme.vars.palette.text.secondary,
    backgroundColor: active ? "#eef2ff" : "transparent",
    boxShadow: active ? "inset 0 -2px 0 #4f46e5" : "none",
    transition: "color 150ms ease, background-color 150ms ease",
    "&:hover": {
      color: "#4338ca",
      backgroundColor: "#f1f5f9",
    },
    "&:focus-visible": {
      outline: `2px solid ${theme.vars.palette.primary.main}`,
      outlineOffset: 2,
    },
    ...theme.applyStyles("dark", {
      color: active ? "#a5b4fc" : theme.vars.palette.text.secondary,
      backgroundColor: active ? "rgba(99, 102, 241, 0.18)" : "transparent",
      boxShadow: active ? "inset 0 -2px 0 #a5b4fc" : "none",
      "&:hover": { color: "#a5b4fc", backgroundColor: "rgba(255, 255, 255, 0.06)" },
    }),
  }),
);

// Same links in the menu, with a 48px tap height.
const MenuLink = styled(NavLink)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  minHeight: 48,
  padding: theme.spacing(0, 1.5),
  fontSize: "1rem",
}));

// The menu button replaces the link row below md.
const MenuButton = styled(IconButton)(({ theme }) => ({
  width: 44,
  height: 44,
  flexShrink: 0,
  color: theme.vars.palette.text.primary,
  [theme.breakpoints.up("md")]: { display: "none" },
}));

const MenuPanel = styled("nav")(({ theme }) => ({
  width: "min(320px, 85vw)",
  padding: theme.spacing(1, 1.5, 3),
}));

const MenuHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  paddingLeft: theme.spacing(1.5),
  fontWeight: 600,
  color: theme.vars.palette.text.secondary,
}));

const MenuList = styled("ul")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(0.5),
  margin: 0,
  padding: 0,
  listStyle: "none",
}));

// Only tools that are switched on get a link in the bar.
const NAV_LINKS = [
  { path: "/", name: TEXT.nav.home },
  ...TOOL_PAGES.filter((page) => page.indexable).map(({ path, name }) => ({ path, name })),
];

// Top bar on every page: logo and name (a link home), the site subtext, and the main links.
export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <Bar>
      <Inner maxWidth="xl">
        <Brand href="/" aria-label={`${TEXT.site.name} ${TEXT.nav.homeLabel}`}>
          <Logo aria-hidden="true">
            <TrainIcon />
          </Logo>
          <Words>
            <Name>
              {TEXT.site.lead} <Accent>{TEXT.site.accent}</Accent>
            </Name>
            <Tagline>{TEXT.site.description}</Tagline>
          </Words>
        </Brand>

        <Nav aria-label={TEXT.nav.main}>
          <NavList>
            {NAV_LINKS.map(({ path, name }) => (
              <li key={path}>
                <NavLink
                  href={path}
                  active={pathname === path}
                  aria-current={pathname === path ? "page" : undefined}
                >
                  {name}
                </NavLink>
              </li>
            ))}
          </NavList>
        </Nav>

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
            {TEXT.nav.menu}
            <IconButton aria-label={TEXT.nav.closeMenu} onClick={closeMenu} sx={{ width: 44, height: 44 }}>
              <CloseIcon />
            </IconButton>
          </MenuHeader>
          <MenuList>
            {NAV_LINKS.map(({ path, name }) => (
              <li key={path}>
                <MenuLink
                  href={path}
                  active={pathname === path}
                  aria-current={pathname === path ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {name}
                </MenuLink>
              </li>
            ))}
          </MenuList>
        </MenuPanel>
      </Drawer>
    </Bar>
  );
}
