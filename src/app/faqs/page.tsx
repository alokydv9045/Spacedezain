import { FaqClient } from "@/components/faq/faq-client";
import { JsonLd } from "@/components/seo/json-ld";
import { FAQS } from "@/data/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Frequently Asked Questions — Turnkey Interiors, Plant Visits & Direct Pricing",
  description:
    "Answers about Space Dezain's 15 years of turnkey design and civil construction experience, in-house manufacturing plant, factory visits, materials, and transparent pricing.",
  path: "/faqs",
  keywords: [
    "Space Dezain FAQ",
    "turnkey interior design questions",
    "factory direct kitchen wardrobe questions",
  ],
});

const faqSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
      url: `${SITE_CONFIG.url}/faqs`,
    },
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "FAQs", path: "/faqs" },
    ]),
  ],
};

export default function FaqsPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={faqSchema} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-8">
        <div className="space-y-3">
          <span className="text-micro text-[var(--gold-700)]">
            Answers &amp; Transparency
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
            Frequently Asked Questions
          </h1>
        </div>
        <FaqClient />
      </div>
    </div>
  );
}
