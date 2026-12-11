"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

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
      {/* Vertical brass track */}
      <div className="hidden md:block absolute left-8 top-4 bottom-4 w-[2px] bg-[var(--border-stone)] overflow-hidden">
        <motion.div
          style={{ height: heightTransform }}
          className="w-full bg-[var(--accent-brass)] origin-top"
        />
      </div>

      <div className="space-y-8">
        {data.map((item) => (
          <div
            key={item.step}
            className="relative flex flex-col md:flex-row gap-4 md:gap-10 md:pl-20"
          >
            <div className="md:absolute md:left-0 md:top-1 flex items-center gap-3">
              <div className="h-16 w-16 rounded-2xl bg-[var(--bg-charcoal)] text-[var(--text-on-dark)] flex flex-col items-center justify-center border border-[var(--accent-brass)]/40 shadow-sm shrink-0">
                <span className="text-[10px] uppercase tracking-widest text-[var(--accent-brass)]">
                  Step
                </span>
                <span className="text-lg font-semibold tabular-nums">{item.step}</span>
              </div>
            </div>

            <div className="flex-1 rounded-2xl bg-[var(--bg-offwhite)] border border-[var(--border-stone)] p-6 shadow-sm hover:border-[var(--accent-brass)]/50 transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-editorial text-2xl font-semibold text-[var(--text-charcoal)]">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 text-xs font-medium">
                  <span className="px-3 py-1 rounded-full bg-[var(--bg-stone)] text-[var(--text-charcoal)]">
                    {item.duration}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--accent-sage)]/15 text-[var(--accent-sage)]">
                    {item.milestone}
                  </span>
                </div>
              </div>
              <p className="text-sm text-[var(--text-ladder-grey)] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
