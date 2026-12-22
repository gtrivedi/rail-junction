"use client";

import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";
import { ADSENSE_SLOTS, FEATURES } from "@/lib/features";
import AdSlot from "./ad-slot";
import AffiliateStrip from "./affiliate-strip";
import AvailabilityCard from "./availability-card";
import CoachCard from "./coach-card";
import DesktopSidebar, { DesktopShell, MainColumn } from "./desktop-sidebar";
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
    paddingTop: theme.spacing(4.5),
    paddingBottom: theme.spacing(6),
  },
}));

// minmax(0, 1fr) lets the column shrink, so scrolling strips cannot stretch the page.
const Tools = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  alignItems: "stretch",
  gap: theme.spacing(3),
}));

const FullWidth = styled("div")({
  minWidth: 0,
});

// Home page: hero + tool overview, all active live tools, city guide gallery, showcase, news, and FAQ.
export default function HomeView({ configured, stories }) {
  return (
    <>
      <SiteHeader />
      <Page component="main" maxWidth="xl">
        <DesktopShell>
          <DesktopSidebar />
          <MainColumn>
            <HomeHero />

            <KeyNotice configured={configured} />

            <Tools>
              <FullWidth>
                <FindTrainCard />
              </FullWidth>
              <FullWidth>
                <AvailabilityCard />
              </FullWidth>
              {FEATURES.pnr ? (
                <FullWidth>
                  <PnrCard />
                </FullWidth>
              ) : null}
              <FullWidth>
                <LiveStatusCard />
              </FullWidth>
              <FullWidth>
                <StationExplorerCard />
              </FullWidth>
              <FullWidth>
                <CoachCard />
              </FullWidth>
            </Tools>

            <AffiliateStrip path="/" tone="indigo" />

            <AdSlot slot={ADSENSE_SLOTS.home} />

            <HomeShowcase />

            <NewsFeed stories={stories} />

            <FaqSection />
          </MainColumn>
        </DesktopShell>
      </Page>

      <SiteFooter />
    </>
  );
}
