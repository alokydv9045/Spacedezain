"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectVideosSection } from "@/components/shared/project-videos-section";
import { PROJECTS } from "@/data/site-data";
import { ARCH_EASE, ARCH_SPRING } from "@/lib/motion";

const CATEGORIES = ["All", "Residential", "Modular Kitchen", "Commercial", "Turnkey & Exterior"] as const;
const STYLES = ["All", "Modern", "Contemporary", "Classic", "Minimalist"] as const;

export function ProjectsHubClient() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [style, setStyle] = useState<(typeof STYLES)[number]>("All");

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

      {/* Completed Project Walkthrough Videos */}
      <div className="pt-8 border-t border-[var(--border)]">
        <ProjectVideosSection
          id="completed-project-videos"
          title="Completed Site Walkthrough Videos"
          subtitle="Real delivered homes and interiors captured on site — tap any video to watch in full view."
        />
      </div>
    </div>
  );
}
