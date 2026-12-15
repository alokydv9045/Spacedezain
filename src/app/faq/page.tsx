import type { Metadata } from "next";
import { FAQS } from "@/data/site-data";
import { FaqClient } from "@/components/faq/faq-client";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Interior Design FAQs — Pricing, Timelines & Warranty in Lucknow",
  description:
    "Answers to common questions about 2/3 BHK interior design cost in Lucknow, modular kitchen timelines, BWP plywood, and warranty.",
  alternates: { canonical: "/faq" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
  url: `${SITE_CONFIG.url}/faq`,
};

export default function FaqPage() {
  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <JsonLd data={faqSchema} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-8">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
            Answers &amp; Transparency
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold">
            Frequently Asked Questions
          </h1>
        </div>
        <FaqClient />
      </div>
    </div>
  );
}
