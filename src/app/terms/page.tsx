import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions — Service Scope",
  description:
    "Terms governing Space Dezain consultations, site measurements, factory-built modular orders, and direct China import installations.",
  path: "/terms",
  keywords: ["Space Dezain terms and conditions", "turnkey interior terms"],
});

const termsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Terms & Conditions — Space Dezain",
      url: `${SITE_CONFIG.url}/terms`,
    },
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Terms & Conditions", path: "/terms" },
    ]),
  ],
};

export default function TermsPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={termsSchema} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3 border-b border-[var(--border)] pb-6">
          <span className="text-micro text-[var(--gold-700)]">Service Standards</span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
            Terms &amp; Conditions
          </h1>
          <p data-aeo-summary className="text-sm text-[var(--text-muted)]">
            Effective December 2026 · These terms outline how Space Dezain provides estimates, factory-built modular manufacturing, turnkey civil execution, and direct import installations.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
            1. Indicative Estimates &amp; Site Verification
          </h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            Price ranges, timelines, and material specs displayed on {SITE_CONFIG.domain} are indicative references. Final BOQs (Bill of Quantities), dimensions, and handover schedules are confirmed in writing after on-site civil inspection by our engineers and material sign-off.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
            2. Custom Manufacturing &amp; Direct Imports
          </h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            Modular kitchens, wardrobes, and custom furniture manufactured at our Bareilly plant ({SITE_CONFIG.plantAddress}) are built strictly to approved 2D/3D drawings. Direct China-imported furniture and designer lighting orders include supply, transit protection, and on-site installation by our team.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
            3. Intellectual Property &amp; Enquiries
          </h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            All project photography, architectural reels, and catalog layouts on this website belong to Space Dezain. For clarifications, contact{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[var(--plum-700)] hover:underline">
              {SITE_CONFIG.email}
            </a>{" "}
            or review our{" "}
            <Link href="/privacy-policy" className="font-semibold text-[var(--plum-700)] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
