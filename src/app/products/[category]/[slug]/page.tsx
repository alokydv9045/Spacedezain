import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Factory } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductDetailActions } from "@/components/products/product-actions";
import { ProductCard } from "@/components/products/product-card";
import {
  PRODUCT_ITEMS,
  getProductBySlugs,
  getProductCategoryBySlug,
  getSimilarProducts,
} from "@/data/catalog-data";
import { buildPageMetadata, buildProductJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return PRODUCT_ITEMS.map((item) => ({
    category: item.categorySlug,
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const product = getProductBySlugs(category, slug);
  if (!product) return { title: "Product Not Found" };

  return buildPageMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/products/${product.categorySlug}/${product.slug}`,
    keywords: product.keywords,
    image: product.image,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const product = getProductBySlugs(category, slug);
  const categoryMeta = getProductCategoryBySlug(category);
  if (!product || !categoryMeta) notFound();

  const similar = getSimilarProducts(product, 3);
  const path = `/products/${product.categorySlug}/${product.slug}`;

  const schema = buildProductJsonLd({
    name: product.name,
    description: product.seoDescription,
    path,
    image: product.image,
    category: product.category,
    material: product.specs.coreMaterial,
    categoryPath: `/products/${categoryMeta.slug}`,
    categoryName: categoryMeta.title,
    finishOptions: product.specs.finishOptions,
    leadTime: product.specs.factoryLeadTime,
  });

  const specRows = [
    { label: "Origin & Sourcing", value: product.sourcingOrigin },
    { label: "Core Material", value: product.specs.coreMaterial },
    { label: "Finish Options", value: product.specs.finishOptions },
    { label: "Hardware & Joinery", value: product.specs.hardwareAndFit },
    { label: "Custom Sizing", value: product.specs.customSizing },
    { label: "Supply & Installation", value: product.specs.supplyAndInstall },
    { label: "Lead Time", value: product.specs.factoryLeadTime },
    { label: "Suitable Rooms", value: product.rooms.join(", ") },
  ];

  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={schema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[var(--text-muted)]">
          <Link
            href={`/products/${categoryMeta.slug}`}
            className="inline-flex items-center gap-1.5 text-[var(--plum-700)] hover:text-[var(--plum-900)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {categoryMeta.title}
          </Link>
          <span>/</span>
          <span className="text-[var(--text)]">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 relative h-80 sm:h-[460px] overflow-hidden rounded-3xl border border-[var(--border)] shadow-xl bg-[var(--plum-900)]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute top-4 left-4 rounded-full bg-[var(--plum-900)]/90 px-3.5 py-1 text-xs font-semibold text-[var(--gold-300)]">
              {product.subGroup}
            </span>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--plum-50)] border border-[var(--plum-100)] px-3 py-1 text-xs font-semibold text-[var(--plum-700)]">
                <Factory className="h-3.5 w-3.5 text-[var(--gold-700)]" />
                {product.sourcingOrigin === "Direct China Import"
                  ? "Direct China Import · Complete On-Site Installation"
                  : "Factory Direct · Zero Middlemen"}
              </span>
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text)] leading-tight">
                {product.name}
              </h1>
              <p className="text-base text-[var(--text-muted)] leading-relaxed">
                {product.description}
              </p>
            </div>

            <ul className="space-y-2.5">
              {product.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2.5 text-sm text-[var(--text)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--success)] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <ProductDetailActions product={product} />

            {/* Technical Specifications */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
              <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--plum-50)]/60">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--plum-700)]">
                  Technical Specifications &amp; Factory Scope
                </h2>
              </div>
              <dl className="divide-y divide-[var(--border)] text-xs sm:text-sm">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-5 py-3"
                  >
                    <dt className="font-semibold text-[var(--text-muted)]">{row.label}</dt>
                    <dd className="sm:col-span-2 font-medium text-[var(--text)]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Similar Products */}
        {similar.length > 0 && (
          <section className="space-y-6 pt-6 border-t border-[var(--border)]">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-micro text-[var(--gold-700)]">
                  Explore Related Configurations
                </span>
                <h2 className="font-editorial text-3xl font-bold text-[var(--text)] mt-1">
                  Similar Factory Solutions
                </h2>
              </div>
              <Link
                href={`/products/${categoryMeta.slug}`}
                className="text-sm font-semibold text-[var(--plum-700)] hover:underline"
              >
                View all {categoryMeta.title}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similar.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
