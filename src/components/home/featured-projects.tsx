"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import type { ProjectItem } from "@/data/site-data";
import { ARCH_EASE, ARCH_SPRING } from "@/lib/motion";

export type FeaturedProjectSummary = Pick<
  ProjectItem,
  "slug" | "title" | "category" | "scopeLabel" | "duration" | "image"
>;

const CATEGORIES = ["All", "Residential", "Modular Kitchen", "Commercial", "Turnkey & Exterior"] as const;

export function FeaturedProjects({
  projects,
}: {
  projects: FeaturedProjectSummary[];
}) {
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    activeCat === "All"
      ? projects
      : projects.filter((p) => p.category === activeCat);

  return (
    <section className="py-20 bg-[var(--bg)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-micro text-[var(--gold-700)]">
                Completed &amp; Handed Over
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
                Projects We&apos;ve Built &amp; Delivered
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-2 max-w-2xl">
                Real turnkey residences, modular kitchens, and commercial interiors we have already completed and handed over across Rudrapur, Bareilly, and UP &amp; Uttarakhand.
              </p>
            </div>

            {/* Animated Category Filter */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCat(cat)}
                    className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "text-[var(--text)] bg-[var(--surface)] border border-[var(--border)] hover:bg-[var(--plum-50)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="home-project-filter"
                        transition={ARCH_SPRING}
                        className="absolute inset-0 rounded-full bg-[var(--plum-700)]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: ARCH_EASE }}
                className={idx === 0 && activeCat === "All" ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group relative block h-80 sm:h-96 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--plum-900)] hover:shadow-xl transition-shadow duration-300"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#33071F]/92 via-[#33071F]/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-white/85 mb-2">
                      <span className="rounded-full bg-[var(--gold-500)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--plum-900)]">
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3 w-3 text-[var(--gold-300)]" />
                        {project.scopeLabel}
                      </span>
                      <span>· {project.duration}</span>
                    </div>
                    <div className="flex items-end justify-between gap-4">
                      <h3 className="font-editorial text-2xl sm:text-3xl font-bold">
                        {project.title}
                      </h3>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm group-hover:bg-[var(--gold-500)] group-hover:text-[var(--plum-900)] transition-all duration-300 group-hover:translate-x-0.5">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
