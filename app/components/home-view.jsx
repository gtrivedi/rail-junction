"use client";

import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";
import AvailabilityCard from "./availability-card";
import CityGuideCard from "./city-guide-card";
import CoachCard from "./coach-card";
import FaqSection from "./faq-section";
import FindTrainCard from "./find-train-card";
import { HomeHero, HomeShowcase } from "./home-showcase";
import KeyNotice from "./key-notice";
import LiveStatusCard from "./live-status-card";
import NewsFeed from "./news-feed";
import PnrCard from "./pnr-card";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import StationExplorerCard from "./station-explorer-card";

const Page = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(3),
  paddingBottom: theme.spacing(4),
  [theme.breakpoints.up("lg")]: {
    paddingTop: theme.spacing(5),
    paddingBottom: theme.spacing(6),
  },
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

// Home page: hero + tool overview, all live interactive tools, showcase, news, and FAQ.
export default function HomeView({ configured, stories }) {
  return (
    <>
      <SiteHeader />
      <Page component="main" maxWidth="xl">
        <HomeHero />

        <KeyNotice configured={configured} />

        <Tools>
          <FullWidth>
            <FindTrainCard />
          </FullWidth>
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

        <HomeShowcase />

        <NewsFeed stories={stories} />

        <FaqSection />
      </Page>

      <SiteFooter />
    </>
  );
}
