import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { CatalogExplorer } from "@/components/catalog/catalog-explorer";
import { JsonLd } from "@/components/seo/json-ld";
import {
  PRODUCT_CATEGORY_PAGES,
  PRODUCT_ITEMS,
  getProductsByCategorySlug,
} from "@/data/catalog-data";
import { buildCollectionJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Product & Interior Material Catalogue",
  description:
    "Browse factory-built modular kitchens, wardrobes, furniture, WPC paneling, ceilings, flooring & lighting. Filter by room, material, and finish.",
  path: "/products",
  keywords: [
    "modular kitchen catalogue",
    "custom furniture online catalogue",
    "WPC fluted panels catalogue",
    "uPVC aluminium windows doors",
    "SPC flooring quartz slabs",
  ],
});

const productsSchema = buildCollectionJsonLd({
  name: "Space Dezain Product & Manufacturing Catalogue",
  description:
    "7-category visual product and interior material catalogue engineered and supplied directly by Space Dezain.",
  path: "/products",
  items: PRODUCT_CATEGORY_PAGES.map((c) => ({
    name: c.title,
    path: `/products/${c.slug}`,
    image: c.heroImage,
  })),
});

export default function ProductsHubPage() {
  return (
    <div className="py-14 bg-[var(--bg)]">
      <JsonLd data={productsSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <span className="text-micro text-[var(--gold-700)]">
              {PRODUCT_ITEMS.length} Architectural &amp; Furniture Products · {PRODUCT_CATEGORY_PAGES.length} Categories
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
              Product Showroom &amp; Material Catalogue
            </h1>
            <p data-aeo-summary className="text-base text-[var(--text-muted)] leading-relaxed">
              Explore physical furniture pieces, modular kitchens, wardrobes, waterproof doors, uPVC windows, fluted wall panels, false ceilings, flooring, and architectural lighting—manufactured in-house at our Bareilly plant and delivered across entire Uttar Pradesh and Uttarakhand with SKU specs, size options, finishes, and side-by-side comparison.
            </p>
          </div>
        </div>

        {/* 7-Category Visual Quick-Jump Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {PRODUCT_CATEGORY_PAGES.map((cat) => {
            const count = getProductsByCategorySlug(cat.slug).length;
            return (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2.5 hover:border-[var(--plum-300)] hover:shadow-md transition-all"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--plum-900)] mb-2">
                  <Image
                    src={cat.heroImage}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 768px) 45vw, 180px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs font-bold text-[var(--text)] group-hover:text-[var(--plum-700)] leading-snug line-clamp-2">
                  {cat.title}
                </p>
                <p className="text-[10px] font-semibold text-[var(--gold-700)] mt-0.5">
                  {count} Products
                </p>
              </Link>
            );
          })}
        </div>

        <Suspense
          fallback={
            <div className="h-96 rounded-3xl border border-[var(--border)] bg-[var(--surface)] animate-pulse" />
          }
        >
          <CatalogExplorer />
        </Suspense>
      </div>
    </div>
  );
}
