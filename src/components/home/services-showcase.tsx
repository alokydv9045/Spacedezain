"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/magic/blur-fade";
import { SERVICES } from "@/data/site-data";
import { useApp } from "@/components/providers/app-providers";

export function ServicesShowcase() {
  const { locale } = useApp();

  return (
    <section className="py-20 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              Consolidated Service Tree
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-charcoal)] mt-2">
              Residential, Kitchen, Commercial & Décor
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-charcoal)] hover:text-[var(--accent-brass)] transition-colors"
          >
            Explore all services <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.slice(0, 6).map((svc, idx) => (
            <BlurFade key={svc.slug} delay={idx * 0.06}>
              <Link
                href={`/services/${svc.slug}`}
                className="group block h-full rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/40 overflow-hidden hover:border-[var(--accent-brass)]/60 hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[var(--bg-charcoal)]/85 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-white">
                    {svc.group}
                  </span>
                </div>
                <div className="p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial text-2xl font-semibold text-[var(--text-charcoal)] group-hover:text-[var(--accent-brass)] transition-colors">
                        {locale === "hi" ? svc.titleHi : svc.title}
                      </h3>
                      <ArrowUpRight className="h-5 w-5 text-[var(--text-ladder-grey)] group-hover:text-[var(--accent-brass)] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-sm text-[var(--text-ladder-grey)] mt-2 leading-relaxed">
                      {svc.shortDesc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[var(--border-stone)] text-xs font-semibold">
                    <span className="text-[var(--text-charcoal)] tabular-nums">
                      {svc.priceRange}
                    </span>
                    <span className="text-[var(--accent-sage)]">{svc.timeline}</span>
                  </div>
                </div>
              </Link>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
