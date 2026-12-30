"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Play, Video, X } from "lucide-react";
import { PROJECT_VIDEOS, type ProjectVideoItem } from "@/data/gallery-data";
import { ARCH_EASE } from "@/lib/motion";

export function ProjectVideosSection({
  id = "project-videos",
  eyebrow = "Real Site Walkthroughs",
  title = "Completed Project Videos",
  subtitle = "Watch real finished interiors, lighting details, and turnkey execution straight from our delivered sites. Click any clip to play.",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  const [activeVideo, setActiveVideo] = useState<ProjectVideoItem | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideo]);

  return (
    <section id={id} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="max-w-2xl space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-micro text-[var(--gold-700)]">
            <Video className="h-3.5 w-3.5" />
            {eyebrow}
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)]">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            {subtitle}
          </p>
        </div>
        <span className="text-xs font-semibold text-[var(--plum-700)]">
          {PROJECT_VIDEOS.length} Site Videos
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {PROJECT_VIDEOS.map((video, idx) => {
          const isFeatured =
            idx === 0 && (PROJECT_VIDEOS.length === 5 || PROJECT_VIDEOS.length === 9);
          return (
            <motion.button
              key={video.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.05, ease: ARCH_EASE }}
              onClick={() => setActiveVideo(video)}
              className={`group text-left overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--plum-300)] hover:shadow-lg transition-all cursor-pointer flex flex-col ${
                isFeatured ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[var(--plum-900)] ${
                  isFeatured
                    ? "h-64 sm:h-72 lg:h-full lg:min-h-[376px]"
                    : "h-48 sm:h-52 lg:h-[180px]"
                }`}
              >
                <Image
                  src={video.poster}
                  alt={video.title}
                  fill
                  unoptimized
                  loading="lazy"
                  sizes={
                    isFeatured
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-[#33071F]/85 border border-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-[var(--gold-300)]">
                  {video.tag}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span
                    className={`inline-flex items-center justify-center rounded-full bg-[var(--gold-500)] text-[var(--plum-900)] shadow-lg ring-4 ring-white/25 transition-transform duration-300 group-hover:scale-110 ${
                      isFeatured ? "h-14 w-14" : "h-11 w-11"
                    }`}
                  >
                    <Play className={`${isFeatured ? "h-6 w-6" : "h-4 w-4"} fill-current ml-0.5`} />
                  </span>
                </span>
                <p
                  className={`absolute inset-x-0 bottom-0 p-3 font-semibold text-white leading-snug line-clamp-2 ${
                    isFeatured ? "text-sm sm:text-base p-4" : "text-xs"
                  }`}
                >
                  {video.title}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Video Player Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overscroll-contain touch-none"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: ARCH_EASE }}
              className="relative flex flex-col w-full max-w-[430px] max-h-[86vh] rounded-3xl border border-white/15 bg-[#1b0511] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10 text-white">
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                    {activeVideo.tag}
                  </span>
                  <h3 className="text-sm font-semibold truncate">
                    {activeVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close video player"
                  onClick={() => setActiveVideo(null)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 min-h-0 bg-black flex items-center justify-center overflow-hidden">
                <video
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  controls
                  autoPlay
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full max-h-[calc(86vh-62px)] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
