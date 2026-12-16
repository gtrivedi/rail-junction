"use client";

import Link from "next/link";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import YouTubeIcon from "@mui/icons-material/YouTube";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { SOCIAL_LINKS, TEXT } from "@/lib/constants";
import { TOOL_PAGES } from "@/lib/pages";
import { SECTION } from "@/lib/sections";
import { IndiaFlag, TrainLogoMark } from "./ui";
import { useToday } from "./use-today";

const SOCIAL_SIZE = 36;

const SOCIAL_ICONS = {
  facebook: FacebookIcon,
  x: XIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
};

// A dark slate footer in both light and dark mode, so it reads as the closing band of the page.
// Every text colour is at least 4.5:1 on the background (WCAG AA); the headings reach 15:1.
const Footer = styled("footer")(({ theme }) => ({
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

const Inner = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(5),
  paddingBottom: theme.spacing(3),
  [theme.breakpoints.up("md")]: { paddingTop: theme.spacing(7) },
}));

// Phones show the brand block only; the link columns appear from md up.
const Columns = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  paddingBottom: theme.spacing(5),
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "minmax(0, 1.5fr) repeat(2, minmax(0, 1fr))",
    gap: theme.spacing(6),
  },
}));

const BrandBlock = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  [theme.breakpoints.up("md")]: { alignItems: "flex-start", textAlign: "left" },
}));

const Brand = styled(Link)(({ theme }) => ({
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

const BrandIconWrap = styled("span")({
  display: "inline-flex",
  color: "var(--footer-accent)",
});

const Accent = styled("span")({ color: "var(--footer-accent)" });

const About = styled(Typography)(({ theme }) => ({
  maxWidth: 360,
  marginTop: theme.spacing(1.5),
  color: "var(--footer-text)",
  lineHeight: 1.6,
}));

const Social = styled("ul")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1.5),
  margin: 0,
  marginTop: theme.spacing(3),
  padding: 0,
  listStyle: "none",
}));

// All five networks share one style: a round badge with a white glyph. On hover the badge fills
// with the brand indigo and the glyph turns white.
const SocialLink = styled("a")({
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
  "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } },
});

const NavColumn = styled("nav")(({ theme }) => ({
  display: "none",
  [theme.breakpoints.up("md")]: { display: "block" },
}));

const ColumnTitle = styled(Typography)({
  fontSize: "0.875rem",
  fontWeight: 700,
  lineHeight: 1.5,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: "var(--footer-heading)",
});

const LinkList = styled("ul")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(0.25),
  margin: 0,
  marginTop: theme.spacing(1.5),
  padding: 0,
  listStyle: "none",
}));

// At least 28px tall everywhere, and 44px on touch screens.
const FooterLink = styled(Link)({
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

const Bottom = styled("div")(({ theme }) => ({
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

const Disclaimer = styled(Typography)({ maxWidth: 760, lineHeight: 1.6 });

const Copyright = styled(Typography)({ whiteSpace: "nowrap" });

// Site footer. Wide screens get links to every section; the brand and notice show everywhere.
export default function SiteFooter() {
  // The year comes from the browser (empty while the server renders), so no changing value is prerendered.
  const year = useToday().slice(0, 4);

  return (
    <Footer>
      <Inner maxWidth="xl">
        <Columns>
          <BrandBlock>
            <Brand href="/" aria-label={`${TEXT.site.name} ${TEXT.nav.homeLabel}`}>
              <BrandIconWrap aria-hidden="true">
                <TrainLogoMark size={28} />
              </BrandIconWrap>
              <span>
                {TEXT.site.lead} <Accent>{TEXT.site.accent}</Accent>
              </span>
            </Brand>
            <About variant="body2">{TEXT.site.footerAbout}</About>
            <nav aria-label={TEXT.nav.social}>
              <Social>
                {SOCIAL_LINKS.map(({ key, name, href }) => {
                  const Icon = SOCIAL_ICONS[key];
                  return (
                    <li key={key}>
                      <SocialLink
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={name}
                      >
                        <Icon />
                      </SocialLink>
                    </li>
                  );
                })}
              </Social>
            </nav>
          </BrandBlock>

          <NavColumn aria-label={TEXT.nav.tools}>
            <ColumnTitle component="h2">{TEXT.nav.tools}</ColumnTitle>
            <LinkList>
              <li>
                <FooterLink href="/">{TEXT.nav.home}</FooterLink>
              </li>
              {TOOL_PAGES.map(({ path, name }) => (
                <li key={path}>
                  <FooterLink href={path}>{name}</FooterLink>
                </li>
              ))}
            </LinkList>
          </NavColumn>

          <NavColumn aria-label={TEXT.nav.help}>
            <ColumnTitle component="h2">{TEXT.nav.help}</ColumnTitle>
            <LinkList>
              <li>
                <FooterLink href={`/#${SECTION.faq}`}>{TEXT.nav.faq}</FooterLink>
              </li>
              <li>
                <FooterLink href="#">{TEXT.nav.backToTop}</FooterLink>
              </li>
            </LinkList>
          </NavColumn>
        </Columns>

        <Bottom>
          <Disclaimer variant="caption">{TEXT.site.disclaimer}</Disclaimer>
          <Copyright variant="caption" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span>
              © {TEXT.site.name}
              {year ? ` ${year}` : ""} · Made in India
            </span>
            <IndiaFlag />
          </Copyright>
        </Bottom>
      </Inner>
    </Footer>
  );
}
