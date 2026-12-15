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
  title: {
    default: "Gray Ladder Interior | Luxury Interior Designer in Lucknow",
    template: "%s | Gray Ladder Interior",
  },
  description:
    "Serving Lucknow since 2020. Bespoke residential interiors, modular kitchens, luxury salons, and HSN-compliant décor materials in Gomti Nagar, Indira Nagar & Hazratganj.",
  keywords: [
    "interior designer in Lucknow",
    "modular kitchen Lucknow",
    "salon interior designer Lucknow",
    "house interior design Lucknow",
    "Gray Ladder Interior",
  ],
  openGraph: {
    title: "Gray Ladder Interior | Interiors Designed Around the Way You Live",
    description:
      "Turnkey residential & commercial interiors in Lucknow with transparent pricing and 3D visualization.",
    locale: "en_IN",
    type: "website",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "InteriorDesignBusiness",
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.tagline,
  foundingDate: "2020",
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
  areaServed: [
    "Gomti Nagar",
    "Indira Nagar",
    "Aliganj",
    "Hazratganj",
    "Sushant Golf City",
    "Jankipuram",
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
