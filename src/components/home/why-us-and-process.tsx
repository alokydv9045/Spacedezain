"use client";

import React from "react";
import { Compass, Factory, HardHat, IndianRupee } from "lucide-react";
import { BentoGrid, BentoGridItem } from "@/components/aceternity/bento-grid";
import { ArchitecturalTimeline } from "@/components/aceternity/timeline";
import { Reveal } from "@/components/motion/Reveal";
import { PROCESS_STEPS } from "@/data/site-data";

const WHY_US = [
  {
    title: "15 Years of Industry Experience",
    description:
      "Proven residential and commercial turnkey execution backed by qualified civil engineers and experienced interior designers working under one roof.",
    icon: <HardHat className="h-6 w-6" />,
    className: "md:col-span-2",
    badge: "In-House Engineers & Designers",
  },
  {
    title: "Own Plant + Direct China Imports",
    description:
      "Modular kitchens, wardrobes, and custom furniture built in our own factory—paired with direct China imports of designer lighting and luxury furniture with complete on-site installation.",
    icon: <Factory className="h-6 w-6" />,
    className: "md:col-span-1",
    badge: "Factory + Direct Import",
  },
  {
    title: "Thousands of Interior Materials",
    description:
      "Deep expertise across wall paneling, backlit marble, false ceilings, SPC/hardwood flooring, uPVC/aluminium windows, lighting, and exterior elevations.",
    icon: <Compass className="h-6 w-6" />,
    className: "md:col-span-1",
    badge: "7 Full Categories",
  },
  {
    title: "Single-Window System — Zero Middlemen",
    description:
      "Removing middlemen and vendor commissions keeps your budget easy to manage, saves valuable time, and ensures smooth, on-schedule execution.",
    icon: <IndianRupee className="h-6 w-6" />,
    className: "md:col-span-2",
    badge: "Cost & Timeline Control",
  },
];

export function WhyUsAndProcess() {
  return (
    <>
      {/* Why Space Dezain Bento */}
      <section className="py-20 bg-[var(--plum-50)]/50 border-t border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <span className="text-micro text-[var(--gold-700)]">
                Why Space Dezain
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
                Everything Handled Under One Roof
              </h2>
            </div>
          </Reveal>

          <BentoGrid>
            {WHY_US.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06} className={item.className}>
                <BentoGridItem
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  className="h-full hover:-translate-y-1"
                  header={
                    <div className="flex justify-end">
                      <span className="rounded-full bg-[var(--gold-50)] border border-[var(--gold-100)] px-3 py-1 text-[11px] font-semibold text-[var(--gold-700)]">
                        {item.badge}
                      </span>
                    </div>
                  }
                />
              </Reveal>
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* 6-Step Single-Window Timeline */}
      <section className="py-20 bg-[var(--bg)] border-y border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-micro text-[var(--gold-700)]">
                Single-Window Execution
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
                From Plot Size &amp; Floor Plan to Final Handover
              </h2>
            </div>
          </Reveal>

          <ArchitecturalTimeline data={PROCESS_STEPS} />
        </div>
      </section>
    </>
  );
}
