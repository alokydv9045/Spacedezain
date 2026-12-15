import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, Clock, IndianRupee, Layers } from "lucide-react";
import { PROJECTS } from "@/data/site-data";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/utils";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} (${project.locality})`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | Gray Ladder Interior`,
      description: project.summary,
      url: `${SITE_CONFIG.url}/projects/${project.slug}`,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const projectSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        image: `${SITE_CONFIG.url}${project.image}`,
        creator: { "@id": `${SITE_CONFIG.url}/#business` },
        locationCreated: project.locality,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_CONFIG.url}/projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: `${SITE_CONFIG.url}/projects/${project.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <JsonLd data={projectSchema} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-[var(--accent-brass)] px-3 py-1 text-white">
              {project.category}
            </span>
            <span className="rounded-full bg-[var(--bg-stone)] px-3 py-1 text-[var(--text-charcoal)]">
              {project.style}
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--text-ladder-grey)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-brass)]" />
              {project.locality}
            </span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
            {project.title}
          </h1>
          <p className="text-base text-[var(--text-ladder-grey)] max-w-3xl">
            {project.summary}
          </p>
        </div>

        <div className="relative h-80 sm:h-[520px] overflow-hidden rounded-3xl border border-[var(--border-stone)] shadow-xl">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover"
          />
        </div>

        {/* Specs Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/50 p-6">
          <div>
            <p className="text-xs text-[var(--text-ladder-grey)] flex items-center gap-1">
              <Layers className="h-3.5 w-3.5 text-[var(--accent-brass)]" /> Scope
            </p>
            <p className="text-sm font-semibold mt-1">{project.bhkOrArea}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-ladder-grey)] flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[var(--accent-brass)]" /> Duration
            </p>
            <p className="text-sm font-semibold mt-1">{project.duration}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-ladder-grey)] flex items-center gap-1">
              <IndianRupee className="h-3.5 w-3.5 text-[var(--accent-brass)]" /> Budget
            </p>
            <p className="text-sm font-semibold mt-1">{project.budgetRange}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-ladder-grey)]">Location</p>
            <p className="text-sm font-semibold mt-1">{project.locality}</p>
          </div>
        </div>

        {/* Challenge & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-[var(--border-stone)] p-7 space-y-2">
            <h2 className="font-editorial text-2xl font-semibold">The Challenge</h2>
            <p className="text-sm text-[var(--text-ladder-grey)] leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-stone)] p-7 space-y-2">
            <h2 className="font-editorial text-2xl font-semibold">Our Solution</h2>
            <p className="text-sm text-[var(--text-ladder-grey)] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Materials */}
        <div className="space-y-3">
          <h2 className="font-editorial text-2xl font-semibold">Materials & Finishes Used</h2>
          <div className="flex flex-wrap gap-2">
            {project.materials.map((m) => (
              <span
                key={m}
                className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/60 px-4 py-2 text-xs font-semibold"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        {project.testimonial && (
          <blockquote className="rounded-3xl bg-[var(--bg-charcoal)] text-white p-8 sm:p-10 space-y-3">
            <p className="font-editorial text-2xl sm:text-3xl italic leading-snug">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>
            <footer className="text-xs text-[var(--accent-brass)] font-semibold">
              — {project.testimonial.author}, {project.testimonial.role}
            </footer>
          </blockquote>
        )}

        <div className="flex justify-center pt-4">
          <ServiceQuoteButton
            label="Design a Similar Space"
            context={`Similar to ${project.title}`}
          />
        </div>
      </div>
    </div>
  );
}
