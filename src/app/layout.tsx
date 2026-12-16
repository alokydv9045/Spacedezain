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
  title: {
    default: "Space Dezain | We Shape What You Imagine — Turnkey Interiors & Construction",
    template: "%s | Space Dezain",
  },
  description:
    "Turnkey interior design and construction firm with 15 years of experience, in-house civil engineers & designers, and our own manufacturing plant for modular kitchens, wardrobes, custom furniture, wall paneling, ceilings, flooring, and exterior elevations.",
  keywords: [
    "Space Dezain",
    "spacedezain.com",
    "turnkey interior design and construction",
    "in-house modular kitchen manufacturer",
    "factory direct wardrobes and custom furniture",
    "wall paneling and luxury ceilings",
    "exterior elevations and civil contractors",
    "single window interior execution",
  ],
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
  },
  twitter: {
    card: "summary_large_image",
    title: "Space Dezain | We Shape What You Imagine",
    description:
      "Factory-direct modular kitchens, wardrobes, custom furniture, wall paneling, ceilings, flooring & exterior elevations through a single-window system.",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["InteriorDesignBusiness", "HomeAndConstructionBusiness", "Organization"],
      "@id": `${SITE_CONFIG.url}/#business`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      image: `${SITE_CONFIG.url}/images/brand/spacedezain-plaque-3d.jpg`,
      logo: `${SITE_CONFIG.url}/icon.png`,
      description:
        "Turnkey interior design and construction firm with 15 years of industry experience, in-house civil engineers and designers, and an in-house manufacturing plant for modular kitchens, wardrobes, and custom furniture.",
      slogan: SITE_CONFIG.tagline,
      telephone: [SITE_CONFIG.phone, SITE_CONFIG.phoneSecondary],
      email: SITE_CONFIG.email,
      priceRange: "Factory Direct",
      sameAs: [SITE_CONFIG.googleMapsUrl],
      hasMap: SITE_CONFIG.googleMapsUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.address,
        addressCountry: "IN",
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
