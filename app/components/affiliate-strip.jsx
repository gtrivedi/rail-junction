"use client";

import HotelOutlinedIcon from "@mui/icons-material/HotelOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import LocalTaxiOutlinedIcon from "@mui/icons-material/LocalTaxiOutlined";
import LuggageOutlinedIcon from "@mui/icons-material/LuggageOutlined";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import TrainOutlinedIcon from "@mui/icons-material/TrainOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { getAffiliatesForPage } from "@/lib/affiliates";
import { COLORS } from "@/lib/colors";
import { FEATURES } from "@/lib/features";
import AffiliateLink from "./affiliate-link";
import IndependentDisclaimer from "./independent-disclaimer";
import {
  AffiliateSection,
  BadgePill,
  CardDesc,
  CardGrid,
  CardTitle,
  CardTopRow,
  CategoryLabel,
  CtaPill,
  HeaderRow,
  Heading,
  IconBadge,
  PartnerCard,
  PartnerTag,
} from "./styles/affiliate-strip.styles";

const PARTNER_ICONS = {
  train: TrainOutlinedIcon,
  food: RestaurantOutlinedIcon,
  hotel: HotelOutlinedIcon,
  cab: LocalTaxiOutlinedIcon,
  shield: VerifiedUserOutlinedIcon,
  gear: LuggageOutlinedIcon,
};

// Context-matched travel partner links for each page, strictly gated behind FEATURES.affiliates
// and per-category AFFILIATE_CATEGORIES flags. Renders nothing (0 DOM) when disabled.
export default function AffiliateStrip({ path = "/", tone, stationCode = "", trainNumber = "" }) {
  if (!FEATURES.affiliates) return null;

  const resolvedTone = tone ?? COLORS.pageThemes[path]?.tone ?? "indigo";
  const { heading, items } = getAffiliatesForPage(path, { stationCode, trainNumber });

  if (!items?.length) return null;

  return (
    <AffiliateSection tone={resolvedTone} aria-label="Travel partner links">
      <HeaderRow>
        <Heading component="h2">{heading}</Heading>
        <PartnerTag tone={resolvedTone}>
          <LocalOfferOutlinedIcon sx={{ fontSize: 14 }} aria-hidden="true" />
          <span>Ad · Partner Links</span>
        </PartnerTag>
      </HeaderRow>

      <CardGrid>
        {items.map((item) => {
          const Icon = PARTNER_ICONS[item?.icon] ?? TrainOutlinedIcon;
          return (
            <AffiliateLink
              key={item?.id}
              as={PartnerCard}
              href={item?.href}
              partnerId={item?.id}
              category={item?.categoryKey}
              placement={item?.placement}
              stationCode={stationCode}
              trainNumber={trainNumber}
              tone={resolvedTone}
            >
              <div>
                <CardTopRow>
                  <IconBadge tone={resolvedTone} aria-hidden="true">
                    <Icon />
                  </IconBadge>
                  {item?.badge ? <BadgePill tone={resolvedTone}>{item.badge}</BadgePill> : null}
                </CardTopRow>
                <CategoryLabel tone={resolvedTone}>{item?.category}</CategoryLabel>
                <CardTitle>{item?.title}</CardTitle>
                <CardDesc>{item?.description}</CardDesc>
              </div>
              <CtaPill className="rj-aff-cta" tone={resolvedTone}>
                <span>{item?.cta}</span>
                <OpenInNewRoundedIcon aria-hidden="true" />
              </CtaPill>
            </AffiliateLink>
          );
        })}
      </CardGrid>

      <IndependentDisclaimer showAffiliateNote />
    </AffiliateSection>
  );
}
