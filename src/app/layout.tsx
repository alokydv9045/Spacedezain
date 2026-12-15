import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  Noto_Sans_Devanagari,
  Noto_Serif_Devanagari,
  Poppins,
  Roboto_Slab,
} from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CommandSearch } from "@/components/layout/command-search";
import { QuoteDrawer } from "@/components/layout/quote-drawer";
import { FloatingFunnel } from "@/components/layout/floating-funnel";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SITE_CONFIG } from "@/lib/utils";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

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
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari-sans",
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "600", "700"],
  variable: "--font-devanagari-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Gray Ladder Interior | Best Interior Designer in Lucknow",
    template: "%s | Gray Ladder Interior",
  },
  description:
    "Top-rated interior designer in Lucknow since 2020. Bespoke 2/3/4 BHK home interiors, modular kitchens, luxury salons & HSN-compliant décor across Gomti Nagar, Indira Nagar & Hazratganj.",
  keywords: [
    "interior designer in Lucknow",
    "best interior designer Lucknow",
    "modular kitchen Lucknow",
    "salon interior designer Lucknow",
    "home interior design Lucknow",
    "luxury interior designer Gomti Nagar",
    "turnkey interior contractor Lucknow",
    "Gray Ladder Interior",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "hi-IN": "/",
    },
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
    title: "Gray Ladder Interior | Best Interior Designer in Lucknow",
    description:
      "Turnkey residential, modular kitchen & commercial interiors in Lucknow with transparent pricing and 3D visualization.",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gray Ladder Interior | Luxury Interior Designer in Lucknow",
    description:
      "Bespoke 2/3/4 BHK home interiors, modular kitchens & commercial salons in Lucknow since 2020.",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "InteriorDesignBusiness",
      "@id": `${SITE_CONFIG.url}/#business`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      image: `${SITE_CONFIG.url}/images/hero/hero-moody-living.png`,
      logo: `${SITE_CONFIG.url}/icon.png`,
      description: SITE_CONFIG.tagline,
      foundingDate: "2020",
      priceRange: "₹₹–₹₹₹",
      telephone: SITE_CONFIG.phone,
      email: SITE_CONFIG.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Gomti Nagar",
        addressLocality: "Lucknow",
        addressRegion: "UP",
        postalCode: "226010",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 26.8467,
        longitude: 80.9462,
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
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "125",
      },
      areaServed: [
        "Gomti Nagar, Lucknow",
        "Indira Nagar, Lucknow",
        "Aliganj, Lucknow",
        "Hazratganj, Lucknow",
        "Sushant Golf City, Lucknow",
        "Jankipuram, Lucknow",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.url}/#website`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.name,
      publisher: { "@id": `${SITE_CONFIG.url}/#business` },
      inLanguage: ["en-IN", "hi-IN"],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${poppins.variable} ${robotoSlab.variable} ${notoSansDevanagari.variable} ${notoSerifDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-offwhite)] text-[var(--text-charcoal)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <AppProviders>
          <ScrollProgress />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CommandSearch />
          <QuoteDrawer />
          <FloatingFunnel />
        </AppProviders>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
