import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  LampCeiling,
  Layers,
  ShieldCheck,
  Sofa,
  Wrench,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ImportsShowcaseClient } from "@/components/imports/imports-showcase-client";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/products/product-card";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { getImportedProducts } from "@/data/catalog-data";
import { DIRECT_IMPORT_WORKFLOW, IMPORT_FAQS } from "@/data/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildSpeakableSpec } from "@/lib/seo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Direct China Imports — Furniture & Lighting",
  description:
    "45+ curated direct China-imported luxury beds, marble center tables, carved living sets, chandeliers & decor with full on-site installation.",
  path: "/imports",
  keywords: [
    "luxurious import from China",
    "direct China furniture import India",
    "imported designer lighting with installation",
    "China imported chandeliers supplier",
    "luxury sculptural beds and marble center tables",
    "Space Dezain direct imports",
  ],
  image: "/images/imports/center-tables/center-table-004.jpg",
});

const IMPORT_STATS = [
  { value: "45+", label: "Curated Import Models" },
  { value: "7", label: "Signature Collections" },
  { value: "220–240V", label: "India-Tested Lighting" },
  { value: "100%", label: "Supply to On-Site Install" },
];

const IMPORT_PILLARS = [
  {
    icon: LampCeiling,
    eyebrow: "Statement Architectural & Decorative Lights",
    title: "Direct China-Imported Designer Lighting",
    description:
      "Double-height crystal & alabaster chandeliers, sculptural dining pendants, 48V magnetic tracks, and warm architectural wall sconces—tested for 220–240V India compatibility and rigged cleanly on-site.",
    items: [
      "Double-height foyer chandeliers & staircase cascades",
      "Alabaster, fluted glass & brushed brass dining pendants",
      "Designer bedside wall sconces & vanity mirror lights",
      "CRI 90+ magnetic tracks & recessed architectural profiles",
    ],
  },
  {
    icon: Sofa,
    eyebrow: "Curated Luxury Living, Dining & Bedroom Suites",
    title: "Direct China-Imported Premium Furniture & Decor",
    description:
      "Alongside our in-house Bareilly manufacturing plant, we directly import sculptural luxury beds, BM Casa & French carved living sets, onyx center tables, and Castilian crystal decor without showroom markups.",
    items: [
      "Architectural sculptural & brass-inlay master suite beds",
      "Onyx, Italian marble & smoked-glass center tables",
      "Massa Home, Massa Casa & Mansion Casa carved salons",
      "Castilian crystal bowls, urns & statement foyer decor",
    ],
  },
];

const importsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}/imports#webpage`,
      url: `${SITE_CONFIG.url}/imports`,
      name: "Luxurious Import from China — Space Dezain",
      isPartOf: { "@id": `${SITE_CONFIG.url}/#website` },
      speakable: buildSpeakableSpec(),
    },
    {
      "@type": "Service",
      "@id": `${SITE_CONFIG.url}/imports#service`,
      name: "Luxurious Import from China — Furniture, Lighting & Decor with On-Site Installation",
      serviceType: "Direct International Furniture & Designer Lighting Import & Installation",
      provider: { "@id": `${SITE_CONFIG.url}/#business` },
      areaServed: { "@type": "Country", name: "India" },
      url: `${SITE_CONFIG.url}/imports`,
      description:
        "Space Dezain directly imports luxury furniture, sculptural beds, marble center tables, French carved salons, designer chandeliers, and crystal decor from China—handling supply through complete on-site installation.",
    },
    {
      "@type": "FAQPage",
      mainEntity: IMPORT_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Luxurious Import from China", path: "/imports" },
    ]),
  ],
};

