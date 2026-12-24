import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Factory } from "lucide-react";
import { LEGACY_SERVICE_REDIRECTS, PROJECTS, SERVICES } from "@/data/site-data";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { CorporateClientsStrip } from "@/components/home/corporate-clients-strip";
import { JsonLd } from "@/components/seo/json-ld";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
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

  return buildPageMetadata({
    title: svc.seoTitle,
    description: svc.seoDescription,
    path: `/services/${svc.slug}`,
    keywords: svc.keywords,
    image: svc.image,
  });
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const legacyTarget = LEGACY_SERVICE_REDIRECTS[slug];
  if (legacyTarget) {
    permanentRedirect(legacyTarget);
  }

  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) notFound();

  const related = PROJECTS.slice(0, 3);
  const serviceFaqs = [
    {
      q: `How does Space Dezain execute ${svc.title} without middlemen?`,
      a: `Space Dezain handles design, civil engineering, and factory manufacturing in-house at our Bareilly plant, eliminating third-party vendor commissions and delivering single-window coordination (${svc.timeline}).`,
    },
    {
      q: `What is the typical timeline and pricing for ${svc.title}?`,
      a: `Typical execution takes ${svc.timeline} with transparent factory-direct scoping (${svc.priceRange}) finalized after reviewing your floor plan or plot size.`,
    },
    {
      q: `Can I inspect materials or visit the factory before confirming ${svc.title}?`,
      a: `Yes. You can book a free consultation at our studio (${SITE_CONFIG.address}) or tour our manufacturing facility (${SITE_CONFIG.plantAddress}) to inspect boards, hardware, and finishes firsthand.`,
    },
  ];

  const serviceSchema = buildServiceJsonLd({
    name: svc.title,
    description: svc.overview,
    path: `/services/${svc.slug}`,
    serviceType: svc.group,
    image: svc.image,
    priceRange: `${svc.priceRange} · ${svc.timeline}`,
    subServices: svc.subServices,
    faqs: serviceFaqs,
  });

  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={serviceSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Turnkey Services
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full bg-[var(--plum-50)] border border-[var(--plum-100)] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--plum-700)]">
              {svc.group}
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
              {svc.title}
            </h1>
            <p data-aeo-summary className="text-base text-[var(--text-muted)] leading-relaxed">
              {svc.overview}
            </p>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs text-[var(--text-muted)] leading-relaxed">
              <strong className="text-[var(--plum-700)]">Quick Answer:</strong> Executed under Space Dezain&apos;s single-window model by in-house civil engineers and designers with direct all-kinds factory manufacturing ({svc.timeline} · {svc.priceRange}) across Rudrapur (70 km radius — Haldwani, Pantnagar, Kashipur, Kichha, Sitarganj, Bazpur, Rampur) and Bareilly.
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold">
                <Factory className="h-4 w-4 text-[var(--gold-700)]" />
                {svc.priceRange}
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold">
                <Clock className="h-4 w-4 text-[var(--plum-700)]" />
                {svc.timeline}
              </div>
            </div>
            <div className="pt-2">
              <ServiceQuoteButton label={`Book Free ${svc.title} Consultation`} context={svc.title} />
            </div>
          </div>

          <div className="lg:col-span-6 relative h-80 sm:h-[430px] overflow-hidden rounded-3xl border border-[var(--border)] shadow-lg">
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
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 space-y-4">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
              Included Scope &amp; Variations
            </h2>
            <ul className="space-y-3">
              {svc.subServices.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[var(--text)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 space-y-4">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
              Single-Window Deliverables
            </h2>
            <ul className="space-y-3">
              {svc.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[var(--text)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--success)] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Projects */}
        <div className="space-y-6">
          <h2 className="font-editorial text-3xl font-bold text-[var(--text)]">
            Selected Turnkey Executions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group rounded-2xl border border-[var(--border)] overflow-hidden bg-[var(--surface)] hover:border-[var(--plum-300)] hover:shadow-md transition-all"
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
                  <p className="text-xs text-[var(--gold-700)] font-semibold">{p.scopeLabel}</p>
                  <h3 className="font-editorial text-xl font-bold text-[var(--text)] mt-1">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {svc.slug === "office-and-commercial-interiors" && (
          <CorporateClientsStrip compact />
        )}

        {/* AEO Service FAQs & Regional Service Coverage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
          <div className="lg:col-span-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-5">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
              Frequently Asked Questions — {svc.title}
            </h2>
            <dl className="space-y-4">
              {serviceFaqs.map((faq) => (
                <div key={faq.q} className="border-b border-[var(--border)] pb-4 last:border-b-0 last:pb-0">
                  <dt className="text-sm font-bold text-[var(--text)]">{faq.q}</dt>
                  <dd className="mt-1.5 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {faq.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-4 rounded-2xl border border-[var(--border)] bg-[var(--plum-50)]/60 p-6 sm:p-8 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--gold-700)]">
              Regional Execution Coverage
            </p>
            <h2 className="font-editorial text-xl font-bold text-[var(--text)]">
              Where We Deliver
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Turnkey civil teams and factory-built installations serving Rudrapur &amp; a 70 km radius:
            </p>
            <p className="text-xs font-semibold text-[var(--plum-900)] leading-relaxed">
              Rudrapur · Haldwani · Pantnagar · Kashipur · Kichha · Sitarganj · Bazpur · Gadarpur · Bilaspur · Rampur · Bareilly
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-16 bg-[var(--bg)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="h-96 rounded-3xl border border-[var(--border)] bg-[var(--surface)] animate-pulse" />
          </div>
        </div>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
