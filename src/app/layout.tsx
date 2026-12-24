import type { Metadata } from "next";
import {
  Noto_Sans_Devanagari,
  Poppins,
  Roboto_Slab,
} from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingFunnel } from "@/components/layout/floating-funnel";
import { LazyGlobalOverlays } from "@/components/layout/lazy-global-overlays";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SITE_CONFIG } from "@/lib/utils";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-slab",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-devanagari-sans",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  applicationName: SITE_CONFIG.name,
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  title: {
    default: "Space Dezain — Turnkey Interiors, Plant & China Imports",
    template: "%s | Space Dezain",
  },
  description:
    "Turnkey interior design and construction firm with 15 years of experience, in-house civil engineers & designers, and our own manufacturing plant for modular kitchens, wardrobes, custom furniture, wall paneling, ceilings, flooring, and exterior elevations.",
  keywords: [
    "Space Dezain",
    "SpaceDezain",
    "spacedezain",
    "spacedezain.com",
    "Space Dezain Rudrapur",
    "interior designer in Rudrapur",
    "turnkey interior design Rudrapur 70 km radius",
    "Space Dezain Bareilly",
    "interior designer in Bareilly",
    "modular kitchen manufacturer Bareilly",
    "turnkey interior design and construction",
    "in-house modular kitchen manufacturer",
    "factory direct wardrobes and custom furniture",
    "direct China furniture import India",
    "imported designer lighting with installation",
    "China imported chandeliers supplier",
    "wall paneling and luxury ceilings",
    "exterior elevations and civil contractors",
    "single window interior execution",
  ],
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Space Dezain | We Shape What You Imagine",
    description:
      "Turnkey interior design & construction with 15 years experience, in-house civil engineers & designers, and direct factory manufacturing.",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Space Dezain | We Shape What You Imagine",
    description:
      "Factory-direct modular kitchens, wardrobes, custom furniture, wall paneling, ceilings, flooring & exterior elevations through a single-window system.",
    images: ["/opengraph-image"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HomeAndConstructionBusiness", "GeneralContractor", "InteriorDesigner", "FurnitureStore", "Organization"],
      "@id": `${SITE_CONFIG.url}/#business`,
      name: SITE_CONFIG.name,
      alternateName: [
        "SpaceDezain",
        "spacedezain.com",
        "Space Dezain Rudrapur",
        "Space Dezain Bareilly",
        "Space Dezain Turnkey Interiors",
      ],
      disambiguatingDescription:
        "Space Dezain (www.spacedezain.com) is an independent turnkey interior design, civil construction, and all-kinds custom furniture manufacturing firm headquartered in Rudrapur, Uttarakhand, India—serving Rudrapur and a 70 km radius (Haldwani, Pantnagar, Kashipur, Kichha, Sitarganj, Bazpur, Gadarpur, Bilaspur, Rampur & Bareilly, where its in-house manufacturing plant is located), led by Interior Designer Vivek Gupta.",
      foundingDate: "2011",
      url: SITE_CONFIG.url,
      founder: {
        "@type": "Person",
        name: SITE_CONFIG.principalDesigner,
        jobTitle: "Principal Interior Designer",
      },
      image: `${SITE_CONFIG.url}/images/brand/spacedezain-plaque-3d.jpg`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}/icon.png`,
      },
      description:
        "Turnkey interior design and construction firm with 15 years of industry experience, operating across Rudrapur and a 70 km radius (Haldwani, Pantnagar, Kashipur, Kichha, Sitarganj, Bazpur, Rampur & Bareilly) with in-house civil engineers, designers, and an all-kinds custom manufacturing plant.",
      slogan: SITE_CONFIG.tagline,
      telephone: [SITE_CONFIG.phone, SITE_CONFIG.phoneSecondary],
      email: SITE_CONFIG.email,
      priceRange: "₹₹ - ₹₹₹",
      areaServed: [
        {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: 28.9875,
            longitude: 79.4141,
          },
          geoRadius: "70000",
        },
        { "@type": "City", name: "Rudrapur" },
        { "@type": "City", name: "Haldwani" },
        { "@type": "City", name: "Pantnagar" },
        { "@type": "City", name: "Kashipur" },
        { "@type": "City", name: "Kichha" },
        { "@type": "City", name: "Sitarganj" },
        { "@type": "City", name: "Bazpur" },
        { "@type": "City", name: "Gadarpur" },
        { "@type": "City", name: "Bilaspur" },
        { "@type": "City", name: "Rampur" },
        { "@type": "City", name: "Bareilly" },
        { "@type": "State", name: "Uttarakhand" },
        { "@type": "State", name: "Uttar Pradesh" },
      ],
      geo: {
        "@type": "GeoCoordinates",
        latitude: 28.9875,
        longitude: 79.4141,
      },
      knowsAbout: [
        "Turnkey Interior Design & Civil Construction",
        "In-House Modular Kitchen Manufacturing",
        "Custom Wardrobes & Furniture",
        "Direct China Import of Designer Lighting & Furniture",
        "Complete On-Site Lighting & Furniture Installation",
        "Wall Paneling, Ceilings & Flooring",
        "Exterior Elevations",
      ],
      hasMap: SITE_CONFIG.googleMapsUrl,
      sameAs: [
        SITE_CONFIG.social.googleProfile,
        SITE_CONFIG.social.instagram,
        SITE_CONFIG.social.indiamart,
        SITE_CONFIG.social.grexa,
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: SITE_CONFIG.phone,
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          telephone: SITE_CONFIG.phoneSecondary,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.address,
        addressLocality: "Rudrapur",
        addressRegion: "Uttarakhand",
        addressCountry: "IN",
      },
      department: {
        "@type": "LocalBusiness",
        name: "Space Dezain In-House Manufacturing Plant",
        telephone: SITE_CONFIG.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_CONFIG.plantAddress,
          addressLocality: "Bareilly",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "10:00",
          closes: "19:30",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.url}/#website`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.name,
      alternateName: ["SpaceDezain", "spacedezain.com"],
      publisher: { "@id": `${SITE_CONFIG.url}/#business` },
      inLanguage: "en-IN",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_CONFIG.url}/products?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_CONFIG.url}/#navigation`,
      name: "Primary Navigation",
      itemListElement: [
        { "@type": "SiteNavigationElement", position: 1, name: "Services", url: `${SITE_CONFIG.url}/services` },
        { "@type": "SiteNavigationElement", position: 2, name: "Products", url: `${SITE_CONFIG.url}/products` },
        { "@type": "SiteNavigationElement", position: 3, name: "Luxurious Import from China", url: `${SITE_CONFIG.url}/imports` },
        { "@type": "SiteNavigationElement", position: 4, name: "Manufacturing Plant", url: `${SITE_CONFIG.url}/manufacturing` },
        { "@type": "SiteNavigationElement", position: 5, name: "About Us", url: `${SITE_CONFIG.url}/about-us` },
        { "@type": "SiteNavigationElement", position: 6, name: "Contact", url: `${SITE_CONFIG.url}/contact` },
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${robotoSlab.variable} ${notoSansDevanagari.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <AppProviders>
          <ScrollProgress />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <LazyGlobalOverlays />
          <FloatingFunnel />
        </AppProviders>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
