import CityGuideView from "@/app/components/city-guide-view";
import JsonLd from "@/app/components/json-ld";
import ToolPage from "@/app/components/tool-page";
import { CITY_GUIDES } from "@/lib/city-guides";
import { TEXT } from "@/lib/constants";
import { PAGES } from "@/lib/pages";
import { isLiveConfigured } from "@/lib/providers";
import { buildCityGuideListSchema, buildMetadata } from "@/lib/seo";

const FALLBACK_CITY_GUIDE_PAGE = {
  path: "/city-guide",
  indexable: true,
  name: "City guide",
  title: "Indian Railway City Guide: Stations, Airports, Temples, Malls & Area Guide",
  description:
    "Explore railway terminals, airports, metro links, bus stands, temples, malls, markets, and neighbourhood guides for Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Lucknow, Pune, Ahmedabad, and Kanpur.",
  h1: "Railway city guide",
  intro:
    "Compare every terminal in a multi-station city — platforms, metro & airport transfers, bus stands, temples, malls, neighbourhoods, and live direct trains.",
  steps: [
    "Pick a major railway hub or search any Indian city or station.",
    "Compare platforms, daily trains, metro links, airports, temples, bus stands, malls, and city areas.",
    "Choose a destination (or tap a popular route chip) to rank stations by live direct trains.",
    "Jump straight to any station's live board, train finder, or seat availability.",
  ],
  faq: [
    {
      question: "Why do big Indian cities have multiple railway stations?",
      answer:
        "Major hubs split trains by direction and railway zone — for example, eastbound Delhi trains often start from Anand Vihar (ANVT) while westbound trains use New Delhi (NDLS) or Hazrat Nizamuddin (NZM).",
    },
    {
      question: "How does live destination ranking work?",
      answer:
        "When you pick a destination, Rail Junction checks today's live direct trains from each station in the city and ranks them by direct train count and fastest journey time.",
    },
    {
      question: "Can I check a city that is not in the featured hubs?",
      answer:
        "Yes. Type any Indian city or station code in the search box to group nearby stations in that city and check direct trains.",
    },
  ],
};

const getCityGuidePage = () =>
  PAGES?.cityGuide ?? {
    ...FALLBACK_CITY_GUIDE_PAGE,
    ...(TEXT?.pages?.cityGuide ?? {}),
  };

export const generateMetadata = () => buildMetadata(getCityGuidePage());

export default function Page() {
  return (
    <>
      <JsonLd data={buildCityGuideListSchema(CITY_GUIDES)} />
      <ToolPage page={getCityGuidePage()} configured={isLiveConfigured()}>
        <CityGuideView />
      </ToolPage>
    </>
  );
}
