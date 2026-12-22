import InfoPage, {
  InfoHeading,
  InfoList,
  InfoParagraph,
  InfoSectionCard,
} from "@/app/components/info-page";
import { INFO_PAGES } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";

const TERMS_PAGE = INFO_PAGES.terms;

export const generateMetadata = () => buildMetadata(TERMS_PAGE);

export default function TermsPage() {
  return (
    <InfoPage page={TERMS_PAGE} iconKey="about" tone="indigo">
      <InfoSectionCard>
        <InfoHeading>1. Informational Platform Only</InfoHeading>
        <InfoParagraph>
          Rail Junction is an independent Indian Railways travel information website. We do{" "}
          <strong>not</strong> sell train tickets, process payments, or operate a payment gateway.
          We are <strong>not affiliated with, endorsed by, or sponsored by Indian Railways, IRCTC, or
          the Ministry of Railways</strong>.
        </InfoParagraph>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>2. Accuracy of Railway Information</InfoHeading>
        <InfoParagraph>
          Train timings, seat availability, fares, platform numbers, running status, and station
          amenities are provided for convenience and general reference only. Data may be delayed,
          incomplete, or subject to last-minute railway operational changes. Always verify critical
          travel details on official Indian Railways / IRCTC channels before travelling.
        </InfoParagraph>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>3. Third-Party Partner &amp; Affiliate Redirects</InfoHeading>
        <InfoList>
          <li>
            Rail Junction may display links to independent third-party travel service providers
            (such as hotels, train food delivery, cabs, buses, flights, and travel gear).
          </li>
          <li>
            Any booking, purchase, cancellation, or refund you make on a third-party website is
            governed solely by that provider&apos;s own terms, pricing, and privacy policy.
          </li>
          <li>
            Rail Junction is not responsible for the services, pricing, or availability offered by
            external websites.
          </li>
        </InfoList>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>4. Acceptable Use &amp; Limitation of Liability</InfoHeading>
        <InfoParagraph>
          You agree not to scrape, overload, or misuse our lookup APIs. Rail Junction is provided
          &ldquo;as is&rdquo; without warranties of any kind and shall not be liable for missed
          trains, booking losses, or indirect damages arising from reliance on displayed schedules
          or third-party links.
        </InfoParagraph>
      </InfoSectionCard>
    </InfoPage>
  );
}
