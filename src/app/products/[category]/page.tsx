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
import { buildCollectionJsonLd, buildPageMetadata } from "@/lib/seo";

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

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = getProductCategoryBySlug(category);
  if (!meta) notFound();

  const items = getProductsByCategorySlug(meta.slug);

  const schema = buildCollectionJsonLd({
    name: `${meta.title} — Space Dezain`,
    description: meta.seoDescription,
    path: `/products/${meta.slug}`,
    items: items.map((p) => ({
      name: p.name,
      path: `/products/${meta.slug}?q=${encodeURIComponent(p.name)}`,
      image: p.image,
    })),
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
            <span className="text-micro text-[var(--gold-700)]">{meta.eyebrow}</span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
              {meta.h1}
            </h1>
            <p className="text-base text-[var(--text-muted)] leading-relaxed">{meta.intro}</p>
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
            label={`Get ${meta.title} Quote`}
            context={`Category Page: ${meta.title}`}
          />
        </div>

        <Suspense
          fallback={
            <div className="h-96 rounded-3xl border border-[var(--border)] bg-[var(--surface)] animate-pulse" />
          }
        >
          <CatalogExplorer lockedCategory={meta.category} />
        </Suspense>
      </div>
    </div>
  );
}
