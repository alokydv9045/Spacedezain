"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, type ServiceGroup } from "@/data/site-data";
import { Button } from "@/components/ui/button";
import { useApp } from "@/components/providers/app-providers";

const TABS: ("All" | ServiceGroup)[] = ["All", "Residential", "Kitchens", "Commercial", "Specialty"];

export default function ServicesHubPage() {
  const [group, setGroup] = useState<"All" | ServiceGroup>("All");
  const { openQuoteDrawer } = useApp();

  const list = group === "All" ? SERVICES : SERVICES.filter((s) => s.group === group);

  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
            Services Directory
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
            Architectural Interiors & Décor Solutions
          </h1>
          <p className="text-base text-[var(--text-ladder-grey)]">
            Every residential, kitchen, commercial, and material service organized cleanly with transparent timelines and indicative Lucknow pricing.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setGroup(t)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                group === t
                  ? "bg-[var(--bg-charcoal)] text-white"
                  : "bg-[var(--bg-stone)] text-[var(--text-charcoal)] hover:bg-[var(--bg-stone-dark)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {list.map((svc) => (
            <div
              key={svc.slug}
              className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/35 overflow-hidden flex flex-col justify-between"
            >
              <div className="relative h-64 w-full">
                <Image
                  src={svc.image}
                  alt={svc.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[var(--bg-charcoal)]/85 px-3 py-1 text-xs font-semibold text-white">
                  {svc.group}
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--text-charcoal)]">
                      {svc.title}
                    </h2>
                    <span className="text-xs font-bold text-[var(--accent-brass)] shrink-0 pt-1">
                      {svc.priceRange}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-ladder-grey)] leading-relaxed">
                    {svc.overview}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {svc.subServices.map((sub) => (
                      <span
                        key={sub}
                        className="rounded-lg bg-[var(--bg-offwhite)] border border-[var(--border-stone)] px-2.5 py-1 text-xs text-[var(--text-charcoal)]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-stone)] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-charcoal)] hover:text-[var(--accent-brass)]"
                  >
                    View Scope & Timeline <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Button
                    size="sm"
                    variant="brass"
                    onClick={() => openQuoteDrawer(svc.title)}
                  >
                    Get Quote
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
