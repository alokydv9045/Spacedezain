"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Building2,
  Compass,
  Factory,
  Globe,
  HardHat,
  Sparkles,
} from "lucide-react";
import { ARCH_EASE } from "@/lib/motion";

const TIMELINE_MILESTONES = [
  {
    year: "2006",
    span: "20 Years Ago · Foundation",
    title: "Foundations in Civil Craft & Bespoke Interiors",
    description:
      "Began hands-on residential construction, custom timber joinery, and interior detailing—building the deep material mastery and site engineering discipline that still anchors every project.",
    icon: HardHat,
    highlights: ["Site Civil & Masonry", "Custom Timber Joinery", "Material Sourcing"],
  },
  {
    year: "2011",
    span: "Turnkey Expansion",
    title: "Single-Window Residential & Commercial Turnkey",
    description:
      "Unified qualified civil engineers and interior designers under Vivek Gupta's design direction to deliver full apartments, villas, salons, and offices without fragmented contractor handoffs.",
    icon: Compass,
    highlights: ["In-House Civil + Design", "Turnkey Residences", "Commercial Fit-Outs"],
  },
  {
    year: "2016",
    span: "Own Manufacturing Plant",
    title: "In-House Modular Kitchen & Furniture Factory",
    description:
      "Commissioned our own manufacturing plant in Bareilly for CNC-calibrated modular kitchens, wardrobes, and full custom furniture—eliminating middlemen and dealer commissions.",
    icon: Factory,
    highlights: ["BWP 710 & HDHMR Cores", "PU & Acrylic Finish Bay", "Factory-Direct Pricing"],
  },
  {
    year: "2021",
    span: "Global Sourcing",
    title: "Direct China Imports for Lighting & Luxury Furniture",
    description:
      "Expanded into direct importing of designer chandeliers, architectural lighting, motorized recliners, and statement furniture from China—handled end-to-end through complete on-site installation.",
    icon: Globe,
    highlights: ["Double-Height Chandeliers", "Luxury Sectionals & Dining", "On-Site Rigging & Setup"],
  },
  {
    year: "2026",
    span: "Today · Space Dezain",
    title: "Complete Design, Civil, Plant & Import Ecosystem",
    description:
      "Serving homeowners, commercial brands, and direct product buyers across 7 specialized categories—combining 20 years of roots, 15+ years of turnkey firm execution, and factory-direct precision.",
    icon: Building2,
    highlights: ["7 Product Categories", "100+ Delivered Spaces", "End-to-End Accountability"],
  },
];

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="space-y-10" aria-labelledby="experience-timeline-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-1.5 text-micro text-[var(--gold-700)]">
            <Sparkles className="h-3.5 w-3.5" />
            20-Year Journey · 2006 – 2026
          </span>
          <h2
            id="experience-timeline-heading"
            className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)]"
          >
            Two Decades of Building, Designing &amp; Manufacturing
          </h2>
        </div>
        <p className="text-sm text-[var(--text-muted)] max-w-md">
          From early on-site civil &amp; woodwork roots 20 years ago to our integrated studio, Bareilly manufacturing plant, and direct import division today.
        </p>
      </div>

      <div ref={containerRef} className="relative pl-8 sm:pl-12">
        {/* Static track */}
        <div
          className="absolute left-3.5 sm:left-5 top-3 bottom-3 w-[2px] bg-[var(--border)] rounded-full"
          aria-hidden="true"
        />
        {/* Animated scroll-driven plum-to-gold progress beam */}
        <motion.div
          style={{ scaleY: lineScaleY, transformOrigin: "top" }}
          className="absolute left-3.5 sm:left-5 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[var(--plum-700)] via-[var(--plum-500)] to-[var(--gold-500)] rounded-full"
          aria-hidden="true"
        />

        <div className="space-y-6">
          {TIMELINE_MILESTONES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: ARCH_EASE }}
                className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 shadow-xs hover:border-[var(--plum-300)] hover:shadow-md transition-all"
              >
                {/* Timeline node */}
                <span
                  className="absolute -left-[30px] sm:-left-[42px] top-7 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 border-[var(--gold-500)] bg-[var(--plum-900)] text-[var(--gold-300)] shadow-sm"
                  aria-hidden="true"
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center rounded-lg bg-[var(--plum-900)] px-3 py-1 font-editorial text-base font-bold text-[var(--gold-300)]">
                      {item.year}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
                      {item.span}
                    </span>
                  </div>
                </div>

                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed mt-2">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-[var(--plum-100)] bg-[var(--plum-50)] px-3 py-1 text-[11px] font-semibold text-[var(--plum-700)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
