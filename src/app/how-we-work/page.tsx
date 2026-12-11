import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { ArchitecturalTimeline } from "@/components/aceternity/timeline";
import { PROCESS_STEPS } from "@/data/site-data";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";

export const metadata: Metadata = {
  title: "How We Work — 6-Step Process",
  description:
    "Discover Gray Ladder Interior's transparent 6-step design and execution process, payment milestones, and 5-year warranty in Lucknow.",
};

export default function HowWeWorkPage() {
  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
            Zero-Surprise Execution
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
            How We Work: 6 Steps to Handover
          </h1>
          <p className="text-base text-[var(--text-ladder-grey)]">
            Every residential and commercial project follows a fixed-milestone schedule, transparent 10% → 30% → 50% → 10% payment structure, and weekly WhatsApp photo updates.
          </p>
        </div>

        <ArchitecturalTimeline data={PROCESS_STEPS} />

        <div className="rounded-3xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <ShieldCheck className="h-9 w-9 text-[var(--accent-sage)] shrink-0 mt-1" />
            <div>
              <h2 className="font-editorial text-2xl font-semibold">
                5-Year Structural & 10-Year Hardware Warranty
              </h2>
              <p className="text-sm text-[var(--text-ladder-grey)] mt-1">
                Backed by BWP 710 marine plywood and genuine Hettich / Blum soft-close fittings.
              </p>
            </div>
          </div>
          <ServiceQuoteButton label="Start Step 01 (Free)" context="How We Work Page" />
        </div>
      </div>
    </div>
  );
}
