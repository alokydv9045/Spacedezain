"use client";

import React from "react";
import { Compass, IndianRupee, ShieldCheck, Users } from "lucide-react";
import { BentoGrid, BentoGridItem } from "@/components/aceternity/bento-grid";
import { ArchitecturalTimeline } from "@/components/aceternity/timeline";
import { PROCESS_STEPS } from "@/data/site-data";

const WHY_US = [
  {
    title: "Experience & Core Knowledge Since 2020",
    description:
      "140+ Lucknow residences, modular kitchens, and commercial salons executed with IS:710 BWP marine ply and calibrated hardware.",
    icon: <Compass className="h-6 w-6" />,
    className: "md:col-span-2",
    badge: "5-Year Structural Warranty",
  },
  {
    title: "Client-Centric 3D Visualization",
    description:
      "Approve photorealistic 3D renders and sample boards at our Gomti Nagar studio before site execution begins.",
    icon: <Users className="h-6 w-6" />,
    className: "md:col-span-1",
    badge: "Zero Guesswork",
  },
  {
    title: "Fair & Ethical Dealings",
    description:
      "GST-registered invoicing, milestone-based payments, and weekly WhatsApp progress reports.",
    icon: <ShieldCheck className="h-6 w-6" />,
    className: "md:col-span-1",
    badge: "IndiaMART Trust Seal",
  },
  {
    title: "Competitive, Itemized Pricing",
    description:
      "Direct sourcing of wallpapers, curtains, blinds, and laminates eliminates middleman markups—for both retail homes and B2B builders.",
    icon: <IndianRupee className="h-6 w-6" />,
    className: "md:col-span-2",
    badge: "No Hidden Charges",
  },
];

export function WhyUsAndProcess() {
  return (
    <>
      {/* Section 5: Why Us Bento */}
      <section className="py-20 bg-[var(--bg-offwhite)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              The Gray Ladder Standard
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-charcoal)] mt-2">
              Why Lucknow Homeowners & Brands Trust Us
            </h2>
          </div>

          <BentoGrid>
            {WHY_US.map((item) => (
              <BentoGridItem
                key={item.title}
                title={item.title}
                description={item.description}
                icon={item.icon}
                className={item.className}
                header={
                  <div className="flex justify-end">
                    <span className="rounded-full bg-[var(--bg-stone)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-sage)]">
                      {item.badge}
                    </span>
                  </div>
                }
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Section 6: 6-Step Process Timeline */}
      <section className="py-20 bg-[var(--bg-stone)]/50 border-y border-[var(--border-stone)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              Transparent Execution
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-charcoal)] mt-2">
              From First Sketch to Key Handover in 6 Clear Steps
            </h2>
          </div>

          <ArchitecturalTimeline data={PROCESS_STEPS} />
        </div>
      </section>
    </>
  );
}
