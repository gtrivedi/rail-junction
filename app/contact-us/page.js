import InfoPage, {
  InfoHeading,
  InfoList,
  InfoParagraph,
  InfoSectionCard,
} from "@/app/components/info-page";
import { INFO_PAGES } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";

const CONTACT_PAGE = INFO_PAGES?.contactUs ?? {
  path: "/contact-us",
  indexable: true,
  name: "Contact Us",
  title: "Contact Us — Rail Junction & Indian Railways Helplines",
  description:
    "Reach out to Rail Junction for feedback or data corrections, and find official Indian Railways / IRCTC helplines for ticket bookings and refunds.",
  h1: "Contact us",
  intro:
    "Questions, feedback, or a station detail to update? Here is how to reach us — plus official Indian Railways helplines for ticket and journey support.",
};

export const generateMetadata = () => buildMetadata(CONTACT_PAGE);

export default function Page() {
  return (
    <InfoPage page={CONTACT_PAGE} iconKey="contact" tone="rose">
      <InfoSectionCard>
        <InfoHeading>Website feedback &amp; data corrections</InfoHeading>
        <InfoParagraph>
          Spotted an outdated station detail, city guide tip, or a bug on Rail Junction? We welcome
          suggestions to keep our independent guide accurate and useful.
        </InfoParagraph>
        <InfoList>
          <li>
            <strong>General feedback &amp; corrections:</strong>{" "}
            <code>support@railjunction.in</code>
          </li>
          <li>
            <strong>Privacy &amp; content inquiries:</strong>{" "}
            <code>privacy@railjunction.in</code>
          </li>
        </InfoList>
      </InfoSectionCard>

      <InfoSectionCard>
        <InfoHeading>Official Indian Railways &amp; IRCTC Helplines</InfoHeading>
        <InfoParagraph>
          Rail Junction is an information-only website and does <strong>not</strong> book tickets,
          cancel PNRs, or process refunds. For ticket or journey assistance, please contact
          official Indian Railways channels directly:
        </InfoParagraph>
        <InfoList>
          <li>
            <strong>139 (RailMadad &amp; Enquiry):</strong> 24/7 official helpline for train
            timings, PNR, cleanliness, medical, and passenger assistance.
          </li>
          <li>
            <strong>182 (RPF Security):</strong> 24/7 Railway Protection Force security helpline on
            trains and platforms.
          </li>
          <li>
            <strong>IRCTC Official Website:</strong> <code>https://www.irctc.co.in</code> for
            ticket booking, boarding-point changes, cancellations, and TDR/refunds.
          </li>
        </InfoList>
      </InfoSectionCard>
    </InfoPage>
  );
}
