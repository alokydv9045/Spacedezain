"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ServiceGalleryItem } from "@/data/site-data";

export function ServiceGalleryGrid({
  title,
  subtitle,
  images,
}: {
  title: string;
  subtitle?: string;
  images: ServiceGalleryItem[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [visibleLimit, setVisibleLimit] = useState<number>(18);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(
      new Set(images.map((img) => img.category).filter((c): c is string => Boolean(c)))
    );
    return cats.length > 1 ? ["All", ...cats] : [];
  }, [images]);

  const filteredImages = useMemo(() => {
    if (activeCategory === "All" || categories.length === 0) return images;
    return images.filter((img) => img.category === activeCategory);
  }, [images, activeCategory, categories.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filteredImages.length));
  }, [filteredImages.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, handlePrev, handleNext]);

  const activeImage = activeIndex !== null ? filteredImages[activeIndex] : null;

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-micro text-[var(--gold-700)]">
            Curated Visual Showcase
          </span>
          <h2 className="font-editorial text-3xl font-bold text-[var(--text)] mt-1">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-[var(--text-muted)] mt-1 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        <span className="text-xs font-semibold text-[var(--plum-700)]">
          {filteredImages.length} Relevant Designs
        </span>
      </div>

      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? images.length
                : images.filter((img) => img.category === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleLimit(18);
                  setActiveIndex(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--plum-700)] text-white shadow-xs"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--plum-300)] hover:bg-[var(--plum-50)]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? "bg-white/20 text-white" : "bg-[var(--plum-50)] text-[var(--plum-700)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredImages.slice(0, visibleLimit).map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-left shadow-xs hover:border-[var(--plum-300)] hover:shadow-md transition-all cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--plum-900)]">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="lazy"
                decoding="async"
                quality={75}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="h-3.5 w-3.5" />
              </span>
              <p className="absolute inset-x-0 bottom-0 p-4 text-xs sm:text-sm font-semibold text-white leading-snug">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {filteredImages.length > visibleLimit && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleLimit((prev) => prev + 18)}
            className="rounded-full border border-[var(--plum-300)] bg-[var(--surface)] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[var(--plum-700)] hover:bg-[var(--plum-50)] transition-colors cursor-pointer shadow-xs"
          >
            Show More Designs ({filteredImages.length - visibleLimit} remaining)
          </button>
        </div>
      )}

      <Dialog.Root
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/15 bg-[#1b0310] p-4 sm:p-5 text-white shadow-2xl focus:outline-none">
            {activeImage && activeIndex !== null && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <Dialog.Title className="font-editorial text-lg font-bold text-white truncate">
                      {activeImage.caption}
                    </Dialog.Title>
                    <p className="text-xs text-[var(--gold-300)]">
                      {activeIndex + 1} / {filteredImages.length}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close image preview"
                    className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black">
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="94vw"
                    className="object-contain"
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 border border-white/20 cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 border border-white/20 cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
