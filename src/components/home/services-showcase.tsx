"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/magic/blur-fade";
import { Reveal } from "@/components/motion/Reveal";
import { HOMEPAGE_WHAT_WE_DO } from "@/data/site-data";

export function ServicesShowcase() {
  return (
    <section className="py-20 bg-[var(--bg)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-micro text-[var(--gold-700)]">
                Our Services &amp; Capabilities
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
                Complete Turnkey Interior &amp; Construction Scope
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)] transition-colors group"
            >
              Explore all services
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOMEPAGE_WHAT_WE_DO.map((item, idx) => (
            <BlurFade key={item.title} delay={idx * 0.06}>
              <Link
                href={item.href}
                className="group block h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden hover:border-[var(--plum-300)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--plum-900)]/45 via-transparent to-transparent" />
                </div>
                <div className="p-6 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-editorial text-2xl font-bold text-[var(--text)] group-hover:text-[var(--plum-700)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--plum-50)] text-[var(--plum-700)] group-hover:bg-[var(--plum-700)] group-hover:text-white transition-all duration-300 group-hover:scale-105">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
