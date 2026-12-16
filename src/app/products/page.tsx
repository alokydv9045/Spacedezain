import { Suspense } from "react";
import { CatalogExplorer } from "@/components/catalog/catalog-explorer";
import { JsonLd } from "@/components/seo/json-ld";
import { PRODUCT_CATEGORY_PAGES } from "@/data/catalog-data";
import { buildCollectionJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Product Catalogue — 7 Categories of Factory-Built Furniture & Interior Materials",
  description:
    "Explore Space Dezain's visual product catalogue across Furniture, Modular Kitchens & Wardrobes, Doors & Windows, Wall Paneling, Ceiling Designs, Flooring & Surfaces, and Lighting & Furnishings. Filter by Room, Material, and Finish.",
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
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={productsSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="text-micro text-[var(--gold-700)]">
            Direct Manufacturing &amp; Material Library
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
            Product &amp; Material Catalogue
          </h1>
          <p className="text-base text-[var(--text-muted)] leading-relaxed">
            Browse factory-built modular kitchens, wardrobes, custom furniture, WPC &amp; marble wall paneling, false ceilings, flooring, doors, windows, and lighting—filter by room, core material, and surface finish, compare side-by-side, or save to your enquiry wishlist.
          </p>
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
