import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  LampCeiling,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sofa,
  Wrench,
} from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { getImportedProducts } from "@/data/catalog-data";
import { DIRECT_IMPORT_WORKFLOW, IMPORT_FAQS } from "@/data/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title:
    "Direct China Imports — Designer Lighting & Premium Furniture with On-Site Installation",
  description:
    "Space Dezain directly imports designer lighting, chandeliers, and premium furniture from China—handling everything from factory sourcing and protected transit to complete on-site installation.",
  path: "/imports",
  keywords: [
    "direct China furniture import India",
    "imported designer lighting with installation",
    "China imported chandeliers supplier",
    "luxury imported sofas and dining tables",
    "Space Dezain direct imports",
  ],
  image: "/images/foyer-hall-and-panels/double-height-foyer-crystal-chandelier-3d-wall.jpeg",
});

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
    eyebrow: "Curated Luxury Living, Dining & Bedroom Pieces",
    title: "Direct China-Imported Premium Furniture",
    description:
      "Alongside our in-house manufacturing plant, we directly import curated luxury sectionals, accent lounge chairs, sintered-stone & marble dining sets, and statement consoles without showroom markups.",
    items: [
      "Curved bouclé & top-grain leather sectional sofas",
      "Sculptural accent lounge chairs & center coffee tables",
      "Sintered-stone & Italian marble 6/8/10-seater dining sets",
      "Statement foyer consoles & designer bar stools",
    ],
  },
];

const IMPORT_SHOWCASE_GALLERY = [
  {
    title: "Double-Height & Crystal Chandeliers",
    subtitle: "Rigging, driver prep & 3000K warm dimming included",
    image: "/images/foyer-hall-and-panels/double-height-foyer-crystal-chandelier-3d-wall.jpeg",
    href: "/products/lighting-and-furnishings/imported-designer-chandeliers",
  },
  {
    title: "Luxury Living & Statement Sofas",
    subtitle: "Direct China sourcing with white-glove placement",
    image: "/images/home-theaters/home-theater-recliner-seating-front-loungers.jpeg",
    href: "/products/furniture/imported-designer-furniture",
  },
  {
    title: "Home Theater Recliners & Loungers",
    subtitle: "Motorized cinema seating & complete on-site setup",
    image: "/images/home-theaters/home-theater-tier-recliners-brass-inlay-acoustic-paneling.jpeg",
    href: "/products/furniture/imported-designer-furniture",
  },
  {
    title: "Retractable Fandeliers & Architectural Lights",
    subtitle: "CRI 90+ statement ceiling fixtures & site installation",
    image: "/images/ceilings-and-lighting/ceiling-retractable-crystal-fandelier-cove-light.jpeg",
    href: "/products/lighting-and-furnishings/imported-architectural-lighting",
  },
];

