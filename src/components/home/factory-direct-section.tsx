"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Factory, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { useApp } from "@/components/providers/app-providers";

const FACTORY_POINTS = [
  "All kinds of custom manufacturing: modular kitchens, wardrobes, sofas, beds, dining sets, doors, wall paneling & commercial fixtures",
  "Direct China import of designer lighting & premium furniture—supply to complete on-site installation",
  "Zero middlemen and zero vendor commissions — keeping your budget easy to manage",
  "Active operations across Rudrapur & a 70 km radius (Haldwani, Pantnagar, Kashipur, Kichha, Sitarganj, Bazpur, Rampur & Bareilly)",
  "Deep knowledge of thousands of interior materials across paneling, ceilings, flooring & elevations",
];

export function FactoryDirectSection() {
  const { openQuoteDrawer } = useApp();

  return (
    <section className="py-20 bg-[var(--plum-900)] text-white relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <Reveal variant="left" className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--gold-500)]/40 bg-white/8 px-3.5 py-1.5 text-xs font-semibold text-[var(--gold-300)]">
            <Factory className="h-3.5 w-3.5 text-[var(--gold-500)]" />
            Single-Window Factory-Direct System
          </div>

          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Straight from our factory
          </h2>

          <p className="text-base text-[var(--plum-100)] leading-relaxed">
            We handle all kinds of custom interior and furniture manufacturing in our own plant, so there are no middlemen or vendor commissions. Your budget stays predictable, and every stage is delivered across Rudrapur (70 km radius) and Bareilly from start to finish.
          </p>

          <ul className="space-y-3 pt-1">
            {FACTORY_POINTS.map((point, idx) => (
              <li key={point}>
                <Reveal
                  variant="up"
                  delay={0.05 * (idx + 1)}
                  className="flex items-start gap-3 text-sm text-[var(--plum-50)]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[var(--gold-500)] shrink-0 mt-1" />
                  <span>{point}</span>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              variant="gold"
              size="lg"
              onClick={() => openQuoteDrawer("Factory Direct: Book Factory Visit")}
            >
              Book a Factory Visit
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <Link href="/manufacturing">Tour Manufacturing Facility</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-[var(--gold-500)]/45 bg-[var(--gold-500)]/12 text-[var(--gold-300)] hover:bg-[var(--gold-500)]/22 hover:text-white"
            >
              <Link href="/imports">Direct China Imports</Link>
            </Button>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={0.1} className="lg:col-span-6 space-y-4">
          <div className="group rounded-3xl overflow-hidden border border-[var(--gold-500)]/35 bg-[#250416] shadow-2xl">
            <div className="grid grid-cols-12 gap-1.5 p-1.5 bg-[#1b0310]">
              <div className="col-span-7 relative h-64 sm:h-[340px] overflow-hidden rounded-2xl">
                <Image
                  src="/images/factory/factory-machinery-laminate-press-floor.jpeg"
                  alt="Space Dezain Bareilly manufacturing plant floor with press, CNC and edge-banding lines"
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="col-span-5 relative h-64 sm:h-[340px] overflow-hidden rounded-2xl">
                <Image
                  src="/images/factory/factory-panel-saw-cutting-bay.jpeg"
                  alt="Precision panel saw cutting bay inside Space Dezain Bareilly manufacturing plant"
                  fill
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
            <div className="border-t border-white/10 bg-[#33071F] p-5 sm:p-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                  In-House Plant &amp; Engineering
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Everything handled under one roof — design, civil &amp; manufacturing
                </p>
              </div>
              <ShieldCheck className="h-7 w-7 text-[var(--gold-500)] shrink-0" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
