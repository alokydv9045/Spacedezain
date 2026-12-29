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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PROJECT_VIDEOS.map((video, idx) => (
          <motion.button
            key={video.id}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, delay: idx * 0.05, ease: ARCH_EASE }}
            onClick={() => setActiveVideo(video)}
            className="group text-left overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--plum-300)] hover:shadow-lg transition-all cursor-pointer flex flex-col"
          >
            <div className="relative aspect-[9/14] w-full overflow-hidden bg-[var(--plum-900)]">
              <Image
                src={video.poster}
                alt={video.title}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-[#33071F]/85 border border-white/15 px-2.5 py-1 text-[10px] font-semibold text-[var(--gold-300)]">
                {video.tag}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--gold-500)] text-[var(--plum-900)] shadow-xl ring-4 ring-white/25 transition-transform duration-300 group-hover:scale-110">
                  <Play className="h-6 w-6 fill-current ml-0.5" />
                </span>
              </span>
              <p className="absolute inset-x-0 bottom-0 p-4 text-xs sm:text-sm font-semibold text-white leading-snug">
                {video.title}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Video Player Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: ARCH_EASE }}
              className="relative w-full max-w-4xl rounded-3xl border border-white/15 bg-[#1b0511] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10 text-white">
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--gold-300)]">
                    {activeVideo.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold truncate">
                    {activeVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close video player"
                  onClick={() => setActiveVideo(null)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="bg-black flex items-center justify-center">
                <video
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  controls
                  autoPlay
                  muted
                  playsInline
                  preload="metadata"
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
