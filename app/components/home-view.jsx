"use client";

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import AvailabilityCard from "./availability-card";
import CityGuideCard from "./city-guide-card";
import CoachCard from "./coach-card";
import FaqSection from "./faq-section";
import KeyNotice from "./key-notice";
import LiveStatusCard from "./live-status-card";
import NewsFeed from "./news-feed";
import PnrCard from "./pnr-card";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import StationExplorerCard from "./station-explorer-card";
import { HOME_HEADING } from "@/lib/site";

const Page = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(4),
  [theme.breakpoints.up("lg")]: {
    paddingTop: theme.spacing(6),
    paddingBottom: theme.spacing(6),
  },
}));

const Heading = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  textAlign: "center",
  fontSize: "1.75rem",
  fontWeight: 700,
  letterSpacing: "-0.02em",
  lineHeight: 1.25,
  [theme.breakpoints.up("sm")]: { fontSize: "2.125rem" },
}));

// minmax(0, 1fr) lets the column shrink, so the scrolling date strip can't stretch the page.
const Tools = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  alignItems: "stretch",
  gap: theme.spacing(3),
  [theme.breakpoints.up("lg")]: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
}));

// Availability and coach position show wide content, so they take the full width.
const FullWidth = styled("div")(({ theme }) => ({
  minWidth: 0,
  [theme.breakpoints.up("lg")]: { gridColumn: "1 / -1" },
}));

// One page, three tools side by side (stacked on small screens).
export default function HomeView({ configured, stories }) {
  return (
    <>
      <SiteHeader />
      <Page component="main" maxWidth="xl">
        <Heading component="h1">{HOME_HEADING}</Heading>

        <KeyNotice configured={configured} />

        <Tools>
          <FullWidth>
            <AvailabilityCard />
          </FullWidth>
          <PnrCard />
          <LiveStatusCard />
          <FullWidth>
            <StationExplorerCard />
          </FullWidth>
          <FullWidth>
            <CityGuideCard />
          </FullWidth>
          <FullWidth>
            <CoachCard />
          </FullWidth>
        </Tools>

        <NewsFeed stories={stories} />

        <FaqSection />
      </Page>

      <SiteFooter />
    </>
  );
}
