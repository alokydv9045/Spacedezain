import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { PROJECTS } from "@/data/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Photos & Visual Gallery — Completed Residences, Kitchens & Commercial Spaces",
  description:
    "Explore Space Dezain's turnkey residential, modular kitchen, wardrobe, wall paneling, commercial salon, and executive office photography.",
  path: "/photos",
  keywords: [
    "Space Dezain photo gallery",
    "modular kitchen interior photos",
    "turnkey home interior photography",
  ],
});

const gallerySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ImageGallery",
      name: "Space Dezain Completed Interiors Gallery",
      url: `${SITE_CONFIG.url}/photos`,
      associatedMedia: PROJECTS.map((p) => ({
        "@type": "ImageObject",
        name: p.title,
        contentUrl: `${SITE_CONFIG.url}${p.image}`,
      })),
    },
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Gallery", path: "/photos" },
    ]),
  ],
};

export default function PhotosPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={gallerySchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <span className="text-micro text-[var(--gold-700)]">
              Visual Archive
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
              Project Photography Gallery
            </h1>
            <p className="text-sm text-[var(--text-muted)]">
              Completed kitchens, master suites, commercial spaces, and custom joinery from Space Dezain.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)]"
          >
            Browse 7-Category Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((item) => (
            <Link
              key={item.slug}
              href={`/projects/${item.slug}`}
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--plum-300)] hover:shadow-md transition-all"
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4 flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text)] group-hover:text-[var(--plum-700)]">
                  {item.title}
                </span>
                <span className="text-[var(--gold-700)] font-semibold">{item.category}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
