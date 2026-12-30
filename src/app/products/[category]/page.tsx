import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, CheckCircle2, Factory, ShieldCheck } from "lucide-react";
import { CatalogExplorer } from "@/components/catalog/catalog-explorer";
import { OfficeFurnitureExplorer } from "@/components/products/office-furniture-explorer";
import { CorporateClientsStrip } from "@/components/home/corporate-clients-strip";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { ServiceGalleryGrid } from "@/components/services/service-gallery-grid";
import {
  PRODUCT_CATEGORY_PAGES,
  getProductCategoryBySlug,
  getProductsByCategorySlug,
} from "@/data/catalog-data";
import { buildCategoryProductsJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export function generateStaticParams() {
  return PRODUCT_CATEGORY_PAGES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = getProductCategoryBySlug(category);
  if (!meta) return { title: "Category Not Found" };

  return buildPageMetadata({
    title: meta.seoTitle,
    description: meta.seoDescription,
    path: `/products/${meta.slug}`,
    keywords: meta.keywords,
    image: meta.heroImage,
  });
}

async function ProductCategoryContent({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = getProductCategoryBySlug(category);
  if (!meta) notFound();

  const items = getProductsByCategorySlug(meta.slug);

  const categoryFaqs = [
    {
      q: `Are ${meta.title} manufactured in house or sourced directly?`,
      a: `Space Dezain manufactures modular cabinetry, wardrobes, and custom woodwork in house at our Bareilly plant while directly importing select designer furniture and architectural lighting from China, with complete on site installation.`,
    },
    {
      q: `Can sizes, materials, and finishes be customized for my floor plan?`,
      a: `Yes. Every ${meta.title.toLowerCase()} piece is engineered to your site measurements using your choice of core materials (${meta.subcategories.slice(0, 3).join(", ")}) and finishes.`,
    },
    {
      q: `How do I request specs or a custom quote for ${meta.title}?`,
      a: `Click "Enquire" on any item to share your size, variant, or floor plan and book a free consultation with our team for tailored specifications and execution scope.`,
    },
  ];

  const schema = buildCategoryProductsJsonLd({
    categoryName: meta.title,
    description: meta.seoDescription,
    path: `/products/${meta.slug}`,
    items: items.map((p) => ({
      name: p.name,
      sku: p.sku,
      url: `${SITE_CONFIG.url}/products/${meta.slug}#${p.slug}`,
      image: p.image,
      description: p.description,
      material: p.specs.coreMaterial,
      finishOptions: p.specs.finishOptions,
      leadTime: p.specs.factoryLeadTime,
    })),
    faqs: categoryFaqs,
  });

  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={schema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Full Product Catalogue
        </Link>

        {meta.slug === "office-furniture" ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:p-10 shadow-sm">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-micro text-[var(--gold-700)]">{meta.eyebrow}</span>
                  <span className="rounded-full bg-[var(--plum-50)] border border-[var(--plum-100)] px-3 py-0.5 text-[11px] font-semibold text-[var(--plum-700)]">
                    {items.length} Commercial Lines
                  </span>
                </div>
                <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text)] leading-tight">
                  {meta.h1}
                </h1>
                <p data-aeo-summary className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {meta.intro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
                    <Building2 className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                    <span className="text-xs font-semibold text-[var(--text)]">Bulk Corporate Supply</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
                    <Factory className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                    <span className="text-xs font-semibold text-[var(--text)]">In-House Plant Built</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
                    <ShieldCheck className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                    <span className="text-xs font-semibold text-[var(--text)]">Warranty Backed</span>
                  </div>
                </div>

                <div className="pt-1">
                  <ServiceQuoteButton
                    label="Request Corporate Bulk Quote"
                    context="Category Page: Office Furniture"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--plum-900)] shadow-md">
                <Image
                  src={meta.heroImage}
                  alt={meta.h1}
                  fill
                  priority
                  fetchPriority="high"
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>

            <OfficeFurnitureExplorer products={items} />

            <div className="rounded-3xl overflow-hidden border border-[var(--border)]">
              <CorporateClientsStrip />
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-micro text-[var(--gold-700)]">{meta.eyebrow}</span>
                  <span className="rounded-full bg-[var(--plum-50)] border border-[var(--plum-100)] px-3 py-0.5 text-[11px] font-semibold text-[var(--plum-700)]">
                    {items.length} Products
                  </span>
                </div>
                <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
                  {meta.h1}
                </h1>
                <p data-aeo-summary className="text-base text-[var(--text-muted)] leading-relaxed">{meta.intro}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {meta.subcategories.map((sub) => (
                    <span
                      key={sub}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--text)]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--gold-700)]" />
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <ServiceQuoteButton
                label={`Enquire ${meta.title}`}
                context={`Category Page: ${meta.title}`}
              />
            </div>

            <CatalogExplorer lockedCategory={meta.category} />

            {meta.slug === "exterior-louvers" && (
              <div className="pt-4">
                <ServiceGalleryGrid
                  title="Installed Louver, Soffit & Facade Applications"
                  subtitle="Real exterior elevations showing where WPC louvers, fluted soffit ceilings, and facade cladding are installed — click any photo to view full size."
                  images={[
                    {
                      src: "/images/exteriors-and-entrances/main-entrance-double-wooden-door-fluted-ceiling-lanterns.jpeg",
                      alt: "Entrance porch fluted soffit ceiling with double wooden door and warm lanterns",
                      caption: "Entrance Porch Fluted Soffit Ceiling & Main Door",
                    },
                    {
                      src: "/images/exteriors-and-entrances/modern-villa-exterior-facade-glass-balcony-dusk.jpeg",
                      alt: "Modern villa exterior facade with balcony soffit cladding illuminated at dusk",
                      caption: "Modern Villa Balcony Soffit & Facade (Dusk)",
                    },
                    {
                      src: "/images/exteriors-and-entrances/villa-terrace-pergola.jpg",
                      alt: "Rooftop terrace pergola lounge with slatted louver ceiling",
                      caption: "Rooftop Terrace Pergola & Slatted Louver Ceiling",
                    },
                    {
                      src: "/images/exteriors-and-entrances/villa-elevation-daylight.jpg",
                      alt: "Daylight villa elevation showcasing exterior facade cladding",
                      caption: "Full Daylight Residence Facade & Cladding",
                    },
                    {
                      src: "/images/exteriors-and-entrances/colony-gate-modern-cantilever-louver.webp",
                      alt: "Modern cantilevered vertical louver township entrance gate with linear LED soffit",
                      caption: "Cantilevered Vertical Louver & LED Soffit Gate",
                    },
                  ]}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-16 bg-[var(--bg)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="h-96 rounded-3xl border border-[var(--border)] bg-[var(--surface)] animate-pulse" />
          </div>
        </div>
      }
    >
      <ProductCategoryContent params={params} />
    </Suspense>
  );
}
