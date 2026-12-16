import type { MetadataRoute } from "next";
import { PRODUCT_CATEGORY_PAGES, PRODUCT_ITEMS } from "@/data/catalog-data";
import { PROJECTS, SERVICES } from "@/data/site-data";
import { SITE_CONFIG } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const updatedAt = new Date("2026-12-16");

  // 9 Core Main Pages (+ /photos visual archive)
  const mainRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: updatedAt, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/about-us`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/projects`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/testimonials`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/manufacturing`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/imports`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/our-process`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/faqs`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/photos`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.75 },
  ];

  // 7 Core Service Landing Pages
  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: updatedAt,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  // 8 Core Product Hub & Category Pages
  const productHubAndCategoryRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/products`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.95 },
    ...PRODUCT_CATEGORY_PAGES.map((c) => ({
      url: `${base}/products/${c.slug}`,
      lastModified: updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];

  // Dynamic Individual Product Pages
  const productDetailRoutes: MetadataRoute.Sitemap = PRODUCT_ITEMS.map((item) => ({
    url: `${base}/products/${item.categorySlug}/${item.slug}`,
    lastModified: updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Project Detail Pages
  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: updatedAt,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    ...mainRoutes,
    ...serviceRoutes,
    ...productHubAndCategoryRoutes,
    ...productDetailRoutes,
    ...projectRoutes,
  ];
}
