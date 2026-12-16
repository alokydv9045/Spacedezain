"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";

export interface TimelineEntry {
  step: string;
  title: string;
  duration: string;
  milestone: string;
  description: string;
}

export function ArchitecturalTimeline({ data }: { data: readonly TimelineEntry[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative max-w-5xl mx-auto">
      {/* Vertical plum-to-gold track */}
      <div className="hidden md:block absolute left-8 top-4 bottom-4 w-[2px] bg-[var(--border)] overflow-hidden">
        <motion.div
          style={{ height: heightTransform }}
          className="w-full bg-gradient-to-b from-[var(--plum-700)] to-[var(--gold-500)] origin-top"
        />
      </div>

      <div className="space-y-8">
        {data.map((item, idx) => (
          <Reveal key={item.step} delay={idx * 0.05}>
            <div className="relative flex flex-col md:flex-row gap-4 md:gap-10 md:pl-20">
              <div className="md:absolute md:left-0 md:top-1 flex items-center gap-3">
                <div className="h-16 w-16 rounded-2xl bg-[var(--plum-900)] text-white flex flex-col items-center justify-center border border-[var(--gold-500)]/50 shadow-sm shrink-0">
                  <span className="text-[10px] uppercase tracking-widest text-[var(--gold-300)] font-semibold">
                    Step
                  </span>
                  <span className="text-lg font-bold tabular-nums">{item.step}</span>
                </div>
              </div>

              <div className="flex-1 rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 shadow-sm hover:border-[var(--plum-300)] hover:shadow-md transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="font-editorial text-2xl font-bold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <span className="px-3 py-1 rounded-full bg-[var(--plum-50)] text-[var(--plum-700)] border border-[var(--plum-100)]">
                      {item.duration}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[var(--gold-50)] text-[var(--gold-700)] border border-[var(--gold-100)]">
                      {item.milestone}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
