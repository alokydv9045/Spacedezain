"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { CORPORATE_CLIENTS } from "@/data/site-data";
import { ARCH_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function CorporateClientsStrip({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <section
      aria-labelledby="corporate-clients-heading"
      className={cn(
        compact
          ? "rounded-3xl border border-[var(--border)] bg-[var(--plum-50)]/65 p-6 sm:p-10"
          : "py-16 bg-[var(--plum-50)]/65 border-y border-[var(--border)]",
        className
      )}
    >
      <div className={cn(compact ? "space-y-8" : "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10")}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-micro text-[var(--gold-700)]">
              <Building2 className="h-3.5 w-3.5" />
              Enterprise &amp; Industrial Execution
            </span>
            <h2
              id="corporate-clients-heading"
              className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--text)]"
            >
              Completed Office Furniture &amp; Interior Work For Leading Companies
            </h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Trusted by India&apos;s top automotive, engineering, building-material, and FMCG enterprises for executive cabins, ergonomic workstations, conference fit-outs, and complete office interiors.
            </p>
          </div>

          <Link
            href="/services/office-and-commercial-interiors"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--plum-700)] hover:text-[var(--plum-900)] shrink-0 transition-colors"
          >
            Commercial &amp; Office Capabilities
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CORPORATE_CLIENTS.map((client, idx) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: ARCH_EASE }}
              className={cn(
                "group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-[var(--plum-300)] hover:shadow-md transition-all",
                idx === CORPORATE_CLIENTS.length - 1 && "col-span-2 sm:col-span-1"
              )}
            >
              <div className="flex h-14 items-center justify-center rounded-xl bg-[var(--bg)] border border-[var(--border)]/60 px-3 py-2">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  width={180}
                  height={48}
                  className="h-10 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="space-y-0.5 text-center">
                <p className="text-sm font-bold text-[var(--text)] group-hover:text-[var(--plum-700)] transition-colors">
                  {client.name}
                </p>
                <p className="text-[11px] text-[var(--text-muted)] truncate">
                  {client.sector}
                </p>
              </div>
            </motion.div>
          ))}

          {/* 10th balance tile on 5-col desktop row summarizing enterprise scope */}
          <Link
            href="/services/office-and-commercial-interiors"
            className="hidden lg:flex rounded-2xl border border-[var(--gold-500)]/45 bg-[var(--plum-900)] p-5 text-white flex-col justify-between hover:bg-[var(--plum-700)] transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--gold-300)]">
                Commercial Desk
              </span>
              <CheckCircle2 className="h-4 w-4 text-[var(--gold-500)]" />
            </div>
            <div className="space-y-1">
              <p className="font-editorial text-lg font-bold leading-snug">
                Office &amp; Industrial Fit-Outs
              </p>
              <p className="text-[11px] text-[var(--plum-100)]">
                Factory-direct furniture &amp; turnkey corporate interiors
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
