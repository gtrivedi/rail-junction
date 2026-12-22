"use client";

import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import DepartureBoardIcon from "@mui/icons-material/DepartureBoard";
import DirectionsTransitIcon from "@mui/icons-material/DirectionsTransit";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { keyframes, styled } from "@mui/material/styles";
import { COLORS } from "@/lib/colors";
import { TEXT } from "@/lib/constants";
import { ADSENSE_SLOTS } from "@/lib/features";
import { TOOL_PAGES } from "@/lib/pages";
import { buildToolStructuredData } from "@/lib/seo";
import AdSlot from "./ad-slot";
import AffiliateStrip from "./affiliate-strip";
import DesktopSidebar, { DesktopShell, MainColumn } from "./desktop-sidebar";
import { FaqList } from "./faq-section";
import JsonLd from "./json-ld";
import KeyNotice from "./key-notice";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import { forwardAllBut } from "./ui";

const heroEnter = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const PAGE_ICONS = {
  "/find-a-train": SearchOutlinedIcon,
  "/seat-availability": ConfirmationNumberOutlinedIcon,
  "/live-running-status": DirectionsTransitIcon,
  "/station-explorer": DepartureBoardIcon,
  "/city-guide": LocationCityOutlinedIcon,
  "/coach-position": ViewColumnOutlinedIcon,
};

const Page = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(2.5),
  paddingBottom: theme.spacing(4),
  [theme.breakpoints.up("lg")]: { paddingTop: theme.spacing(3.5), paddingBottom: theme.spacing(6) },
}));

const HeroBand = styled("header", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
  return {
    position: "relative",
    overflow: "hidden",
    marginBottom: theme.spacing(3),
    padding: theme.spacing(2.25, 2.25, 2.5),
    borderRadius: 20,
    border: `1px solid ${palette.border}`,
    backgroundColor: palette.bg,
    animation: `${heroEnter} 360ms ease-out both`,
    [theme.breakpoints.up("md")]: {
      padding: theme.spacing(3, 3.5),
    },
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

const TextLink = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  minHeight: 28,
  "@media (pointer: coarse)": { minHeight: 40 },
  color: theme.vars.palette.primary.main,
  textDecoration: "none",
  "&:hover": { textDecoration: "underline" },
  "&:focus-visible": {
    outline: `2px solid ${theme.vars.palette.primary.main}`,
    outlineOffset: 2,
    borderRadius: 4,
  },
}));

const HeroMain = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(2),
}));

const HeroTitleRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1.5),
  minWidth: 0,
  flex: "1 1 360px",
}));

const HeroIconWrap = styled("span", forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
  return {
    display: "inline-grid",
    placeItems: "center",
    width: 48,
    height: 48,
    flexShrink: 0,
    borderRadius: 14,
    backgroundColor: palette.accent,
    color: COLORS.common.white,
    boxShadow: `0 8px 18px ${COLORS.shadows.subtle}`,
    "& svg": { fontSize: 25 },
  };
});

const Title = styled(Typography)(({ theme }) => ({
  fontSize: "1.625rem",
  fontWeight: 800,
  letterSpacing: "-0.025em",
  lineHeight: 1.2,
  color: theme.vars.palette.text.primary,
  [theme.breakpoints.up("sm")]: { fontSize: "2rem" },
}));

const Intro = styled(Typography)(({ theme }) => ({
  maxWidth: 720,
  marginTop: theme.spacing(0.75),
  color: theme.vars.palette.text.secondary,
  fontSize: "0.975rem",
  lineHeight: 1.55,
}));

const QuickJumpRow = styled("nav")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(0.85),
  marginTop: theme.spacing(2),
  paddingTop: theme.spacing(1.75),
  borderTop: `1px solid ${theme.vars.palette.divider}`,
}));

const QuickPill = styled(Link, forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    padding: theme.spacing(0.45, 1.15),
    borderRadius: 999,
    border: `1px solid ${palette.border}`,
    backgroundColor: theme.vars.palette.background.paper,
    color: theme.vars.palette.text.primary,
    fontSize: "0.8125rem",
    fontWeight: 600,
    textDecoration: "none",
    transition: "transform 150ms ease, border-color 150ms ease, color 150ms ease",
    "& svg": { fontSize: 14, color: palette.accent },
    "&:hover": {
      transform: "translateY(-1px)",
      borderColor: palette.accent,
      color: palette.accent,
    },
    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",
      "&:hover": { transform: "none" },
    },
  };
});

const Tool = styled("div")({ minWidth: 0 });

// Below-the-fold sections use content-visibility for faster initial paint & Core Web Vitals.
const Info = styled("section", forwardAllBut("tone"))(({ theme, tone }) => ({
  margin: theme.spacing(4, 0, 0),
  padding: theme.spacing(3),
  border: `1px solid ${theme.vars.palette.surface[tone].border}`,
  borderRadius: 16,
  backgroundColor: theme.vars.palette.surface[tone].bg,
  contentVisibility: "auto",
  containIntrinsicSize: "240px",
}));

const SectionHeading = styled(Typography)({ fontSize: "1.25rem", fontWeight: 700, lineHeight: 1.4 });

const Steps = styled("ul")(({ theme }) => ({
  margin: theme.spacing(1.5, 0, 0),
  padding: 0,
  listStyle: "none",
  color: theme.vars.palette.text.secondary,
  "li + li": { marginTop: theme.spacing(1) },
}));

