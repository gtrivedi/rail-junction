"use client";

import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { TOOL_PAGES } from "@/lib/pages";
import { buildToolStructuredData } from "@/lib/seo";
import { FaqList } from "./faq-section";
import JsonLd from "./json-ld";
import KeyNotice from "./key-notice";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";

const Page = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(3),
  paddingBottom: theme.spacing(4),
  [theme.breakpoints.up("lg")]: { paddingTop: theme.spacing(4), paddingBottom: theme.spacing(6) },
}));

const Crumbs = styled("ol")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: theme.spacing(1),
  margin: 0,
  marginBottom: theme.spacing(3),
  padding: 0,
  listStyle: "none",
  fontSize: "0.9375rem",
  color: theme.vars.palette.text.secondary,
  "li + li::before": { content: '"›"', marginRight: theme.spacing(1) },
}));

const TextLink = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  minHeight: 28,
  "@media (pointer: coarse)": { minHeight: 44 },
  color: theme.vars.palette.primary.main,
  textDecoration: "none",
  "&:hover": { textDecoration: "underline" },
  "&:focus-visible": {
    outline: `2px solid ${theme.vars.palette.primary.main}`,
    outlineOffset: 2,
    borderRadius: 4,
  },
}));

const Header = styled("header")(({ theme }) => ({ marginBottom: theme.spacing(3), textAlign: "center" }));

const Title = styled(Typography)(({ theme }) => ({
  fontSize: "1.875rem",
  fontWeight: 700,
  letterSpacing: "-0.025em",
  [theme.breakpoints.up("sm")]: { fontSize: "2.25rem" },
}));

const Intro = styled(Typography)(({ theme }) => ({
  maxWidth: 720,
  margin: theme.spacing(1, "auto", 0),
  color: theme.vars.palette.text.secondary,
  fontSize: "1.0625rem",
}));

const Tool = styled("div")({ minWidth: 0 });

// Same box as the home page sections: a light tint of the section's colour with a border.
const Info = styled("section", { shouldForwardProp: (prop) => prop !== "tone" })(({ theme, tone }) => ({
  margin: theme.spacing(6, 0, 0),
  padding: theme.spacing(3),
  border: `1px solid ${theme.vars.palette.surface[tone].border}`,
  borderRadius: 16,
  backgroundColor: theme.vars.palette.surface[tone].bg,
}));

const SectionHeading = styled(Typography)({ fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.5 });

const Steps = styled("ul")(({ theme }) => ({
  margin: theme.spacing(1.5, 0, 0),
  padding: 0,
  listStyle: "none",
  color: theme.vars.palette.text.secondary,
  "li + li": { marginTop: theme.spacing(1) },
}));

// Each step starts with an arrow, the same one the FAQ questions use.
const Step = styled(Typography)(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1),
}));

const StepArrow = styled(ArrowForwardIcon)(({ theme }) => ({
  flexShrink: 0,
  marginTop: 3,
  fontSize: 20,
  color: theme.vars.palette.surface.indigo.accent,
}));

const MoreList = styled("ul")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1.5),
  margin: theme.spacing(2, 0, 0),
  padding: 0,
  listStyle: "none",
}));

// Each related tool is a white pill with a tinted border, like the news links on the home page.
const MoreLink = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.75),
  minHeight: 40,
  padding: theme.spacing(0, 2),
  border: `1px solid ${theme.vars.palette.surface.sky.border}`,
  borderRadius: 999,
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
  fontSize: "0.9375rem",
  fontWeight: 500,
  textDecoration: "none",
  transition: "border-color 150ms ease, background-color 150ms ease, color 150ms ease",
  "& svg": { fontSize: 18, color: theme.vars.palette.surface.sky.accent, transition: "transform 150ms ease" },
  "&:hover": {
    borderColor: theme.vars.palette.surface.sky.accent,
    color: theme.vars.palette.surface.sky.accent,
  },
  "&:hover svg": { transform: "translateX(2px)" },
  "&:focus-visible": {
    outline: `2px solid ${theme.vars.palette.surface.sky.accent}`,
    outlineOffset: 2,
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "& svg": { transition: "none" },
    "&:hover svg": { transform: "none" },
  },
}));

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
  const otherTools = TOOL_PAGES.filter((tool) => tool?.path !== page?.path);

  return (
    <>
      <JsonLd data={buildToolStructuredData(page)} />
      <SiteHeader />
      <Page component="main" maxWidth="xl">
        <nav aria-label={TEXT.nav.breadcrumb}>
          <Crumbs>
            <li>
              <TextLink href="/">{TEXT.nav.home}</TextLink>
            </li>
            <li aria-current="page">{page.name}</li>
          </Crumbs>
        </nav>

        <Header>
          <Title component="h1">{page.h1}</Title>
          <Intro>{page.intro}</Intro>
        </Header>

        <KeyNotice configured={configured} />

        <Tool>{children}</Tool>

        <TwoColRow>
          {page.steps.length > 0 ? (
            <Info aria-labelledby="how-heading" tone="indigo">
              <SectionHeading component="h2" id="how-heading">
                {TEXT.nav.howItWorks}
              </SectionHeading>
              <Steps>
                {page.steps.map((step) => (
                  <Step key={step} component="li" variant="body2">
                    <StepArrow aria-hidden="true" />
                    <span>{step}</span>
                  </Step>
                ))}
              </Steps>
            </Info>
          ) : null}

          <Info aria-labelledby="more-heading" tone="sky">
            <SectionHeading component="h2" id="more-heading">
              {TEXT.nav.moreTools}
            </SectionHeading>
            <MoreList>
              {otherTools.map((tool) => (
                <li key={tool.path}>
                  <MoreLink href={tool.path}>
                    {tool.name}
                    <ArrowForwardIcon aria-hidden="true" />
                  </MoreLink>
                </li>
              ))}
            </MoreList>
          </Info>
        </TwoColRow>

        {page.faq.length > 0 ? (
          <Info aria-labelledby="page-faq-heading" tone="teal">
            <SectionHeading component="h2" id="page-faq-heading">
              {TEXT.nav.questionsAbout} {page.name.toLowerCase()}
            </SectionHeading>
            <FaqList items={page.faq} />
          </Info>
        ) : null}
      </Page>

      <SiteFooter />
    </>
  );
}
