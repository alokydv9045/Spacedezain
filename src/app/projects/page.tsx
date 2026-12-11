"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PROJECTS } from "@/data/site-data";

const CATEGORIES = ["All", "Home", "Kitchen", "Salon & Spa", "Commercial"] as const;
const STYLES = ["All", "Modern", "Contemporary", "Classic", "Minimalist"] as const;

export default function ProjectsPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [style, setStyle] = useState<(typeof STYLES)[number]>("All");

  const filtered = PROJECTS.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchStyle = style === "All" || p.style === style;
    return matchCat && matchStyle;
  });

  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
            Portfolio & Case Studies
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
            Executed Spaces Across Lucknow
          </h1>
          <p className="text-base text-[var(--text-ladder-grey)]">
            Filter by space type or architectural style to inspect timelines, materials, and budgets.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-[var(--border-stone)] py-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                  category === c
                    ? "bg-[var(--bg-charcoal)] text-white"
                    : "bg-[var(--bg-stone)] text-[var(--text-charcoal)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {STYLES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStyle(s)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                  style === s
                    ? "bg-[var(--accent-brass)] text-white"
                    : "border border-[var(--border-stone)] text-[var(--text-ladder-grey)]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/40 p-12 text-center">
            <p className="text-sm text-[var(--text-ladder-grey)]">
              No projects match that exact combination. Reset filters to view all Lucknow case studies.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/35 overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[var(--bg-charcoal)]/85 px-3 py-1 text-[11px] font-semibold text-white">
                    {project.style}
                  </span>
                </div>
                <div className="p-6 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[var(--text-ladder-grey)]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent-brass)]" />
                      {project.locality}
                    </span>
                    <span className="font-semibold text-[var(--text-charcoal)]">
                      {project.budgetRange}
                    </span>
                  </div>
                  <h2 className="font-editorial text-2xl font-semibold text-[var(--text-charcoal)] group-hover:text-[var(--accent-brass)] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-xs text-[var(--text-ladder-grey)] line-clamp-2">
                    {project.summary}
                  </p>
                  <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[var(--accent-sage)]">
                    <span>{project.bhkOrArea}</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
