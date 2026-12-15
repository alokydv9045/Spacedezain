import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { LUCKNOW_LOCALITIES, PROJECTS } from "@/data/site-data";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/utils";

export function generateStaticParams() {
  return LUCKNOW_LOCALITIES.map((l) => ({ locality: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locality: string }>;
}): Promise<Metadata> {
  const { locality } = await params;
  const loc = LUCKNOW_LOCALITIES.find((l) => l.slug === locality);
  if (!loc) return { title: "Area Not Found" };
  return {
    title: `Best Interior Designer in ${loc.name}, Lucknow`,
    description: `${loc.tagline}. Serving ${loc.landmarks} with turnkey home interiors, modular kitchens & commercial salons.`,
    alternates: { canonical: `/areas/${loc.slug}` },
    openGraph: {
      title: `Interior Designer in ${loc.name}, Lucknow | Gray Ladder Interior`,
      description: loc.tagline,
      url: `${SITE_CONFIG.url}/areas/${loc.slug}`,
    },
  };
}

export default async function LocalityPage({
  params,
}: {
  params: Promise<{ locality: string }>;
}) {
  const { locality } = await params;
  const loc = LUCKNOW_LOCALITIES.find((l) => l.slug === locality);
  if (!loc) notFound();

  const areaSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Interior Design & Modular Kitchens in ${loc.name}, Lucknow`,
        description: loc.tagline,
        provider: { "@id": `${SITE_CONFIG.url}/#business` },
        areaServed: `${loc.name}, Lucknow, Uttar Pradesh`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: loc.name, item: `${SITE_CONFIG.url}/areas/${loc.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <JsonLd data={areaSchema} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--accent-brass)]">
            <MapPin className="h-3.5 w-3.5" /> Lucknow Local Studio Coverage
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
            Interior Designer in {loc.name}
          </h1>
          <p className="text-base text-[var(--text-ladder-grey)]">{loc.tagline}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/50 p-6">
          <div>
            <p className="text-xs text-[var(--text-ladder-grey)]">Key Landmarks Covered</p>
            <p className="text-sm font-semibold mt-1">{loc.landmarks}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-ladder-grey)]">Popular Requests</p>
            <p className="text-sm font-semibold mt-1">{loc.popularProjects}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-ladder-grey)]">Typical Handover</p>
            <p className="text-sm font-semibold mt-1">{loc.avgTimeline}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.slice(0, 3).map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group rounded-2xl border border-[var(--border-stone)] overflow-hidden bg-[var(--bg-offwhite)]"
            >
              <div className="relative h-52 w-full">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-[var(--accent-brass)] font-semibold">{p.locality}</p>
                <h2 className="font-editorial text-xl font-semibold mt-1">{p.title}</h2>
              </div>
            </Link>
          ))}
        </div>

        <ServiceQuoteButton
          label={`Book Free Site Visit in ${loc.name}`}
          context={`Area: ${loc.name}`}
        />
      </div>
    </div>
  );
}
