import type { MetadataRoute } from "next";
import { BLOG_POSTS, LUCKNOW_LOCALITIES, PROJECTS, SERVICES } from "@/data/site-data";
import { SITE_CONFIG } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const updatedAt = new Date("2026-12-15");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: updatedAt, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/services`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/cost-calculator`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/projects`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/materials`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/how-we-work`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/photos`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/blog`, lastModified: updatedAt, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/faq`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/contact`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.85 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: updatedAt,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const areaRoutes: MetadataRoute.Sitemap = LUCKNOW_LOCALITIES.map((l) => ({
    url: `${base}/areas/${l.slug}`,
    lastModified: updatedAt,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((b) => ({
    url: `${base}/blog/${b.slug}`,
    lastModified: updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...areaRoutes, ...projectRoutes, ...blogRoutes];
}
