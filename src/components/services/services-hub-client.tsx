"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { SERVICES, type ServiceGroup } from "@/data/site-data";
import { Button } from "@/components/ui/button";
import { useApp } from "@/components/providers/app-providers";
import { ARCH_EASE, ARCH_SPRING } from "@/lib/motion";

const TABS: ("All" | ServiceGroup)[] = [
  "All",
  "Turnkey Residential",
  "Modular & Furniture",
  "Commercial & Civil",
  "Surfaces & Exterior",
];

export function ServicesHubClient() {
  const [group, setGroup] = useState<"All" | ServiceGroup>("All");
  const { openQuoteDrawer } = useApp();

  const list = group === "All" ? SERVICES : SERVICES.filter((s) => s.group === group);

  return (
    <div className="space-y-12">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          <span className="text-micro text-[var(--gold-700)]">
            Single-Window Interior &amp; Civil Services
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--text)]">
            Turnkey Interior Design, Construction &amp; Manufacturing
          </h1>
          <p className="text-base text-[var(--text-muted)] leading-relaxed">
            Residential turnkey construction, full house and bedroom design, factory-built modular kitchens, kitchen civil/MEP upgrades, and commercial salon, spa &amp; office fit-outs under one roof.
          </p>
        </div>
      </Reveal>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => {
          const active = group === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setGroup(t)}
              className={`relative rounded-full px-5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "text-white"
                  : "bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--plum-50)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="services-tab-pill"
                  transition={ARCH_SPRING}
                  className="absolute inset-0 rounded-full bg-[var(--plum-700)]"
                />
              )}
              <span className="relative z-10">{t}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {list.map((svc, idx) => (
            <motion.div
              key={svc.slug}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.32, delay: idx * 0.04, ease: ARCH_EASE }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden flex flex-col justify-between shadow-xs hover:border-[var(--plum-300)] hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={svc.image}
                  alt={svc.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[var(--plum-900)]/90 px-3 py-1 text-xs font-semibold text-[var(--gold-300)]">
                  {svc.group}
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)]">
                      {svc.title}
                    </h2>
                    <span className="text-xs font-semibold text-[var(--gold-700)] shrink-0 pt-1">
                      {svc.priceRange}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {svc.overview}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {svc.subServices.map((sub) => (
                      <span
                        key={sub}
                        className="rounded-lg bg-[var(--bg)] border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--text)]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)]"
                  >
                    View Scope &amp; Timeline <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => openQuoteDrawer(`Service: ${svc.title}`)}
                  >
                    Book Consultation
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
