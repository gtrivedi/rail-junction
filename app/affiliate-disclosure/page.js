import InfoPage, {
  InfoHeading,
  InfoList,
  InfoParagraph,
  InfoSectionCard,
} from "@/app/components/info-page";
import { INFO_PAGES } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";

const DISCLOSURE_PAGE = INFO_PAGES.affiliateDisclosure;

export const generateMetadata = () => buildMetadata(DISCLOSURE_PAGE);

export default function AffiliateDisclosurePage() {
  return (
    <InfoPage page={DISCLOSURE_PAGE} iconKey="privacy" tone="teal">
      <InfoSectionCard>
        <InfoHeading>1. How Affiliate Links Work on Rail Junction</InfoHeading>
        <InfoParagraph>
          In accordance with Advertising Standards Council of India (ASCI) transparency guidelines
          and standard web disclosure norms, this page explains how Rail Junction supports its free
          railway information tools. Certain outbound links to hotels near stations, food-on-train
          delivery, station cabs, buses, flights, and travel essentials are{" "}
          <strong>affiliate partner links</strong>.
        </InfoParagraph>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>2. Zero Extra Cost to Travellers</InfoHeading>
        <InfoParagraph>
          If you click a partner link and complete a booking or purchase on the partner&apos;s
          website, Rail Junction may receive a small referral commission. This{" "}
          <strong>never increases the price you pay</strong>, and Rail Junction never collects
          payment details or handles transactions.
        </InfoParagraph>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>3. Editorial Independence &amp; Non-Affiliation</InfoHeading>
        <InfoList>
          <li>
            Rail Junction is <strong>not affiliated with Indian Railways or IRCTC</strong>. Partner
            links are clearly labelled as third-party partner offers and never impersonate official
            railway booking buttons.
          </li>
          <li>
            Train schedules, seat availability, live running status, and station explorer results
            are shown strictly on merit and are never altered for affiliate commissions.
          </li>
          <li>
            Outbound affiliate links use <code>rel=&quot;sponsored nofollow noopener noreferrer&quot;</code>{" "}
            and open in a new tab.
          </li>
        </InfoList>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>4. Cookies &amp; Third-Party Redirects</InfoHeading>
        <InfoParagraph>
          When you follow an affiliate link to a partner website, that partner may place a standard
          referral cookie in your browser to attribute the visit. Rail Junction itself does not
          store your personal identity, PNR, or payment information.
        </InfoParagraph>
      </InfoSectionCard>
    </InfoPage>
  );
}