export default function DirectImportsPage() {
  const importedProducts = getImportedProducts();

  return (
    <div className="py-12 sm:py-16 bg-[var(--bg)]">
      <JsonLd data={importsSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 01. Editorial Hero + Multi-Photo Luxury Collage */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal variant="left" className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--gold-500)]/45 bg-[var(--plum-50)] px-3.5 py-1.5 text-xs font-semibold text-[var(--plum-700)]">
              <Globe className="h-3.5 w-3.5 text-[var(--gold-700)]" />
              Direct China Sourcing · Supply to Complete On-Site Installation
            </span>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-bold text-[var(--text)] leading-[1.08]">
              Luxurious Import from China
            </h1>

            <p data-aeo-summary className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
              We directly import premium furniture, sculptural beds, Italian marble center tables, French carved living salons, designer chandeliers, and Castilian crystal decor from China—handling everything from factory sourcing and crate protection to complete on-site installation.
            </p>

            <div className="rounded-2xl border border-[var(--plum-100)] bg-[var(--plum-50)]/75 p-4 text-sm text-[var(--plum-900)] font-medium">
              Hum China se luxury furniture, designer lights aur decor direct import bhi karte hain—aur supply se lekar complete on-site installation tak sab khud handle karte hain.
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <ServiceQuoteButton
                label="Request Import Quote"
                context="Imports Page: Request Import Quote"
              />
              <a
                href={buildWhatsAppUrl(
                  "Hi Space Dezain, I'm interested in your Luxurious Import from China collections (furniture, beds, center tables & designer lighting) with complete on-site installation."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--plum-300)] hover:bg-[var(--plum-50)] transition-colors"
              >
                <FaWhatsapp className="h-4 w-4 text-[#16A34A]" />
                WhatsApp Catalog
              </a>
            </div>
          </Reveal>

          {/* 3-Card Architectural Visual Collage */}
          <Reveal variant="right" delay={0.08} className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              <div className="col-span-12 group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--plum-900)] shadow-xl">
                <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                  <Image
                    src="/images/imports/center-tables/center-table-001.jpg"
                    alt="Direct China-imported curved sectional sofa and nested marble coffee tables"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#33071F]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-white">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--gold-300)]">
                        Modern Living &amp; Center Tables
                      </span>
                      <p className="text-sm font-semibold mt-0.5">
                        Zero Middlemen · White-Glove On-Site Assembly
                      </p>
                    </div>
                    <ShieldCheck className="h-6 w-6 text-[var(--gold-500)] shrink-0" />
                  </div>
                </div>
              </div>

              <div className="col-span-6 group relative h-44 sm:h-52 overflow-hidden rounded-2xl border border-[var(--border)] shadow-md">
                <Image
                  src="/images/imports/luxury-beds/luxury-bed-010.jpg"
                  alt="China-imported sculptural brass-inlay suede master bedroom bed"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#33071F]/85 px-2.5 py-1 text-[10px] font-semibold text-[var(--gold-300)]">
                  92 Luxury Beds
                </span>
              </div>

              <div className="col-span-6 group relative h-44 sm:h-52 overflow-hidden rounded-2xl border border-[var(--border)] shadow-md">
                <Image
                  src="/images/imports/massa-home-carving/massa-home-carving-003.jpg"
                  alt="Massa Home French carved living room set with crystal chandelier"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#33071F]/85 px-2.5 py-1 text-[10px] font-semibold text-[var(--gold-300)]">
                  French Carving &amp; Chandeliers
                </span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 02. 4-Metric Trust Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {IMPORT_STATS.map((stat, idx) => (
            <Reveal key={stat.label} variant="up" delay={idx * 0.06}>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 text-center shadow-xs hover:border-[var(--plum-300)] transition-colors">
                <p className="font-editorial text-2xl sm:text-4xl font-bold text-[var(--plum-700)]">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[var(--text-muted)] mt-1">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </section>

        {/* 03. Interactive 7-Collection Explorer */}
        <section className="space-y-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-1.5 text-micro text-[var(--gold-700)]">
                  <Layers className="h-3.5 w-3.5" />
                  7 Imported Collections · 45 Curated Pieces
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)]">
                  Browse Curated China Import Collections
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md">
                Select any collection below to preview imported pieces, inspect high-resolution details, or request direct import pricing.
              </p>
            </div>
          </Reveal>

          <ImportsShowcaseClient />
        </section>

        {/* 04. Two Core Import Pillars */}
        <section className="space-y-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-micro text-[var(--gold-700)]">What We Import Directly</span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
                Designer Lighting &amp; Luxury Furniture Under One Window
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {IMPORT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} variant="up" delay={idx * 0.08}>
                  <div className="h-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8 space-y-5 shadow-xs hover:border-[var(--plum-300)] transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--plum-50)] text-[var(--plum-700)] border border-[var(--plum-100)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
                        {pillar.eyebrow}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      {pillar.description}
                    </p>
                    <ul className="space-y-2.5 pt-1">
                      {pillar.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text)]">
                          <CheckCircle2 className="h-4 w-4 text-[var(--gold-700)] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 05. 4-Step End-to-End Execution Process */}
        <section className="rounded-3xl bg-[var(--plum-900)] text-white p-8 sm:p-12 border border-[var(--gold-500)]/35 space-y-8">
          <Reveal>
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-300)]">
                <Wrench className="h-3.5 w-3.5" />
                Zero Hassle Execution
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold">
                From China Sourcing to Complete On-Site Installation
              </h2>
              <p className="text-sm text-[var(--plum-100)]">
                We don&apos;t drop crates at your gate—our electricians, carpenters, and site engineers uncrate, assemble, test, and install every fixture cleanly.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIRECT_IMPORT_WORKFLOW.map((item, idx) => (
              <Reveal key={item.step} variant="up" delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-white/15 bg-white/[0.06] p-6 space-y-3 hover:bg-white/[0.09] transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--gold-500)] text-xs font-bold text-[var(--plum-900)]">
                      {item.step}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                      Stage {item.step}
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[var(--plum-100)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 06. Ready-to-Quote Import SKUs */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-micro text-[var(--gold-700)]">Direct Import Specifications</span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
                Imported Furniture &amp; Lighting Catalog
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)]"
            >
              Browse All 7 Categories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {importedProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>

        {/* 07. Import FAQs */}
        <section className="space-y-6">
          <div className="max-w-2xl">
            <span className="text-micro text-[var(--gold-700)]">Frequently Asked Questions</span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
              Direct China Import &amp; Installation FAQs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {IMPORT_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2 shadow-xs"
              >
                <h3 className="font-editorial text-lg font-bold text-[var(--text)]">{faq.q}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 08. Bottom CTA */}
        <Reveal variant="scale">
          <section className="rounded-3xl bg-[var(--plum-700)] border border-[var(--gold-500)]/45 p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-300)]">
                Single-Window Supply + Installation
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold">
                Planning to import designer lights or luxury furniture for your project?
              </h2>
              <p className="text-sm text-[var(--plum-100)]">
                Share your floor plan, chandelier ceiling height, or room moodboard—we&apos;ll curate direct-import options from our China catalog collections and manage installation end-to-end.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <ServiceQuoteButton
                label="Get Import & Install Quote"
                context="Imports Page CTA"
                variant="gold"
              />
              <Link
                href="/manufacturing"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                View In-House Plant
              </Link>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
