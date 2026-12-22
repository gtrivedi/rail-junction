import InfoPage, {
  InfoHeading,
  InfoList,
  InfoParagraph,
  InfoSectionCard,
} from "@/app/components/info-page";
import { INFO_PAGES } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";

const ABOUT_PAGE = INFO_PAGES?.aboutUs ?? {
  path: "/about-us",
  indexable: true,
  name: "About Us",
  title: "About Rail Junction — Independent Indian Railways Travel Guide",
  description:
    "Learn about Rail Junction, our free Indian Railways tools, independent status, and data accuracy guidelines.",
  h1: "About Rail Junction",
  intro:
    "An independent, free-to-use Indian Railways information guide built for fast train discovery, seat checks, live boards, and multi-station city planning.",
};

export const generateMetadata = () => buildMetadata(ABOUT_PAGE);

export default function Page() {
  return (
    <InfoPage page={ABOUT_PAGE} iconKey="about" tone="sky">
      <InfoSectionCard>
        <InfoHeading>Who we are</InfoHeading>
        <InfoParagraph>
          Rail Junction is an independent Indian Railways travel information portal designed to
          make everyday train planning simpler, faster, and clutter-free. No login walls, no
          forced app installs, and no ticket markups — just clean tools in one place.
        </InfoParagraph>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>What you can check here</InfoHeading>
        <InfoList>
          <li>
            <strong>Find a train:</strong> Browse trains between any two stations with time-of-day
            bands, class filters, date strip counts, and confirmed alternate-station options.
          </li>
          <li>
            <strong>Seat availability &amp; fares:</strong> Compare real-time availability across
            1A, 2A, 3A, 3E, SL, CC, and 2S with itemised fare breakup.
          </li>
          <li>
            <strong>Live running status &amp; station explorer:</strong> Follow train delays,
            upcoming platform hints, and live station boards.
          </li>
          <li>
            <strong>Multi-station city guides:</strong> Compare railway terminals, airports, metro
            links, bus stands, temples, malls, and neighbourhoods across India&apos;s biggest hubs.
          </li>
          <li>
            <strong>Coach position:</strong> View reversal-aware coach order from the locomotive.
          </li>
        </InfoList>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>Independent &amp; accuracy disclaimer</InfoHeading>
        <InfoParagraph>
          Rail Junction is <strong>not affiliated with, endorsed by, or sponsored by IRCTC, Indian
          Railways, or the Ministry of Railways</strong>. We do not sell train tickets. Information
          shown on this website — including timings, fares, availability, platform numbers, and
          city amenities — may occasionally be delayed, incomplete, or incorrect. Always double-check
          critical journey details with official Indian Railways / IRCTC sources before travelling.
        </InfoParagraph>
      </InfoSectionCard>
    </InfoPage>
  );
}
