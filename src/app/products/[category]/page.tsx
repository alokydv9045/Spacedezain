import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { CatalogExplorer } from "@/components/catalog/catalog-explorer";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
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
      q: `Are ${meta.title} manufactured in-house or sourced directly?`,
      a: `Space Dezain manufactures modular cabinetry, wardrobes, and custom woodwork in-house at our Bareilly plant while directly importing select designer furniture and architectural lighting from China—with complete on-site installation.`,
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
