import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Factory, MapPin, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { MANUFACTURING_CAPABILITIES } from "@/data/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "All-Kinds Interior & Furniture Manufacturing Plant",
  description:
    "Explore Space Dezain's in-house plant handling all kinds of custom manufacturing, modular kitchens, wardrobes, sofas, beds, doors, paneling & commercial fixtures across entire Uttar Pradesh and Uttarakhand.",
  path: "/manufacturing",
  keywords: [
    "modular kitchen manufacturing plant",
    "in house furniture factory",
    "CNC edge banding wardrobe manufacturer",
    "custom furniture manufacturing UP Uttarakhand",
  ],
});

const manufacturingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Space Dezain In-House Manufacturing Facility",
      url: `${SITE_CONFIG.url}/manufacturing`,
      mainEntity: { "@id": `${SITE_CONFIG.url}/#business` },
    },
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Manufacturing Facility", path: "/manufacturing" },
    ]),
  ],
};

export default function ManufacturingFacilityPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={manufacturingSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--gold-500)]/40 bg-[var(--plum-50)] px-3.5 py-1.5 text-xs font-semibold text-[var(--plum-700)]">
              <Factory className="h-3.5 w-3.5 text-[var(--gold-700)]" />
              Direct Manufacturer · Single-Window System
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)] leading-tight">
              In-House Plant for All Kinds of Custom Interior &amp; Furniture Manufacturing
            </h1>
            <p data-aeo-summary className="text-base text-[var(--text-muted)] leading-relaxed">
              Space Dezain runs its own manufacturing facility alongside in-house civil engineers and interior designers, handling all kinds of custom manufacturing under one roof: modular kitchens, wardrobes, sofas, hydraulic beds, dining sets, office workstations, wooden &amp; WPC doors, fluted wall paneling, and bespoke commercial fixtures. We deliver and install across {SITE_CONFIG.serviceRadius} straight from our factory with zero middlemen.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <ServiceQuoteButton label="Get Factory-Direct Quote" context="Manufacturing Page: Factory Quote" />
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] hover:bg-[var(--plum-50)] transition-colors"
              >
                Explore Factory Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-80 sm:h-[440px] overflow-hidden rounded-3xl border border-[var(--border)] shadow-xl bg-[var(--plum-900)]">
            <Image
              src="/images/factory/factory-machinery-laminate-press-floor.jpeg"
              alt="Space Dezain Bareilly manufacturing plant floor with cold press, CNC machines and stacked calibrated plywood"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#33071F]/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#33071F]/90 backdrop-blur-md p-4 text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                  In-House Bareilly Plant
                </p>
                <p className="text-sm font-semibold mt-0.5">{SITE_CONFIG.plantAddress}</p>
              </div>
              <ShieldCheck className="h-6 w-6 text-[var(--gold-500)] shrink-0" />
            </div>
          </div>
        </div>

        {/* Plant Facility Views */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-micro text-[var(--gold-700)]">Bareilly Manufacturing Hub</span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-1">
                Inside Our Studio &amp; Plant
              </h2>
            </div>
            <p className="text-xs font-semibold text-[var(--plum-700)]">{SITE_CONFIG.plantAddress}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-6 relative h-72 sm:h-96 overflow-hidden rounded-3xl border border-[var(--border)] shadow-sm">
              <Image
                src="/images/factory/factory-panel-saw-cutting-bay.jpeg"
                alt="Technicians operating Altendorf sliding table panel saw inside Space Dezain Bareilly plant"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="md:col-span-6 relative h-72 sm:h-96 overflow-hidden rounded-3xl border border-[var(--border)] shadow-sm">
              <Image
                src="/images/factory/factory-upholstery-sofa-workshop.jpeg"
                alt="In-house sofa and custom upholstery workshop bay with timber frames and finished L-shaped sectional"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* 4 Plant Capabilities */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <span className="text-micro text-[var(--gold-700)]">Production Workflow</span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
              Inside Our Manufacturing Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MANUFACTURING_CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--plum-700)] text-xs font-bold text-white">
                    {cap.code}
                  </span>
                  <span className="text-xs font-semibold text-[var(--gold-700)]">{cap.spec}</span>
                </div>
                <h3 className="font-editorial text-2xl font-bold text-[var(--text)]">{cap.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Direct Pricing vs Traditional Contractors */}
        <section className="rounded-3xl bg-[var(--plum-900)] text-white p-8 sm:p-12 border border-[var(--gold-500)]/35 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-300)]">
              Why Factory-Direct Matters
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold">
              Zero Middlemen, Calibrated Materials &amp; Single-Window Execution
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--plum-100)]">
              {[
                "Inspect BWP 710 plywood, HDHMR density, acrylic/PU finishes & hardware before order lock",
                "Site civil work runs in parallel with factory joinery, saving weeks on handover schedules",
                "Clear factory-direct pricing eliminates third-party dealer & broker commissions",
                "Also includes direct China import of designer lighting & luxury furniture, from supply to complete on-site installation",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--gold-500)] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/imports"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold-300)] hover:text-white transition-colors"
              >
                Explore Direct China Imports &amp; On-Site Installation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-white/[0.06] p-6 space-y-4">
            <p className="flex items-start gap-2.5 text-sm text-[var(--plum-50)]">
              <MapPin className="h-5 w-5 text-[var(--gold-300)] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white block">Plant: {SITE_CONFIG.plantAddress}</strong>
              </span>
            </p>
            <div className="flex flex-wrap gap-3">
              <ServiceQuoteButton
                label="Book Free Consultation"
                context="Manufacturing CTA: Free Consultation"
                variant="gold"
              />
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-xs font-semibold text-white hover:bg-white/20"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </section>

        {/* AEO Semantic HTML Comparison Table */}
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-micro text-[var(--gold-700)]">Direct Factory vs. Traditional Model</span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)]">
              Why Single-Window Manufacturing Beats Multi-Vendor Contracting
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--plum-900)]">
                  <th className="py-3 pr-4 font-bold">Parameter</th>
                  <th className="py-3 px-4 font-bold bg-[var(--plum-50)] rounded-tl-xl">Space Dezain (In-House Plant)</th>
                  <th className="py-3 pl-4 font-bold text-[var(--text-muted)]">Traditional Contractor + Sub-Vendors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-semibold text-[var(--text)]">Pricing &amp; Margins</th>
                  <td className="py-3.5 px-4 bg-[var(--plum-50)]/50 text-[var(--text)]">Factory-direct pricing with zero middleman or broker commissions</td>
                  <td className="py-3.5 pl-4 text-[var(--text-muted)]">Layered dealer, carpenter, and sub-vendor markups</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-semibold text-[var(--text)]">Engineering &amp; Design</th>
                  <td className="py-3.5 px-4 bg-[var(--plum-50)]/50 text-[var(--text)]">Qualified in-house civil engineers and interior designers</td>
                  <td className="py-3.5 pl-4 text-[var(--text-muted)]">Disconnected designer and site-level labour coordination</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-semibold text-[var(--text)]">Joinery &amp; Finish Precision</th>
                  <td className="py-3.5 px-4 bg-[var(--plum-50)]/50 text-[var(--text)]">CNC sizing, edge-banding, and PU/Acrylic finishing in Bareilly plant</td>
                  <td className="py-3.5 pl-4 text-[var(--text-muted)]">On-site hand cutting with dust, noise, and uneven edge finishes</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-semibold text-[var(--text)]">Project Accountability</th>
                  <td className="py-3.5 px-4 bg-[var(--plum-50)]/50 text-[var(--text)]">Single-window ownership from civil layout to final installation</td>
                  <td className="py-3.5 pl-4 text-[var(--text-muted)]">Finger-pointing across separate kitchen, civil, and lighting vendors</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-semibold text-[var(--text)]">Time Factor &amp; Delivery</th>
                  <td className="py-3.5 px-4 bg-[var(--plum-50)]/50 text-[var(--text)]">Parallel factory production alongside site work cuts delivery timelines with locked milestone dates</td>
                  <td className="py-3.5 pl-4 text-[var(--text-muted)]">Sequential on-site delays, labour dependency, and missed handover dates</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-semibold text-[var(--text)]">Transparency &amp; Billing</th>
                  <td className="py-3.5 px-4 bg-[var(--plum-50)]/50 text-[var(--text)]">Itemized BOQ, pre-approved core boards/hardware, and stage-wise billing with zero hidden surprises</td>
                  <td className="py-3.5 pl-4 text-[var(--text-muted)]">Vague lump-sum estimates, mid-project cost escalations, and unverified material swaps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
