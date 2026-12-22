import InfoPage, {
  InfoHeading,
  InfoList,
  InfoParagraph,
  InfoSectionCard,
} from "@/app/components/info-page";
import { INFO_PAGES } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";

const PRIVACY_PAGE = INFO_PAGES?.privacyPolicy ?? {
  path: "/privacy-policy",
  indexable: true,
  name: "Privacy Policy",
  title: "Privacy Policy — Rail Junction",
  description:
    "How Rail Junction protects your privacy: no login, on-device location for nearby stations, local recent searches, and anti-abuse security cookies.",
  h1: "Privacy policy",
  intro:
    "We collect no accounts, no passwords, and no personal profiles. Your location for nearby stations stays strictly on your device.",
};

export const generateMetadata = () => buildMetadata(PRIVACY_PAGE);

export default function Page() {
  return (
    <InfoPage page={PRIVACY_PAGE} iconKey="privacy" tone="emerald">
      <InfoSectionCard>
        <InfoHeading>1. No account or personal data required</InfoHeading>
        <InfoParagraph>
          Rail Junction is free to use without registration. We do not ask for your name, phone
          number, email address, payment details, or IRCTC credentials.
        </InfoParagraph>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>2. &ldquo;Stations near me&rdquo; location stays on your device</InfoHeading>
        <InfoParagraph>
          When you tap <strong>Stations near me</strong> inside a station search box, your browser
          uses the built-in Geolocation API to compute distances to nearby Indian Railways stations
          locally inside your browser. Your GPS coordinates are <strong>never sent to our servers
          or stored anywhere</strong>.
        </InfoParagraph>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>3. Local storage &amp; essential security cookie</InfoHeading>
        <InfoList>
          <li>
            <strong>Recent route searches:</strong> Stored locally in your browser&apos;s{" "}
            <code>localStorage</code> for quick repeat searches. You can clear them anytime by
            clearing site data in your browser.
          </li>
          <li>
            <strong>Automatic human check cookie (<code>rj_human</code>):</strong> A short-lived
            (30-minute), HttpOnly security cookie used solely to prevent automated bots and
            scrapers from overloading railway lookups. It is not used for advertising or tracking.
          </li>
        </InfoList>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>4. Third-party partner links &amp; affiliate redirects</InfoHeading>
        <InfoParagraph>
          Rail Junction may display links to third-party travel service partners (such as hotels near
          stations, train food delivery, cabs, buses, flights, or travel gear) as well as external
          news or official railway sites. When you click an affiliate link, the destination partner
          may set its own referral cookie to attribute the visit. Rail Junction never shares
          personal information, PNRs, or payment data with partners, and external sites are governed
          by their own privacy policies.
        </InfoParagraph>
      </InfoSectionCard>
    </InfoPage>
  );
}
