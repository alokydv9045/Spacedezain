import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GalleryClient } from "@/components/gallery/gallery-client";
import { JsonLd } from "@/components/seo/json-ld";
import { GALLERY_PHOTOS, GALLERY_VIDEOS } from "@/data/gallery-data";
import { PROJECTS } from "@/data/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Photos & Video Gallery — Completed Residences, Kitchens, Wardrobes & Walkthroughs",
  description:
    "Explore Space Dezain's categorized photo and video gallery spanning modular kitchens, wardrobes, bedrooms, home theaters, ceilings, foyers, villa exteriors, and commercial interiors.",
  path: "/photos",
  keywords: [
    "Space Dezain photo gallery",
    "interior design video walkthroughs",
    "modular kitchen interior photos",
    "walk in wardrobe and home theater photos",
    "turnkey home interior photography",
  ],
});

const gallerySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ImageGallery",
      name: "Space Dezain Complete Interior & Architecture Gallery",
      url: `${SITE_CONFIG.url}/photos`,
      associatedMedia: GALLERY_PHOTOS.map((p) => ({
        "@type": "ImageObject",
        name: p.title,
        about: p.category,
        contentUrl: `${SITE_CONFIG.url}${p.src}`,
      })),
    },
    {
      "@type": "ItemList",
      name: "Space Dezain Interior Video Walkthroughs",
      itemListElement: GALLERY_VIDEOS.map((v, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "VideoObject",
          name: v.title,
          description: v.description,
          contentUrl: `${SITE_CONFIG.url}${v.src}`,
        },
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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <span className="text-micro text-[var(--gold-700)]">
              Visual Archive · {GALLERY_PHOTOS.length} Photos &amp; {GALLERY_VIDEOS.length} Videos
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
              Photo &amp; Video Gallery
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">
              Browse completed modular kitchens, wardrobes, master suites, private home theaters, false ceilings, foyers, exteriors, and commercial offices—organized by category.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)]"
            >
              Case Studies <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--gold-700)] hover:text-[var(--plum-900)]"
            >
              7-Category Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Categorized Photos + Categorized Videos + Fullscreen Lightbox */}
        <GalleryClient />

        {/* Featured Project Case Studies */}
        <section className="space-y-6 pt-8 border-t border-[var(--border)]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-micro text-[var(--gold-700)]">Full Case Studies</span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)] mt-1">
                Explore Detailed Project Breakdowns
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)]"
            >
              View All Projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.slice(0, 6).map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--plum-300)] hover:shadow-md transition-all"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex items-center justify-between text-xs gap-2">
                  <span className="font-semibold text-[var(--text)] group-hover:text-[var(--plum-700)] truncate">
                    {item.title}
                  </span>
                  <span className="text-[var(--gold-700)] font-semibold shrink-0">{item.category}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
