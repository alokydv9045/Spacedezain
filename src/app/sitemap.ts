import type { MetadataRoute } from "next";
import { PRODUCT_CATEGORY_PAGES, getProductsByCategorySlug } from "@/data/catalog-data";
import { IMPORT_SHOWCASE_ITEMS } from "@/data/imports-data";
import { HERO_BACKGROUND, PROJECTS, SERVICES } from "@/data/site-data";
import { SITE_CONFIG } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const updatedAt = new Date("2026-12-28");

  // 12 Core Main Pages (+ /photos visual archive)
  const mainRoutes: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified: updatedAt,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${base}${HERO_BACKGROUND.src}`, `${base}/images/brand/spacedezain-plaque-3d.jpg`],
    },
    { url: `${base}/about-us`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/projects`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/testimonials`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/manufacturing`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${base}/imports`,
      lastModified: updatedAt,
      changeFrequency: "weekly",
      priority: 0.95,
      images: IMPORT_SHOWCASE_ITEMS.slice(0, 12).map((item) => `${base}${item.src}`),
    },
    { url: `${base}/our-process`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/faqs`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/photos`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.75 },
    { url: `${base}/privacy-policy`, lastModified: updatedAt, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: updatedAt, changeFrequency: "yearly", priority: 0.3 },
  ];

  // 11 Core Service Landing Pages
  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: updatedAt,
    changeFrequency: "monthly",
    priority: 0.9,
    images: Array.from(
      new Set([s.image, ...s.galleryImages.map((img) => img.src)])
    ).map((src) => `${base}${src}`),
  }));

  // 10 Core Product Hub & Category Pages
  const productHubAndCategoryRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/products`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.95 },
    ...PRODUCT_CATEGORY_PAGES.map((c) => ({
      url: `${base}/products/${c.slug}`,
      lastModified: updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: Array.from(
        new Set([
          `${base}${c.heroImage}`,
          ...getProductsByCategorySlug(c.slug).map((p) => `${base}${p.image}`),
        ])
      ),
    })),
  ];

  // Project Detail Pages
  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: updatedAt,
    changeFrequency: "monthly",
    priority: 0.85,
    images: Array.from(
      new Set([p.image, ...(p.galleryImages ?? []).map((img) => img.src)])
    ).map((src) => `${base}${src}`),
  }));

  return [
    ...mainRoutes,
    ...serviceRoutes,
    ...productHubAndCategoryRoutes,
    ...projectRoutes,
  ];
}
