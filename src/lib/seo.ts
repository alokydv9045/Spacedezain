import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/utils";

interface MetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

/**
 * Generates consistent, keyword-targeted SEO metadata (canonical, OpenGraph, Twitter) across all Space Dezain routes.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/opengraph-image",
}: MetadataInput): Metadata {
  const canonicalUrl = path === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${path}`;

  return {
    title,
    description,
    keywords: [
      "Space Dezain",
      "turnkey interior design and construction",
      "in-house modular kitchen manufacturer",
      "custom furniture factory direct",
      ...keywords,
    ],
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          alt: `${title} — ${SITE_CONFIG.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      images: [image],
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

export function buildCollectionJsonLd({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string; image?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_CONFIG.url}${path}#collection`,
        name,
        description,
        url: `${SITE_CONFIG.url}${path}`,
        isPartOf: { "@id": `${SITE_CONFIG.url}/#website` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((entry, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: entry.name,
            url: `${SITE_CONFIG.url}${entry.path}`,
            ...(entry.image ? { image: `${SITE_CONFIG.url}${entry.image}` } : {}),
          })),
        },
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name, path },
      ]),
    ],
  };
}

export function buildProductJsonLd({
  name,
  description,
  path,
  image,
  category,
  material,
  categoryPath,
  categoryName,
  finishOptions,
  leadTime,
}: {
  name: string;
  description: string;
  path: string;
  image: string;
  category: string;
  material: string;
  categoryPath: string;
  categoryName: string;
  finishOptions?: string;
  leadTime?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${SITE_CONFIG.url}${path}#product`,
        name,
        description,
        image: `${SITE_CONFIG.url}${image}`,
        url: `${SITE_CONFIG.url}${path}`,
        category,
        material,
        brand: {
          "@type": "Brand",
          name: SITE_CONFIG.name,
        },
        manufacturer: { "@id": `${SITE_CONFIG.url}/#business` },
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Core Material",
            value: material,
          },
          ...(finishOptions
            ? [{ "@type": "PropertyValue", name: "Finish Options", value: finishOptions }]
            : []),
          ...(leadTime
            ? [{ "@type": "PropertyValue", name: "Factory Lead Time", value: leadTime }]
            : []),
        ],
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: categoryName, path: categoryPath },
        { name, path },
      ]),
    ],
  };
}
