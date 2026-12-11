"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { PROJECTS } from "@/data/site-data";
import { ARCH_EASE } from "@/lib/motion";

const CATEGORIES = ["All", "Home", "Kitchen", "Salon & Spa", "Commercial"] as const;

export function FeaturedProjects() {
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    activeCat === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCat);

  return (
    <section className="py-20 bg-[var(--bg-stone)]/55 border-y border-[var(--border-stone)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              Lucknow Portfolio
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-charcoal)] mt-2">
              Real Projects, Real Craftsmanship
            </h2>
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
                      : "text-[var(--text-charcoal)] bg-[var(--bg-offwhite)] border border-[var(--border-stone)] hover:bg-[var(--bg-stone)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-project-filter"
                      transition={{ duration: 0.3, ease: ARCH_EASE }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-charcoal)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={idx === 0 && activeCat === "All" ? "md:col-span-2 lg:col-span-2" : ""}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group relative block h-80 sm:h-96 overflow-hidden rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-charcoal)]"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E2024]/90 via-[#1E2024]/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-white/80 mb-2">
                    <span className="rounded-full bg-[var(--accent-brass)] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[var(--accent-brass)]" />
                      {project.locality}
                    </span>
                    <span>· {project.budgetRange}</span>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
                      {project.title}
                    </h3>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm group-hover:bg-[var(--accent-brass)] transition-colors">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