const Step = styled(Typography)(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1),
}));

const StepArrow = styled(ArrowForwardIcon, forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
  return {
    flexShrink: 0,
    marginTop: 3,
    fontSize: 20,
    color: palette.accent,
  };
});

const MoreList = styled("ul")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1.25),
  margin: theme.spacing(2, 0, 0),
  padding: 0,
  listStyle: "none",
}));

const MoreLink = styled(Link, forwardAllBut("tone"))(({ theme, tone }) => {
  const palette = theme.vars.palette.surface[tone] ?? theme.vars.palette.surface.indigo;
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing(0.75),
    minHeight: 40,
    padding: theme.spacing(0, 2),
    border: `1px solid ${palette.border}`,
    borderRadius: 999,
    backgroundColor: theme.vars.palette.background.paper,
    color: theme.vars.palette.text.primary,
    fontSize: "0.9375rem",
    fontWeight: 600,
    textDecoration: "none",
    transition: "transform 150ms ease, border-color 150ms ease, color 150ms ease",
    "& svg": { fontSize: 18, color: palette.accent, transition: "transform 150ms ease" },
    "&:hover": {
      transform: "translateY(-1px)",
      borderColor: palette.accent,
      color: palette.accent,
    },
    "&:hover svg": { transform: "translateX(2px)" },
    "&:focus-visible": {
      outline: `2px solid ${palette.accent}`,
      outlineOffset: 2,
    },
    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",
      "& svg": { transition: "none" },
      "&:hover": { transform: "none" },
      "&:hover svg": { transform: "none" },
    },
  };
});

const TwoColRow = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.spacing(3),
  marginTop: theme.spacing(4),
  "& > section": { marginTop: 0 },
  [theme.breakpoints.up("md")]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
}));

// One page per tool, so each one can be found, shared and indexed on its own address.
export default function ToolPage({ page, configured, children }) {
  const otherTools = TOOL_PAGES.filter(
    (tool) => tool?.indexable !== false && tool?.path !== page?.path,
  );
  const Icon = PAGE_ICONS[page?.path] ?? DirectionsTransitIcon;
  const tone = COLORS.pageThemes[page?.path]?.tone ?? "indigo";

  return (
    <>
      <JsonLd data={buildToolStructuredData(page)} />
      <SiteHeader />
      <Page component="main" maxWidth="xl">
        <DesktopShell>
          <DesktopSidebar />
          <MainColumn>
            <HeroBand tone={tone}>
          <nav aria-label={TEXT.nav.breadcrumb}>
            <Crumbs>
              <li>
                <TextLink href="/">{TEXT.nav.home}</TextLink>
              </li>
              <li aria-current="page">{page?.name}</li>
            </Crumbs>
          </nav>

          <HeroMain>
            <HeroTitleRow>
              <HeroIconWrap tone={tone} aria-hidden="true">
                <Icon />
              </HeroIconWrap>
              <div>
                <Title component="h1">{page?.h1}</Title>
                <Intro>{page?.intro}</Intro>
              </div>
            </HeroTitleRow>
          </HeroMain>

          {otherTools.length > 0 ? (
            <QuickJumpRow aria-label="Related railway tools">
              {otherTools.map((tool) => (
                <QuickPill key={tool.path} href={tool.path} tone={tone}>
                  <span>{tool.name}</span>
                  <ArrowForwardIcon aria-hidden="true" />
                </QuickPill>
              ))}
            </QuickJumpRow>
          ) : null}
        </HeroBand>

        <KeyNotice configured={configured} />

        <Tool>{children}</Tool>

        <AffiliateStrip path={page?.path} tone={tone} />

        <AdSlot slot={ADSENSE_SLOTS.tool} />

        <TwoColRow>
          {page?.steps?.length > 0 ? (
            <Info aria-labelledby="how-heading" tone={tone}>
              <SectionHeading component="h2" id="how-heading">
                {TEXT.nav.howItWorks}
              </SectionHeading>
              <Steps>
                {page.steps.map((step) => (
                  <Step key={step} component="li" variant="body2">
                    <StepArrow tone={tone} aria-hidden="true" />
                    <span>{step}</span>
                  </Step>
                ))}
              </Steps>
            </Info>
          ) : null}

          <Info aria-labelledby="more-heading" tone={tone}>
            <SectionHeading component="h2" id="more-heading">
              {TEXT.nav.moreTools}
            </SectionHeading>
            <MoreList>
              {otherTools.map((tool) => (
                <li key={tool.path}>
                  <MoreLink href={tool.path} tone={tone}>
                    {tool.name}
                    <ArrowForwardIcon aria-hidden="true" />
                  </MoreLink>
                </li>
              ))}
            </MoreList>
          </Info>
        </TwoColRow>

        {page?.faq?.length > 0 ? (
          <Info aria-labelledby="page-faq-heading" tone={tone}>
            <SectionHeading component="h2" id="page-faq-heading">
              {TEXT.nav.questionsAbout} {page?.name?.toLowerCase()}
            </SectionHeading>
            <FaqList items={page.faq} />
          </Info>
        ) : null}
          </MainColumn>
        </DesktopShell>
      </Page>

      <SiteFooter />
    </>
  );
}
