import { FAQ } from "@/lib/faq";
import { getRailNews } from "@/lib/news";
import { isLiveConfigured } from "@/lib/providers";
import { SITE_DESCRIPTION, SITE_FEATURES, SITE_NAME, SITE_URL } from "@/lib/site";
import HomeView from "./components/home-view";
import JsonLd from "./components/json-ld";

// Structured data for search engines. It describes only what the page really offers: a free
// web tool and the questions answered on the page. No ratings or reviews are claimed.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en-IN",
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: "TravelApplication",
      operatingSystem: "Any",
      inLanguage: "en-IN",
      isAccessibleForFree: true,
      featureList: SITE_FEATURES,
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

// The stories are in the page HTML, so this list describes exactly what a crawler can see.
const newsData = (stories) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Today's rail news",
  itemListElement: stories.map((story, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "NewsArticle",
      headline: story.title,
      url: story.url,
      datePublished: story.publishedAt,
      publisher: { "@type": "Organization", name: story.source },
    },
  })),
});

// The key is only readable on the server, so the page passes just a yes/no to the screen.
// The news is fetched here, not in the browser, so the headlines and links are in the HTML.
export default async function Home() {
  const stories = await getRailNews().catch(() => []);

  return (
    <>
      <JsonLd data={structuredData} />
      {stories.length > 0 ? <JsonLd data={newsData(stories)} /> : null}
      <HomeView configured={isLiveConfigured()} stories={stories} />
    </>
  );
}
