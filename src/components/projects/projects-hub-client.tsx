"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, Maximize2, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectVideosSection } from "@/components/shared/project-videos-section";
import { GALLERY_PHOTOS } from "@/data/gallery-data";
import { PROJECTS } from "@/data/site-data";
import { ARCH_EASE, ARCH_SPRING } from "@/lib/motion";

const SHOWCASE_PHOTO_SRCS = [
  "/images/ceilings-and-lighting/spiral-sculptural-false-ceiling-backlit-led-corridor.jpeg",
  "/images/ceilings-and-lighting/hall-geometric-led-ceiling-luxury-fans.jpeg",
  "/images/ceilings-and-lighting/kitchen-false-ceiling-cove-light.jpeg",
  "/images/catalog/ceilings/wooden-slat-ceiling.jpg",
  "/images/catalog/wall-paneling/wpc-fluted-panel.jpg",
  "/images/catalog/wall-paneling/marble-wall-panel.jpg",
  "/images/catalog/wall-paneling/acoustic-veneer-panel.jpg",
  "/images/catalog/wall-paneling/pu-wall-molding.jpg",
] as const;

const CEILING_PROJECT_PHOTOS = SHOWCASE_PHOTO_SRCS.map((src) =>
  GALLERY_PHOTOS.find((photo) => photo.src === src)
).filter((photo): photo is (typeof GALLERY_PHOTOS)[number] => Boolean(photo));

const CATEGORIES = ["All", "Residential", "Modular Kitchen", "Commercial", "Turnkey & Exterior"] as const;
const STYLES = ["All", "Modern", "Contemporary", "Classic", "Minimalist"] as const;

export function ProjectsHubClient() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [style, setStyle] = useState<(typeof STYLES)[number]>("All");
  const [activeCeiling, setActiveCeiling] = useState<(typeof CEILING_PROJECT_PHOTOS)[number] | null>(null);

  const filtered = PROJECTS.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchStyle = style === "All" || p.style === style;
    return matchCat && matchStyle;
  });

  return (
    <div className="space-y-10">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          <span className="text-micro text-[var(--gold-700)]">
            Completed &amp; Handed-Over Work
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
            Projects We&apos;ve Designed, Built &amp; Delivered
          </h1>
          <p className="text-base text-[var(--text-muted)]">
            Browse real homes, modular kitchens, offices, and commercial spaces we have already completed and handed over across Rudrapur, Bareilly, and UP &amp; Uttarakhand, filter by category or style to inspect materials and delivery timelines.
          </p>
        </div>
      </Reveal>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-[var(--border)] py-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? "text-white"
                    : "bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--plum-50)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projects-cat-pill"
                    transition={ARCH_SPRING}
                    className="absolute inset-0 rounded-full bg-[var(--plum-700)]"
                  />
                )}
                <span className="relative z-10">{c}</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-2">
          {STYLES.map((s) => {
            const active = style === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setStyle(s)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? "text-[var(--plum-900)]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:bg-[var(--gold-50)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projects-style-pill"
                    transition={ARCH_SPRING}
                    className="absolute inset-0 rounded-full bg-[var(--gold-500)]"
                  />
                )}
                <span className="relative z-10">{s}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-12 text-center">
          <p className="text-sm text-[var(--text-muted)]">
            No projects match that exact combination. Reset filters to view all Space Dezain case studies.
          </p>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.32, delay: idx * 0.04, ease: ARCH_EASE }}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden hover:border-[var(--plum-300)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[var(--plum-900)]/90 px-3 py-1 text-[11px] font-semibold text-[var(--gold-300)]">
                      {project.style}
                    </span>
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5 text-[var(--gold-700)]" />
                        {project.scopeLabel}
                      </span>
                      <span className="font-semibold text-[var(--plum-700)]">
                        {project.budgetRange}
                      </span>
                    </div>
                    <h2 className="font-editorial text-2xl font-bold text-[var(--text)] group-hover:text-[var(--plum-700)] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-xs text-[var(--text-muted)] line-clamp-2">
                      {project.summary}
                    </p>
                    <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[var(--plum-700)]">
                      <span>{project.bhkOrArea}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* False Ceiling & Lighting Site Showcase */}
      <section className="pt-8 border-t border-[var(--border)] space-y-6">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="max-w-2xl space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-micro text-[var(--gold-700)]">
                <Sparkles className="h-3.5 w-3.5" />
                Ceilings &amp; Wall Paneling
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)]">
                False Ceiling &amp; Designer Wall Panel Showcase
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                Finished sculptural ceilings, wooden slat profiles, WPC fluted panels, backlit onyx walls, and PU moldings crafted for our residential and commercial projects. Tap any photo to enlarge.
              </p>
            </div>
            <Link
              href="/products/wall-paneling"
              className="text-xs font-semibold text-[var(--plum-700)] hover:underline shrink-0"
            >
              Explore Wall Panels &amp; Ceilings &rarr;
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CEILING_PROJECT_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.src}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04, ease: ARCH_EASE }}
              onClick={() => setActiveCeiling(photo)}
              className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-left hover:border-[var(--plum-300)] hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--plum-900)]">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className="absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
                <p className="absolute inset-x-0 bottom-0 p-3 text-xs font-semibold text-white leading-snug line-clamp-2">
                  {photo.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Completed Project Walkthrough Videos */}
      <div className="pt-8 border-t border-[var(--border)]">
        <ProjectVideosSection
          id="completed-project-videos"
          title="Completed Site Walkthrough Videos"
          subtitle="Real delivered homes and interiors captured on site — tap any video to watch in full view."
        />
      </div>

      {/* Ceiling Photo Lightbox */}
      <AnimatePresence>
        {activeCeiling && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeCeiling.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveCeiling(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: ARCH_EASE }}
              className="relative w-full max-w-4xl rounded-3xl border border-white/15 bg-[#1b0511] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 text-white">
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                    {activeCeiling.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold truncate">
                    {activeCeiling.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close image preview"
                  onClick={() => setActiveCeiling(null)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative h-[65vh] sm:h-[72vh] w-full bg-black">
                <Image
                  src={activeCeiling.src}
                  alt={activeCeiling.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