export default function DirectImportsPage() {
  const importedProducts = getImportedProducts();

  const importsSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_CONFIG.url}/imports#service`,
        name: "Direct China Import of Designer Lighting & Premium Furniture",
        description:
          "We directly import premium furniture and designer lighting from China, handling everything from supply to complete on-site installation.",
        provider: { "@id": `${SITE_CONFIG.url}/#business` },
        areaServed: "IN",
      },
      {
        "@type": "FAQPage",
        mainEntity: IMPORT_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Direct China Imports", path: "/imports" },
      ]),
    ],
  };

  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={importsSchema} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 01. Editorial Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--gold-500)]/45 bg-[var(--plum-50)] px-3.5 py-1.5 text-xs font-semibold text-[var(--plum-700)]">
              <PackageCheck className="h-3.5 w-3.5 text-[var(--gold-700)]" />
              Direct China Import · Supply to Complete On-Site Installation
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)] leading-tight">
              Direct China Imports: Designer Lighting &amp; Premium Furniture
            </h1>
            <p className="text-base text-[var(--text-muted)] leading-relaxed">
              We also directly import premium furniture and designer lighting from China, alongside our full-scale furniture solutions and complete on-site installation—giving your home or commercial project statement pieces without showroom middleman markups.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
                <p className="font-editorial text-lg sm:text-xl font-bold text-[var(--plum-700)]">
                  Direct
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">China Factory Sourcing</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
                <p className="font-editorial text-lg sm:text-xl font-bold text-[var(--plum-700)]">
                  220–240V
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">India Driver QC</p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
                <p className="font-editorial text-lg sm:text-xl font-bold text-[var(--plum-700)]">
                  On-Site
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">Full Installation</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ServiceQuoteButton
                label="Request Import Catalogue & Quote"
                context="Imports Page: Lighting & Furniture"
              />
              <a
                href={buildWhatsAppUrl(
                  "Hi Space Dezain, I'm interested in your direct China-imported designer lighting and luxury furniture with on-site installation."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[var(--accent-whatsapp)] px-5 text-sm font-semibold text-white hover:brightness-95 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Import Team
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-3xl border border-[var(--border)] shadow-xl bg-[var(--plum-900)]">
            <div className="relative h-72 sm:h-[380px] w-full">
              <Image
                src="/images/foyer-hall-and-panels/double-height-foyer-crystal-chandelier-3d-wall.jpeg"
                alt="Direct China-imported double-height crystal chandelier and 3D backlit wall installation by Space Dezain"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="border-t border-white/10 bg-[#33071F] p-5 text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                  End-to-End Accountability
                </p>
                <p className="text-sm font-semibold mt-0.5">
                  From China factory crating &amp; customs to complete on-site ceiling rigging and setup
                </p>
              </div>
              <ShieldCheck className="h-6 w-6 text-[var(--gold-500)] shrink-0" />
            </div>
          </div>
        </section>

        {/* 02. Two Core Import Pillars */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {IMPORT_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9 space-y-5 shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--plum-700)] text-white shrink-0">
                    <Icon className="h-5 w-5 text-[var(--gold-300)]" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
                      {pillar.eyebrow}
                    </p>
                    <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
                      {pillar.title}
                    </h2>
                  </div>
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {pillar.description}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text)]">
                      <CheckCircle2 className="h-4 w-4 text-[var(--success)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>

        {/* 03. Curated Photo Showcase */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-micro text-[var(--gold-700)]">Visual Highlights</span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
                Imported Designer Collections Ready to Specify
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[var(--plum-700)] hover:underline shrink-0"
            >
              Browse Full 7-Category Catalogue &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {IMPORT_SHOWCASE_GALLERY.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden hover:border-[var(--plum-300)] hover:shadow-md transition-all"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-[11px] font-semibold text-[var(--gold-700)]">
                    {card.subtitle}
                  </p>
                  <h3 className="font-editorial text-lg font-bold text-[var(--text)] group-hover:text-[var(--plum-700)]">
                    {card.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 04. 4-Step Supply to On-Site Installation Process */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <span className="text-micro text-[var(--gold-700)]">
              End-to-End Execution
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
              How We Handle Supply to Complete On-Site Installation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIRECT_IMPORT_WORKFLOW.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--plum-700)] text-xs font-bold text-white">
                    {step.step}
                  </span>
                  <Wrench className="h-4 w-4 text-[var(--gold-700)]" />
                </div>
                <h3 className="font-editorial text-xl font-bold text-[var(--text)]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 05. Interactive Imported Products Grid */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <span className="text-micro text-[var(--gold-700)]">
              Compare, Shortlist &amp; Enquire
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
              Featured China-Imported Lighting &amp; Furniture Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {importedProducts.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>

        {/* 06. Import FAQs */}
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--plum-50)]/65 p-7 sm:p-10 space-y-6">
          <div className="max-w-2xl">
            <span className="text-micro text-[var(--gold-700)]">Import &amp; Installation FAQs</span>
            <h2 className="font-editorial text-3xl font-bold text-[var(--text)] mt-1">
              Common Questions on Direct China Imports
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {IMPORT_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2"
              >
                <h3 className="font-editorial text-lg font-bold text-[var(--text)]">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 07. Final Conversion Banner */}
        <section className="rounded-3xl bg-[var(--plum-700)] border border-[var(--gold-500)]/40 p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-300)]">
              Residential, Villa &amp; Commercial Sourcing
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold">
              Looking for Imported Chandeliers or Luxury Furniture?
            </h2>
            <p className="text-base text-[var(--plum-100)] leading-relaxed">
              We also import designer lighting and furniture directly from China, handling everything from supply to complete on-site installation. Share your floor plan or lighting schedule for a curated quote.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <ServiceQuoteButton
              label="Book Import Consultation"
              context="Imports Bottom CTA"
              variant="gold"
            />
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              Contact &amp; Map
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
