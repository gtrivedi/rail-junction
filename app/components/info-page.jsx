"use client";

import Link from "next/link";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import PrivacyTipOutlinedIcon from "@mui/icons-material/PrivacyTipOutlined";
import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { keyframes, styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";
import { TEXT } from "@/lib/constants";
import AffiliateStrip from "./affiliate-strip";
import DesktopSidebar, { DesktopShell, MainColumn } from "./desktop-sidebar";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import { forwardAllBut } from "./ui";

const heroEnter = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const ICONS = {
  about: InfoOutlinedIcon,
  privacy: PrivacyTipOutlinedIcon,
  contact: MailOutlineOutlinedIcon,
};

const Page = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(2.5),
  paddingBottom: theme.spacing(5),
  [theme.breakpoints.up("lg")]: { paddingTop: theme.spacing(3.5), paddingBottom: theme.spacing(6) },
}));

const HeroBand = styled("header", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.teal;
  return {
    marginBottom: theme.spacing(3),
    padding: theme.spacing(2.25, 2.25, 2.5),
    borderRadius: 20,
    border: `1px solid ${palette.border}`,
    backgroundColor: palette.bg,
    animation: `${heroEnter} 340ms ease-out both`,
    [theme.breakpoints.up("md")]: { padding: theme.spacing(3, 3.5) },
    "@media (prefers-reduced-motion: reduce)": { animation: "none" },
  };
});

const Crumbs = styled("ol")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(0.75),
  margin: 0,
  marginBottom: theme.spacing(1.5),
  padding: 0,
  listStyle: "none",
  fontSize: "0.875rem",
  fontWeight: 600,
  color: theme.vars.palette.text.secondary,
  "li + li::before": { content: '"›"', marginRight: theme.spacing(0.75) },
}));

const CrumbLink = styled(Link)(({ theme }) => ({
  color: theme.vars.palette.primary.main,
  textDecoration: "none",
  "&:hover": { textDecoration: "underline" },
}));

const HeroRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1.5),
}));

const HeroIconWrap = styled("span", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.teal;
  return {
    display: "inline-grid",
    placeItems: "center",
    width: 48,
    height: 48,
    flexShrink: 0,
    borderRadius: 14,
    backgroundColor: palette.accent,
    color: COLORS.common.white,
    "& svg": { fontSize: 25 },
  };
});

const Title = styled(Typography)(({ theme }) => ({
  fontSize: "1.625rem",
  fontWeight: 800,
  letterSpacing: "-0.025em",
  lineHeight: 1.2,
  [theme.breakpoints.up("sm")]: { fontSize: "2rem" },
}));

const Intro = styled(Typography)(({ theme }) => ({
  maxWidth: 720,
  marginTop: theme.spacing(0.75),
  color: theme.vars.palette.text.secondary,
  fontSize: "0.975rem",
  lineHeight: 1.55,
}));

const DisclaimerBanner = styled("div", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.teal;
  return {
    display: "flex",
    alignItems: "flex-start",
    gap: theme.spacing(1.25),
    marginBottom: theme.spacing(3),
    padding: theme.spacing(1.75, 2.25),
    borderRadius: 14,
    border: `1px solid ${palette.border}`,
    backgroundColor: palette.bg,
    color: theme.vars.palette.text.primary,
    fontSize: "0.9rem",
    lineHeight: 1.55,
    "& svg": {
      fontSize: 22,
      flexShrink: 0,
      marginTop: 2,
      color: palette.accent,
    },
  };
});

export const InfoCardGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(2.25),
}));

export const InfoSectionCard = styled("section")(({ theme }) => ({
  padding: theme.spacing(2.5),
  borderRadius: 16,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  [theme.breakpoints.up("md")]: { padding: theme.spacing(3) },
}));

export const InfoHeading = styled("h2")(({ theme }) => ({
  margin: 0,
  fontSize: "1.15rem",
  fontWeight: 800,
  color: theme.vars.palette.text.primary,
}));

export const InfoParagraph = styled("p")(({ theme }) => ({
  margin: theme.spacing(1, 0, 0),
  fontSize: "0.9375rem",
  lineHeight: 1.65,
  color: theme.vars.palette.text.secondary,
}));

export const InfoList = styled("ul")(({ theme }) => ({
  margin: theme.spacing(1.25, 0, 0),
  paddingLeft: theme.spacing(2.5),
  display: "grid",
  gap: theme.spacing(0.75),
  fontSize: "0.9375rem",
  lineHeight: 1.6,
  color: theme.vars.palette.text.secondary,
}));

export default function InfoPage({ page, iconKey = "about", tone = "teal", children }) {
  const Icon = ICONS[iconKey] ?? InfoOutlinedIcon;

  return (
    <>
      <SiteHeader />
      <Page component="main" maxWidth="xl">
        <DesktopShell>
          <DesktopSidebar />
          <MainColumn>
            <HeroBand tone={tone}>
              <nav aria-label={TEXT.nav.breadcrumb}>
                <Crumbs>
                  <li>
                    <CrumbLink href="/">{TEXT.nav.home}</CrumbLink>
                  </li>
                  <li aria-current="page">{page?.name}</li>
                </Crumbs>
              </nav>
              <HeroRow>
                <HeroIconWrap tone={tone} aria-hidden="true">
                  <Icon />
                </HeroIconWrap>
                <div>
                  <Title component="h1">{page?.h1}</Title>
                  <Intro>{page?.intro}</Intro>
                </div>
              </HeroRow>
            </HeroBand>

            <DisclaimerBanner tone={tone} role="note">
              <ReportProblemOutlinedIcon aria-hidden="true" />
              <div>
                <strong>Important accuracy notice:</strong> Train timings, seat availability,
                fares, platform numbers, and city details displayed on Rail Junction are provided
                for general reference only and <strong>may be delayed or incorrect</strong>. Always
                verify critical details on official Indian Railways / IRCTC channels before
                travelling.
              </div>
            </DisclaimerBanner>

            <InfoCardGrid>{children}</InfoCardGrid>

            <AffiliateStrip path={page?.path} tone={tone} />
          </MainColumn>
        </DesktopShell>
      </Page>
      <SiteFooter />
    </>
  );
}
