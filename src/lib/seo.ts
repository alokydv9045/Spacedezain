import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/utils";

interface MetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  modifiedTime?: string;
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
  modifiedTime = "2026-12-25T00:00:00.000Z",
}: MetadataInput): Metadata {
  const canonicalUrl = path === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${path}`;
  const socialTitle = title.includes(SITE_CONFIG.name)
    ? title
    : `${title} | ${SITE_CONFIG.name}`;

  return {
    title,
    description,
    keywords: [
      "Space Dezain",
      "Space Dezain Rudrapur",
      "interior designer in Rudrapur",
      "Space Dezain Bareilly",
      "turnkey interior design and construction",
      "in-house modular kitchen manufacturer",
      "custom furniture factory direct",
      ...keywords,
    ],
    alternates: {
      canonical: path,
    },
    other: {
      "article:modified_time": modifiedTime,
    },
    openGraph: {
      title: socialTitle,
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
      title: socialTitle,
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

export function buildSpeakableSpec(selectors: string[] = ["h1", "[data-aeo-summary]"]) {
  return {
    "@type": "SpeakableSpecification",
    cssSelector: selectors,
  };
}

export function buildFaqNode(faqs: readonly { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildServiceJsonLd({
  name,
  description,
  path,
  serviceType,
  image,
  priceRange,
  subServices,
  faqs = [],
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  image: string;
  priceRange?: string;
  subServices?: string[];
  faqs?: readonly { q: string; a: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_CONFIG.url}${path}#webpage`,
        url: `${SITE_CONFIG.url}${path}`,
        name,
        description,
        isPartOf: { "@id": `${SITE_CONFIG.url}/#website` },
        speakable: buildSpeakableSpec(),
      },
      {
        "@type": "Service",
        "@id": `${SITE_CONFIG.url}${path}#service`,
        name,
        description,
        serviceType,
        url: `${SITE_CONFIG.url}${path}`,
        image: `${SITE_CONFIG.url}${image}`,
        provider: { "@id": `${SITE_CONFIG.url}/#business` },
        areaServed: [
          { "@type": "State", name: "Uttar Pradesh" },
          { "@type": "State", name: "Uttarakhand" },
          { "@type": "City", name: "Rudrapur" },
          { "@type": "City", name: "Bareilly" },
          { "@type": "City", name: "Haldwani" },
          { "@type": "City", name: "Dehradun" },
          { "@type": "City", name: "Kashipur" },
          { "@type": "City", name: "Lucknow" },
          { "@type": "City", name: "Moradabad" },
          { "@type": "City", name: "Rampur" },
        ],
        ...(priceRange
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "INR",
                description: priceRange,
              },
            }
          : {}),
        ...(subServices && subServices.length > 0
          ? {
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: `${name} Scope`,
                itemListElement: subServices.map((s) => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: s },
                })),
              },
            }
          : {}),
      },
      ...(faqs.length > 0 ? [buildFaqNode(faqs)] : []),
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name, path },
      ]),
    ],
  };
}

export function buildCategoryProductsJsonLd({
  categoryName,
  description,
  path,
  items,
  faqs = [],
}: {
  categoryName: string;
  description: string;
  path: string;
  items: {
    name: string;
    sku?: string;
    url?: string;
    image: string;
    description: string;
    material: string;
    finishOptions?: string;
    leadTime?: string;
  }[];
  faqs?: readonly { q: string; a: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_CONFIG.url}${path}#collection`,
        name: `${categoryName} — Space Dezain`,
        description,
        url: `${SITE_CONFIG.url}${path}`,
        isPartOf: { "@id": `${SITE_CONFIG.url}/#website` },
        speakable: buildSpeakableSpec(),
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((entry, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "Product",
              name: entry.name,
              ...(entry.sku ? { sku: entry.sku } : {}),
              ...(entry.url ? { url: entry.url } : {}),
              description: entry.description,
              image: `${SITE_CONFIG.url}${entry.image}`,
              category: categoryName,
              material: entry.material,
              brand: { "@type": "Brand", name: SITE_CONFIG.name },
              manufacturer: { "@id": `${SITE_CONFIG.url}/#business` },
              additionalProperty: [
                { "@type": "PropertyValue", name: "Core Material", value: entry.material },
                ...(entry.finishOptions
                  ? [{ "@type": "PropertyValue", name: "Finish Options", value: entry.finishOptions }]
                  : []),
                ...(entry.leadTime
                  ? [{ "@type": "PropertyValue", name: "Factory Lead Time", value: entry.leadTime }]
                  : []),
              ],
            },
          })),
        },
      },
      ...(faqs.length > 0 ? [buildFaqNode(faqs)] : []),
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: categoryName, path },
      ]),
    ],
  };
}

export function buildVideoNode({
  name,
  description,
  thumbnailUrl,
  contentUrl,
  duration = "PT30S",
  uploadDate = "2026-12-17",
}: {
  name: string;
  description: string;
  thumbnailUrl: string;
  contentUrl: string;
  duration?: string;
  uploadDate?: string;
}) {
  return {
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: `${SITE_CONFIG.url}${thumbnailUrl}`,
    contentUrl: `${SITE_CONFIG.url}${contentUrl}`,
    duration,
    uploadDate,
    publisher: { "@id": `${SITE_CONFIG.url}/#business` },
  };
}
