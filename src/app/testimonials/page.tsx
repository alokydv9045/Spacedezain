import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote, Star } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { PROJECTS } from "@/data/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Client Testimonials & Project Reviews",
  description:
    "Read residential, modular kitchen, and commercial interior client reviews backed by 15 years of turnkey civil & factory-direct delivery.",
  path: "/testimonials",
  keywords: [
    "Space Dezain reviews",
    "turnkey interior client testimonials",
    "modular kitchen customer feedback",
  ],
});

const REVIEWS = PROJECTS.filter((p) => p.testimonial).map((p) => ({
  ...p.testimonial!,
  projectTitle: p.title,
  slug: p.slug,
  scopeLabel: p.scopeLabel,
  duration: p.duration,
  image: p.image,
}));

const reviewsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Client Testimonials — Space Dezain",
      url: `${SITE_CONFIG.url}/testimonials`,
      mainEntity: { "@id": `${SITE_CONFIG.url}/#business` },
    },
    ...REVIEWS.map((rev) => ({
      "@type": "Review",
      author: { "@type": "Person", name: rev.author },
      reviewBody: rev.quote,
      itemReviewed: { "@id": `${SITE_CONFIG.url}/#business` },
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
    })),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Testimonials", path: "/testimonials" },
    ]),
  ],
};

export default function TestimonialsPage() {
  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={reviewsSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-micro text-[var(--gold-700)]">
              15 Years of Client Satisfaction
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
              Client Stories &amp; Delivered Spaces
            </h1>
            <p className="text-base text-[var(--text-muted)] leading-relaxed">
              Feedback from residential homeowners, modular kitchen buyers, and commercial clients executed through Space Dezain&apos;s single-window engineering and manufacturing plant.
            </p>
          </div>
          <ServiceQuoteButton
            label="Book Your Free Consultation"
            context="Testimonials Page CTA"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((rev) => (
            <article
              key={rev.slug}
              className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-xs flex flex-col justify-between"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={rev.image}
                  alt={rev.projectTitle}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[var(--plum-900)]/90 px-3 py-1 text-xs font-semibold text-[var(--gold-300)]">
                  {rev.scopeLabel} · {rev.duration}
                </span>
              </div>

              <div className="p-7 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-[var(--gold-700)]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-[var(--plum-300)]" />
                  </div>
                  <p className="text-base text-[var(--text)] leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[var(--text)]">{rev.author}</p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {rev.role} · {rev.projectTitle}
                    </p>
                  </div>
                  <Link
                    href={`/projects/${rev.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--plum-700)] hover:underline shrink-0"
                  >
                    Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
