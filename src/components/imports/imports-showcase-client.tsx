"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Maximize2,
  Sparkles,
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
    <div className="space-y-12">
      {/* 7 Collection Cover Cards — Clickable Filter Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {IMPORT_COLLECTIONS.map((col, idx) => {
          const isSelected = activeCollection === col.slug;
          return (
            <motion.button
              key={col.slug}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: ARCH_EASE }}
              whileHover={{ y: -4 }}
              onClick={() => {
                setActiveCollection((prev) => (prev === col.slug ? "all" : col.slug));
                setLightboxIndex(null);
              }}
              className={cn(
                "group text-left overflow-hidden rounded-2xl border transition-all cursor-pointer flex flex-col",
                isSelected
                  ? "border-[var(--plum-700)] ring-2 ring-[var(--gold-500)]/45 bg-[var(--plum-900)] text-white shadow-xl"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--plum-300)] hover:shadow-md"
              )}
            >
              <div className="relative h-44 w-full overflow-hidden bg-[var(--plum-900)]">
                <Image
                  src={col.coverImage}
                  alt={col.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#33071F]/85 backdrop-blur-xs border border-[var(--gold-500)]/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                  {col.eyebrow}
                </span>
              </div>
              <div className="p-4 space-y-1 flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    className={cn(
                      "font-editorial text-lg font-bold leading-snug",
                      isSelected ? "text-white" : "text-[var(--text)] group-hover:text-[var(--plum-700)]"
                    )}
                  >
                    {col.title}
                  </h3>
                  <p
                    className={cn(
                      "text-xs line-clamp-2 mt-1 leading-relaxed",
                      isSelected ? "text-[var(--plum-100)]" : "text-[var(--text-muted)]"
                    )}
                  >
                    {col.description}
                  </p>
                </div>
                <p
                  className={cn(
                    "text-[11px] font-semibold pt-2 inline-flex items-center gap-1",
                    isSelected ? "text-[var(--gold-300)]" : "text-[var(--plum-700)]"
                  )}
                >
                  {isSelected ? "Showing Collection ✓" : "Filter Collection"}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </p>
              </div>
            </motion.button>
          );
        })}

        {/* 8th Summary / All Collections Card */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.35, ease: ARCH_EASE }}
          whileHover={{ y: -4 }}
          onClick={() => {
            setActiveCollection("all");
            setLightboxIndex(null);
          }}
          className={cn(
            "rounded-2xl border p-6 text-left flex flex-col justify-between transition-all cursor-pointer",
            activeCollection === "all"
              ? "border-[var(--gold-500)]/60 bg-[var(--plum-900)] text-white shadow-xl"
              : "border-[var(--border)] bg-[var(--plum-50)] hover:border-[var(--plum-500)]"
          )}
        >
          <div className="space-y-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--gold-500)]/20 text-[var(--gold-300)]">
              <Globe className="h-5 w-5 text-[var(--gold-500)]" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--gold-500)]">
              {IMPORT_SHOWCASE_ITEMS.length} Curated Import Models
            </p>
            <h3
              className={cn(
                "font-editorial text-2xl font-bold leading-snug",
                activeCollection === "all" ? "text-white" : "text-[var(--text)]"
              )}
            >
              View All 7 China Import Collections
            </h3>
            <p
              className={cn(
                "text-xs leading-relaxed",
                activeCollection === "all" ? "text-[var(--plum-100)]" : "text-[var(--text-muted)]"
              )}
            >
              Browse sculptural beds, onyx tables, French luxury carving, designer lighting &amp; Castilian crystal decor.
            </p>
          </div>
          <span
            className={cn(
              "mt-4 inline-flex items-center gap-1.5 text-xs font-semibold",
              activeCollection === "all" ? "text-[var(--gold-300)]" : "text-[var(--plum-700)]"
            )}
          >
            {activeCollection === "all"
              ? `Showing ${IMPORT_SHOWCASE_ITEMS.length} Highlights`
              : "Reset to All Collections"}
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </motion.button>
      </div>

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
          <Sparkles className="h-3.5 w-3.5" />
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

      {/* Animated Gallery Grid */}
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
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--plum-300)] hover:shadow-lg transition-all flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative h-64 w-full overflow-hidden bg-[var(--bg)] cursor-pointer text-left"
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
                  className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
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

                <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between">
                  <span className="text-[11px] text-[var(--text-muted)]">
                    Supply + On-Site Install
                  </span>
                  <button
                    type="button"
                    onClick={() => openQuoteDrawer(`Direct China Import: ${item.title}`)}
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: ARCH_EASE }}
              className="relative w-full max-w-5xl rounded-3xl border border-white/15 bg-[#1b0511] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
                <div className="min-w-0 pr-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                    {activePhoto.collectionLabel} · {lightboxIndex + 1} / {visibleItems.length}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold truncate">
                    {activePhoto.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const title = activePhoto.title;
                      setLightboxIndex(null);
                      openQuoteDrawer(`Direct China Import: ${title}`);
                    }}
                    className="hidden sm:inline-flex rounded-lg bg-[var(--gold-500)] px-3 py-1.5 text-xs font-semibold text-[var(--plum-900)] hover:bg-[var(--gold-300)] transition-colors cursor-pointer"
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

              <div className="relative h-[62vh] sm:h-[72vh] w-full bg-black">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
