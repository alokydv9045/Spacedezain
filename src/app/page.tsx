import dynamic from "next/dynamic";
import { HeroSection } from "@/components/home/hero-section";
import { ServicesShowcase } from "@/components/home/services-showcase";
import { CorporateClientsStrip } from "@/components/home/corporate-clients-strip";
import { FactoryDirectSection } from "@/components/home/factory-direct-section";
import { CatalogPreview } from "@/components/home/catalog-preview";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { JsonLd } from "@/components/seo/json-ld";
import { PRODUCT_CATEGORY_PAGES } from "@/data/catalog-data";
import { FAQS, HERO_BACKGROUND } from "@/data/site-data";
import { buildPageMetadata, buildSpeakableSpec, buildVideoNode } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

const WhyUsAndProcess = dynamic(
  () => import("@/components/home/why-us-and-process").then((m) => m.WhyUsAndProcess),
  {
    loading: () => <div className="h-[680px] bg-[var(--bg)]" aria-hidden="true" />,
  }
);

const ConversionSections = dynamic(
  () => import("@/components/home/conversion-sections").then((m) => m.ConversionSections),
  {
    loading: () => <div className="h-[900px] bg-[var(--bg)]" aria-hidden="true" />,
  }
);

const homeBaseMeta = buildPageMetadata({
  title: "Space Dezain — Turnkey Interiors, Plant & China Imports",
  description:
    "Space Dezain delivers turnkey interiors, civil construction, all-kinds modular kitchen and furniture manufacturing, and direct China imports across Rudrapur, Bareilly, and entire Uttar Pradesh & Uttarakhand.",
  path: "/",
  keywords: [
    "Space Dezain Rudrapur",
    "Space Dezain Bareilly",
    "turnkey interior design firm",
    "in-house modular kitchen factory",
    "custom furniture manufacturer",
    "direct China furniture and lighting import",
    "imported chandeliers on-site installation",
    "home renovation and civil contractors",
    "commercial office and salon interiors",
  ],
});

export const metadata = {
  ...homeBaseMeta,
  title: {
    absolute: "Space Dezain — Turnkey Interiors, Plant & China Imports",
  },
};

const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}/#webpage`,
      url: SITE_CONFIG.url,
      name: "Space Dezain — Turnkey Interiors, Plant & China Imports",
      description:
        "Space Dezain (spacedezain.com) is a turnkey interior design, civil construction, all-kinds custom furniture & modular kitchen manufacturing firm headquartered in Rudrapur, Uttarakhand, serving entire Uttar Pradesh and Uttarakhand, led by Vivek Gupta.",
      isPartOf: { "@id": `${SITE_CONFIG.url}/#website` },
      about: { "@id": `${SITE_CONFIG.url}/#business` },
      speakable: buildSpeakableSpec(["h1", "[data-aeo-summary]"]),
    },
    buildVideoNode({
      name: "Space Dezain 30-Second Architectural & Factory Showcase",
      description:
        "30-second silent architectural walkthrough featuring Space Dezain's turnkey residential villas, in-house modular kitchens, wardrobes, fluted paneling, and direct China imported lighting.",
      thumbnailUrl: HERO_BACKGROUND.src,
      contentUrl: "/videos/space-dezain-welcome-30s.mp4",
      duration: "PT30S",
    }),
    {
      "@type": "OfferCatalog",
      name: "Space Dezain 7-Category Product & Material Catalogue",
      url: `${SITE_CONFIG.url}/products`,
      itemListElement: PRODUCT_CATEGORY_PAGES.map((c) => ({
        "@type": "OfferCatalog",
        name: c.title,
        url: `${SITE_CONFIG.url}/products/${c.slug}`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.slice(0, 5).map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homepageSchema} />
      {/* 01. Hero Section */}
      <HeroSection />
      <ServicesShowcase />
      <CorporateClientsStrip />
      <FactoryDirectSection />
      <CatalogPreview />
      <FeaturedProjects />
      <WhyUsAndProcess />
      <ConversionSections />
    </>
  );
}
