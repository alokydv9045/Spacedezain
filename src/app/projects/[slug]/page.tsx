import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Factory, Layers } from "lucide-react";
import { PROJECTS } from "@/data/site-data";
import { ServiceGalleryGrid } from "@/components/services/service-gallery-grid";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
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
  return buildPageMetadata({
    title: project.title,
    description: project.summary.length > 155 ? `${project.summary.slice(0, 152)}...` : project.summary,
    path: `/projects/${project.slug}`,
    keywords: [project.title, project.category, project.scopeLabel, ...project.materials],
    image: project.image,
  });
}

async function ProjectDetailContent({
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
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: project.title, path: `/projects/${project.slug}` },
      ]),
    ],
  };

  return (
    <div className="py-16 bg-[var(--bg)]">
      <JsonLd data={projectSchema} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Projects
        </Link>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-[var(--plum-700)] px-3 py-1 text-white">
              {project.category}
            </span>
            <span className="rounded-full bg-[var(--plum-50)] border border-[var(--plum-100)] px-3 py-1 text-[var(--plum-700)]">
              {project.style}
            </span>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-emerald-800">
              Completed &amp; Delivered
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
              <Layers className="h-3.5 w-3.5 text-[var(--gold-700)]" />
              {project.scopeLabel}
            </span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
            {project.title}
          </h1>
          <p className="text-base text-[var(--text-muted)] max-w-3xl">
            {project.summary}
          </p>
        </div>

        <div className="relative h-72 sm:h-[480px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--plum-900)] shadow-xl">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            fetchPriority="high"
            loading="eager"
            quality={75}
            sizes="(max-width: 640px) 94vw, (max-width: 1024px) 92vw, 1152px"
            className="object-cover"
          />
        </div>

        {/* Specs Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div>
            <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
              <Layers className="h-3.5 w-3.5 text-[var(--gold-700)]" /> Area / Scope
            </p>
            <p className="text-sm font-semibold mt-1 text-[var(--text)]">{project.bhkOrArea}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[var(--gold-700)]" /> Duration
            </p>
            <p className="text-sm font-semibold mt-1 text-[var(--text)]">{project.duration}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
              <Factory className="h-3.5 w-3.5 text-[var(--gold-700)]" /> Delivery Model
            </p>
            <p className="text-sm font-semibold mt-1 text-[var(--text)]">{project.budgetRange}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">System</p>
            <p className="text-sm font-semibold mt-1 text-[var(--text)]">Single Window Execution</p>
          </div>
        </div>

        {/* Challenge & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 space-y-2">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">The Requirement</h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 space-y-2">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
              In House Execution
            </h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Materials */}
        <div className="space-y-3">
          <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
            Materials &amp; Finishes Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.materials.map((m) => (
              <span
                key={m}
                className="rounded-xl border border-[var(--border)] bg-[var(--plum-50)] px-4 py-2 text-xs font-semibold text-[var(--plum-700)]"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* 5-Image Project Gallery with Lightbox */}
        {project.galleryImages && project.galleryImages.length > 0 && (
          <ServiceGalleryGrid
            title={`${project.title} — Photo Gallery`}
            subtitle="Click any image to view full resolution."
            images={project.galleryImages}
          />
        )}

        {project.testimonial && (
          <blockquote className="rounded-3xl bg-[var(--plum-900)] text-white p-8 sm:p-10 space-y-3 border border-[var(--gold-500)]/40">
            <p className="font-editorial text-2xl sm:text-3xl italic leading-snug">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>
            <footer className="text-xs text-[var(--gold-300)] font-semibold">
              — {project.testimonial.author}, {project.testimonial.role}
            </footer>
          </blockquote>
        )}

        <div className="flex justify-center pt-4">
          <ServiceQuoteButton
            label="Share Your Plot Size or Floor Plan"
            context={`Similar to ${project.title}`}
          />
        </div>
      </div>
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen py-16 bg-[var(--bg)]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="h-4 w-32 rounded-full bg-[var(--border)] animate-pulse" />
            <div className="space-y-4">
              <div className="h-7 w-72 rounded-full bg-[var(--plum-100)]/60 animate-pulse" />
              <div className="h-12 w-3/4 rounded-2xl bg-[var(--surface)] animate-pulse" />
              <div className="h-5 w-2/3 rounded-lg bg-[var(--border)] animate-pulse" />
            </div>
            <div className="h-72 sm:h-[480px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] animate-pulse" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 h-24 animate-pulse" />
          </div>
        </div>
      }
    >
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
