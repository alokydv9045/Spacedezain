"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PackageCheck } from "lucide-react";
import { MATERIALS_CATALOG } from "@/data/site-data";
import { Button } from "@/components/ui/button";
import { useApp } from "@/components/providers/app-providers";

export default function MaterialsPage() {
  const [mode, setMode] = useState<"Retail" | "B2B Wholesale">("Retail");
  const { openQuoteDrawer } = useApp();

  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              HSN-Aligned Materials & Décor
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
              Wallpapers, Curtains, Blinds & Architectural Surfaces
            </h1>
            <p className="text-base text-[var(--text-ladder-grey)]">
              Available for both homeowners (supply + installation) and B2B architects, contractors & builders across Lucknow.
            </p>
          </div>

          <div className="inline-flex rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-1.5">
            {(["Retail", "B2B Wholesale"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                  mode === m
                    ? "bg-[var(--bg-charcoal)] text-white"
                    : "text-[var(--text-charcoal)]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MATERIALS_CATALOG.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/40 overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="relative h-56 sm:h-auto sm:w-52 shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 208px"
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between gap-4 flex-1">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[var(--accent-brass)]">{item.category}</span>
                    <span className="rounded-md bg-[var(--bg-offwhite)] border border-[var(--border-stone)] px-2 py-0.5 font-mono text-[11px]">
                      {item.hsnCode}
                    </span>
                  </div>
                  <h2 className="font-editorial text-2xl font-semibold text-[var(--text-charcoal)]">
                    {item.name}
                  </h2>
                  <p className="text-xs text-[var(--text-ladder-grey)] leading-relaxed">
                    {item.specs}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-stone)] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-[var(--text-ladder-grey)]">{mode} Starting</p>
                    <p className="text-sm font-bold text-[var(--text-charcoal)]">{item.startingPrice}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="brass"
                    onClick={() => openQuoteDrawer(`${mode}: ${item.name}`)}
                  >
                    <PackageCheck className="h-3.5 w-3.5" />
                    Request {mode === "Retail" ? "Sample" : "Bulk Rate"}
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
