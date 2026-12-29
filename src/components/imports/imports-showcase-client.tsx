"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  FileText,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import {
  IMPORT_COLLECTIONS,
  IMPORT_SHOWCASE_ITEMS,
  type ImportCollectionSlug,
} from "@/data/imports-data";
import { ARCH_EASE, ARCH_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ImportsShowcaseClient() {
  const { openQuoteDrawer } = useApp();
  const [activeCollection, setActiveCollection] = useState<"all" | ImportCollectionSlug>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCollection === "all"
      ? IMPORT_SHOWCASE_ITEMS
      : IMPORT_SHOWCASE_ITEMS.filter((item) => item.collection === activeCollection);

  const selectedMeta =
    activeCollection === "all"
      ? null
      : IMPORT_COLLECTIONS.find((c) => c.slug === activeCollection) ?? null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((p) => (p === null ? null : (p + 1) % visibleItems.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((p) =>
          p === null ? null : (p - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : undefined;

  return (
    <div className="space-y-8">
      {/* Animated Filter Pill Bar with Motion layoutId */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { slug: "all" as const, label: `All Highlights (${IMPORT_SHOWCASE_ITEMS.length})` },
            ...IMPORT_COLLECTIONS.map((c) => ({ slug: c.slug, label: c.shortTitle })),
          ].map((tab) => {
            const active = activeCollection === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => {
                  setActiveCollection(tab.slug);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  active ? "text-white" : "text-[var(--text-muted)] hover:text-[var(--plum-700)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="import-collection-pill"
                    transition={ARCH_SPRING}
                    className="absolute inset-0 rounded-full bg-[var(--plum-700)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() =>
            openQuoteDrawer(
              selectedMeta
                ? `China Import Catalogue: ${selectedMeta.title}`
                : "China Import Catalogue: Full 922-Model PDF Request"
            )
          }
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--gold-700)] hover:text-[var(--plum-700)] cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5" />
          Request Import Pricing &amp; Catalog
        </button>
      </div>

      {/* Active Collection Info Banner */}
      <AnimatePresence mode="wait">
        {selectedMeta && (
          <motion.div
            key={selectedMeta.slug}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: ARCH_EASE }}
            className="rounded-2xl border border-[var(--plum-100)] bg-[var(--plum-50)]/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold-700)]">
                {selectedMeta.eyebrow} · {selectedMeta.originNote}
              </p>
              <h3 className="font-editorial text-xl font-bold text-[var(--text)]">
                {selectedMeta.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-3xl">
                {selectedMeta.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openQuoteDrawer(`China Import Collection: ${selectedMeta.title}`)
              }
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[var(--plum-700)] hover:bg-[var(--plum-900)] px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              Enquire This Collection
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery Grid — Click card or image to view enlarged */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.25), ease: ARCH_EASE }}
              onClick={() => setLightboxIndex(idx)}
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--plum-300)] hover:shadow-lg transition-all flex flex-col cursor-pointer"
            >
              <button
                type="button"
                aria-label={`Enlarge ${item.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(idx);
                }}
                className="relative h-64 w-full overflow-hidden bg-[var(--bg)] cursor-zoom-in text-left"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#33071F]/85 backdrop-blur-xs border border-white/15 px-2.5 py-1 text-[10px] font-semibold text-[var(--gold-300)]">
                  {item.collectionLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1.5 text-[10px] font-semibold text-white opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span>View</span>
                </span>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold text-[var(--gold-700)]">
                    {item.materialNote}
                  </p>
                  <h4 className="font-editorial text-lg font-bold text-[var(--text)] group-hover:text-[var(--plum-700)] transition-colors leading-snug">
                    {item.title}
                  </h4>
                </div>

                <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[var(--text-muted)]">
                    Supply + On-Site Install
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openQuoteDrawer(`Direct China Import: ${item.title}`);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--plum-700)] hover:text-[var(--gold-700)] transition-colors cursor-pointer"
                  >
                    Enquire Piece
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22, ease: ARCH_EASE }}
              className="relative w-full max-w-6xl rounded-3xl border border-white/15 bg-[#1b0511] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10 text-white">
                <div className="min-w-0 pr-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                    {activePhoto.collectionLabel} · {lightboxIndex + 1} / {visibleItems.length}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold truncate">
                    {activePhoto.title}
                  </h3>
                  <p className="text-[11px] text-white/65 truncate">{activePhoto.materialNote}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const title = activePhoto.title;
                      setLightboxIndex(null);
                      openQuoteDrawer(`Direct China Import: ${title}`);
                    }}
                    className="hidden sm:inline-flex rounded-lg bg-[var(--gold-500)] px-3.5 py-2 text-xs font-semibold text-[var(--plum-900)] hover:bg-[var(--gold-300)] transition-colors cursor-pointer"
                  >
                    Request Import Quote
                  </button>
                  <button
                    type="button"
                    aria-label="Close lightbox"
                    onClick={() => setLightboxIndex(null)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative h-[62vh] sm:h-[74vh] w-full bg-black">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  fill
                  sizes="100vw"
                  className="object-contain p-2 sm:p-4"
                />
                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous piece"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 border border-white/20 text-white hover:bg-[var(--plum-700)] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next piece"
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 border border-white/20 text-white hover:bg-[var(--plum-700)] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Mobile-friendly bottom action bar */}
              <div className="sm:hidden flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-white">
                <span className="text-[11px] text-white/70">Supply + On-Site Install</span>
                <button
                  type="button"
                  onClick={() => {
                    const title = activePhoto.title;
                    setLightboxIndex(null);
                    openQuoteDrawer(`Direct China Import: ${title}`);
                  }}
                  className="rounded-lg bg-[var(--gold-500)] px-3.5 py-2 text-xs font-semibold text-[var(--plum-900)] cursor-pointer"
                >
                  Request Quote
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
