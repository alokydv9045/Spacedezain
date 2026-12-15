import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, IndianRupee } from "lucide-react";
import { PROJECTS, SERVICES } from "@/data/site-data";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/utils";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) return { title: "Service Not Found" };
  return {
    title: `${svc.title} in Lucknow`,
    description: `${svc.overview} Pricing: ${svc.priceRange} · Timeline: ${svc.timeline}.`,
    alternates: { canonical: `/services/${svc.slug}` },
    openGraph: {
      title: `${svc.title} in Lucknow | Gray Ladder Interior`,
      description: svc.overview,
      url: `${SITE_CONFIG.url}/services/${svc.slug}`,
      images: [{ url: svc.image, alt: svc.title }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) notFound();

  const related = PROJECTS.slice(0, 3);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${svc.title} in Lucknow`,
        description: svc.overview,
        provider: { "@id": `${SITE_CONFIG.url}/#business` },
        areaServed: "Lucknow, Uttar Pradesh",
        serviceType: svc.group,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.url}/services` },
          { "@type": "ListItem", position: 3, name: svc.title, item: `${SITE_CONFIG.url}/services/${svc.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <JsonLd data={serviceSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full bg-[var(--bg-stone)] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[var(--accent-brass)]">
              {svc.group}
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
              {svc.title}
            </h1>
            <p className="text-base text-[var(--text-ladder-grey)] leading-relaxed">
              {svc.overview}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/50 px-4 py-2.5 text-sm font-semibold">
                <IndianRupee className="h-4 w-4 text-[var(--accent-brass)]" />
                {svc.priceRange}
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/50 px-4 py-2.5 text-sm font-semibold">
                <Clock className="h-4 w-4 text-[var(--accent-sage)]" />
                {svc.timeline}
              </div>
            </div>
            <div className="pt-2">
              <ServiceQuoteButton label={`Book Free ${svc.title} Consultation`} context={svc.title} />
            </div>
          </div>

          <div className="lg:col-span-6 relative h-80 sm:h-[430px] overflow-hidden rounded-3xl border border-[var(--border-stone)] shadow-lg">
            <Image
              src={svc.image}
              alt={svc.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Sub-services & Deliverables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/40 p-8 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold">Included Variations</h2>
            <ul className="space-y-3">
              {svc.subServices.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[var(--text-charcoal)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-brass)] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/40 p-8 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold">Quality & Deliverables</h2>
            <ul className="space-y-3">
              {svc.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[var(--text-charcoal)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-sage)] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Projects */}
        <div className="space-y-6">
          <h2 className="font-editorial text-3xl font-semibold">Recent Lucknow Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group rounded-2xl border border-[var(--border-stone)] overflow-hidden bg-[var(--bg-offwhite)] hover:shadow-md transition-all"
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
                  <h3 className="font-editorial text-xl font-semibold mt-1">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
