import type { MetadataRoute } from "next";
import { BLOG_POSTS, LUCKNOW_LOCALITIES, PROJECTS, SERVICES } from "@/data/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://grayladder.in";
  const updatedAt = new Date("2026-12-11");
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/how-we-work",
    "/cost-calculator",
    "/materials",
    "/photos",
    "/blog",
    "/faq",
    "/contact",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: updatedAt,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: updatedAt,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: updatedAt,
  }));

  const areaRoutes = LUCKNOW_LOCALITIES.map((l) => ({
    url: `${base}/areas/${l.slug}`,
    lastModified: updatedAt,
  }));

  const blogRoutes = BLOG_POSTS.map((b) => ({
    url: `${base}/blog/${b.slug}`,
    lastModified: updatedAt,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...areaRoutes, ...blogRoutes];
}
