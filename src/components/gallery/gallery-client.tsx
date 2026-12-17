"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import {
  GALLERY_PHOTO_CATEGORIES,
  GALLERY_PHOTOS,
  GALLERY_VIDEO_CATEGORIES,
  GALLERY_VIDEOS,
  type GalleryPhotoCategory,
  type GalleryVideoCategory,
} from "@/data/gallery-data";
import { ARCH_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type MediaSection = "all" | "photos" | "videos";

export function GalleryClient() {
  const { openQuoteDrawer } = useApp();

  const [activeMedia, setActiveMedia] = useState<MediaSection>("all");
  const [photoCategory, setPhotoCategory] = useState<"All" | GalleryPhotoCategory>("All");
  const [videoCategory, setVideoCategory] = useState<"All" | GalleryVideoCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos =
    photoCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === photoCategory);

  const filteredVideos =
    videoCategory === "All"
      ? GALLERY_VIDEOS
      : GALLERY_VIDEOS.filter((item) => item.category === videoCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activeLightboxPhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : undefined;

  return (
    <div className="space-y-16">
      {/* Media Type Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          {[
            {
              id: "all" as const,
              label: `All Media (${GALLERY_PHOTOS.length + GALLERY_VIDEOS.length})`,
              icon: Layers,
            },
            {
              id: "photos" as const,
              label: `Photos (${GALLERY_PHOTOS.length})`,
              icon: Images,
            },
            {
              id: "videos" as const,
              label: `Videos (${GALLERY_VIDEOS.length})`,
              icon: Film,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeMedia === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveMedia(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-[var(--plum-700)] text-white shadow-xs"
                    : "bg-[var(--bg)] text-[var(--text-muted)] hover:bg-[var(--plum-50)] hover:text-[var(--plum-700)]"
                )}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[var(--text-muted)]">
          Click any photo to view full screen · Play reels directly in HD
        </p>
      </div>

      {/* PHOTO GALLERY SECTION */}
      {(activeMedia === "all" || activeMedia === "photos") && (
        <section id="photos-archive" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-micro text-[var(--gold-700)]">
                {GALLERY_PHOTO_CATEGORIES.length} Dedicated Categories
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)] mt-1">
                Interior, Architecture &amp; Plant Photo Archive
              </h2>
            </div>
            <span className="text-xs font-semibold text-[var(--plum-700)]">
              Showing {filteredPhotos.length} of {GALLERY_PHOTOS.length} photos
            </span>
          </div>

          {/* Photo Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setPhotoCategory("All");
                setLightboxIndex(null);
              }}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                photoCategory === "All"
                  ? "border-[var(--plum-700)] bg-[var(--plum-700)] text-white"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--plum-300)] hover:text-[var(--plum-700)]"
              )}
            >
              All ({GALLERY_PHOTOS.length})
            </button>
            {GALLERY_PHOTO_CATEGORIES.map((cat) => {
              const count = GALLERY_PHOTOS.filter((p) => p.category === cat).length;
              const active = photoCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setPhotoCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                    active
                      ? "border-[var(--plum-700)] bg-[var(--plum-700)] text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--plum-300)] hover:text-[var(--plum-700)]"
                  )}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPhotos.map((photo, idx) => (
              <motion.button
                key={photo.src}
                type="button"
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: ARCH_EASE }}
                onClick={() => setLightboxIndex(idx)}
                className="group text-left overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--plum-300)] hover:shadow-md transition-all cursor-pointer"
              >
                <div className="relative h-64 w-full overflow-hidden bg-[var(--plum-900)]">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#33071F]/85 backdrop-blur-xs border border-white/15 px-2.5 py-1 text-[10px] font-semibold text-[var(--gold-300)]">
                    {photo.category}
                  </span>
                  <span
                    className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold text-[var(--text)] group-hover:text-[var(--plum-700)] transition-colors line-clamp-1">
                    {photo.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {/* VIDEO WALKTHROUGH SECTION */}
      {(activeMedia === "all" || activeMedia === "videos") && (
        <section id="videos-archive" className="space-y-6 pt-4 border-t border-[var(--border)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-micro text-[var(--gold-700)]">
                {GALLERY_VIDEO_CATEGORIES.length} Video Categories
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)] mt-1">
                Project Walkthroughs &amp; Video Reels
              </h2>
            </div>
            <span className="text-xs font-semibold text-[var(--plum-700)]">
              Showing {filteredVideos.length} of {GALLERY_VIDEOS.length} videos
            </span>
          </div>

          {/* Video Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setVideoCategory("All")}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                videoCategory === "All"
                  ? "border-[var(--plum-700)] bg-[var(--plum-700)] text-white"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--plum-300)] hover:text-[var(--plum-700)]"
              )}
            >
              All ({GALLERY_VIDEOS.length})
            </button>
            {GALLERY_VIDEO_CATEGORIES.map((cat) => {
              const count = GALLERY_VIDEOS.filter((v) => v.category === cat).length;
              const active = videoCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setVideoCategory(cat)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                    active
                      ? "border-[var(--plum-700)] bg-[var(--plum-700)] text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--plum-300)] hover:text-[var(--plum-700)]"
                  )}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => (
              <div
                key={video.src}
                className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs flex flex-col"
              >
                <div className="relative aspect-[9/14] sm:aspect-video w-full bg-[var(--plum-900)] overflow-hidden">
                  <video
                    src={video.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain bg-[#1a0410]"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="inline-block rounded-full bg-[var(--plum-50)] border border-[var(--plum-100)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--plum-700)]">
                      {video.category}
                    </span>
                    <h3 className="font-editorial text-lg font-bold text-[var(--text)] leading-snug">
                      {video.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => openQuoteDrawer(`Gallery Video: ${video.title}`)}
                      className="text-xs font-semibold text-[var(--plum-700)] hover:text-[var(--gold-700)] transition-colors cursor-pointer"
                    >
                      Request Similar Design →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Photo Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxPhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative w-full max-w-5xl rounded-3xl border border-white/15 bg-[#1b0511] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
                <div className="min-w-0 pr-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                    {activeLightboxPhoto.category} · {lightboxIndex + 1} / {filteredPhotos.length}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold truncate">
                    {activeLightboxPhoto.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeLightboxPhoto.title;
                      setLightboxIndex(null);
                      openQuoteDrawer(`Gallery Photo: ${title}`);
                    }}
                    className="hidden sm:inline-flex rounded-lg bg-[var(--gold-500)] px-3 py-1.5 text-xs font-semibold text-[var(--plum-900)] hover:bg-[var(--gold-300)] transition-colors cursor-pointer"
                  >
                    Enquire This Design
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
                  src={activeLightboxPhoto.src}
                  alt={activeLightboxPhoto.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />

                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 border border-white/20 text-white hover:bg-[var(--plum-700)] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 border border-white/20 text-white hover:bg-[var(--plum-700)] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
