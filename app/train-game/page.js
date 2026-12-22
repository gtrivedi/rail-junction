import AffiliateStrip from "@/app/components/affiliate-strip";
import DesktopSidebar, { DesktopShell, MainColumn } from "@/app/components/desktop-sidebar";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";
import { HeroBand, HeroRow, HeroSub, HeroTitle, Page } from "@/app/components/styles/train-game.styles";
import TrainGame from "@/app/components/train-game";

export const metadata = {
  title: "Express Runner — Indian Railways Mini-Game | Rail Junction",
  description:
    "Play Express Runner while waiting for your train. Switch tracks, collect green signals, and dodge barriers in this lightweight Indian Railways mini-game.",
};

export default function TrainGamePage() {
  return (
    <>
      <SiteHeader />
      <Page component="main" maxWidth="xl">
        <DesktopShell>
          <DesktopSidebar />
          <MainColumn>
            <HeroBand>
              <HeroRow>
                <div>
                  <HeroTitle>Express Runner</HeroTitle>
                  <HeroSub>
                    Waiting at the platform or on a long halt? Drive your express train across
                    three tracks, grab green signals, and dodge red barriers — runs only on this
                    page with zero impact on the rest of the site.
                  </HeroSub>
                </div>
              </HeroRow>
            </HeroBand>

            <TrainGame />

            <AffiliateStrip path="/coach-position" tone="violet" />
          </MainColumn>
        </DesktopShell>
      </Page>
      <SiteFooter />
    </>
  );
}
