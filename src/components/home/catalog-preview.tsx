"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, SlidersHorizontal } from "lucide-react";
import { BlurFade } from "@/components/magic/blur-fade";
import { Reveal } from "@/components/motion/Reveal";
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  FINISH_FILTER_TAGS,
  MATERIAL_FILTER_TAGS,
  ROOM_FILTER_TAGS,
  getCategorySlug,
} from "@/data/catalog-data";

export function CatalogPreview() {
  return (
    <section className="py-20 bg-[var(--surface)] border-y border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-micro text-[var(--gold-700)]">
                7 Complete Product &amp; Material Categories
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
                Thousands of Interior Materials &amp; Custom Solutions
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                Browse everything from custom sofas, hydraulic beds, and modular kitchens to WPC fluted paneling, backlit onyx, false ceilings, SPC flooring, uPVC windows, and smart lighting.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--plum-700)] hover:bg-[var(--plum-900)] px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 shrink-0"
            >
              Open Visual Product Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {/* 7 Categories Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CATALOG_CATEGORIES.map((category, idx) => {
            const groups = CATALOG_ITEMS.filter((i) => i.category === category);
            const itemCount = groups.reduce((acc, g) => acc + g.items.length, 0);
            const previewItems = groups
              .flatMap((g) => g.items)
              .slice(0, 4)
              .join(" · ");

            return (
              <BlurFade key={category} delay={idx * 0.04}>
                <Link
                  href={`/products/${getCategorySlug(category)}`}
                  className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 hover:border-[var(--plum-500)] hover:bg-[var(--plum-50)]/45 hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--plum-700)] text-xs font-bold text-white transition-transform group-hover:scale-105">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--gold-700)]">
                        {itemCount} options
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-[var(--text)] group-hover:text-[var(--plum-700)] transition-colors">
                      {category}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-3">
                      {previewItems}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--plum-700)]">
                    Filter category
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </BlurFade>
            );
          })}

          {/* 8th Grid Slot: Quick 3-Axis Filter Card */}
          <BlurFade delay={0.3}>
            <div className="h-full rounded-2xl border border-[var(--plum-300)] bg-[var(--plum-50)] p-5 flex flex-col justify-between gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--plum-700)]">
                  <SlidersHorizontal className="h-4 w-4 text-[var(--gold-700)]" />
                  3-Axis Smart Filters
                </div>
                <h3 className="font-editorial text-xl font-bold text-[var(--plum-900)]">
                  Filter by Room, Material &amp; Finish
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Combine Room, Core Material, and Surface Finish tags to shortlist exact specifications for your home or commercial project.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--plum-700)] hover:bg-[var(--plum-900)] py-2.5 text-xs font-semibold text-white transition-colors"
              >
                <Layers className="h-3.5 w-3.5" />
                Launch Product Filters
              </Link>
            </div>
          </BlurFade>
        </div>

        {/* Filter Tags Strip */}
        <Reveal delay={0.08}>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
                  By Room
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ROOM_FILTER_TAGS.map((tag) => (
                    <Link
                      key={tag}
                      href={`/products?room=${encodeURIComponent(tag)}`}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--plum-700)] hover:bg-[var(--plum-50)] hover:-translate-y-0.5 transition-all"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
                  By Material
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {MATERIAL_FILTER_TAGS.map((tag) => (
                    <Link
                      key={tag}
                      href={`/products?material=${encodeURIComponent(tag)}`}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--plum-700)] hover:bg-[var(--plum-50)] hover:-translate-y-0.5 transition-all"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
                  By Finish
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {FINISH_FILTER_TAGS.map((tag) => (
                    <Link
                      key={tag}
                      href={`/products?finish=${encodeURIComponent(tag)}`}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--plum-700)] hover:bg-[var(--plum-50)] hover:-translate-y-0.5 transition-all"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
