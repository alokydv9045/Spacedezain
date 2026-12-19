import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Privacy Policy — Lead & Floor Plan Data",
  description:
    "How Space Dezain collects, stores, and protects contact details, consultation bookings, and uploaded floor plans.",
  path: "/privacy-policy",
  keywords: ["Space Dezain privacy policy", "floor plan data privacy"],
});

const privacySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Privacy Policy — Space Dezain",
      url: `${SITE_CONFIG.url}/privacy-policy`,
    },
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ]),
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={privacySchema} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3 border-b border-[var(--border)] pb-6">
          <span className="text-micro text-[var(--gold-700)]">Trust &amp; Transparency</span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
            Privacy Policy
          </h1>
          <p data-aeo-summary className="text-sm text-[var(--text-muted)]">
            Effective December 2026 · Space Dezain (`{SITE_CONFIG.domain}`) respects your privacy and uses submitted project details strictly to prepare consultations, factory visits, and interior estimates.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
            1. Information You Share With Us
          </h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            When you request a free consultation, book a factory visit, or submit a contact inquiry, we collect your name, mobile number, city/locality, project scope, optional budget range, and any floor plan or architectural sketch files you choose to upload.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
            2. How We Use Your Data &amp; Floor Plans
          </h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            Uploaded floor plans, plot dimensions, and contact details are reviewed solely by Space Dezain&apos;s in-house civil engineers and designers to prepare layout feasibility, material recommendations, and factory-direct quotes. We never sell or rent client contact data or architectural drawings to third-party brokers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
            3. Analytics &amp; Local Browser Storage
          </h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            We use Vercel Analytics and Speed Insights to measure aggregate page performance without intrusive ad tracking. Product wishlist and comparison selections are stored locally in your browser.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
            4. Contact for Data Requests
          </h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            To update or delete any inquiry or floor plan submission, email{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[var(--plum-700)] hover:underline">
              {SITE_CONFIG.email}
            </a>{" "}
            or call {SITE_CONFIG.phone}. You can also review our{" "}
            <Link href="/terms" className="font-semibold text-[var(--plum-700)] hover:underline">
              Terms &amp; Conditions
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
