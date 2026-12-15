"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, ShieldCheck, Star } from "lucide-react";
import { motion } from "motion/react";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import { NumberTicker } from "@/components/magic/number-ticker";
import { HERO_SLIDES, UI_COPY } from "@/data/site-data";
import { ARCH_EASE } from "@/lib/motion";

export function HeroSection() {
  const { locale, openQuoteDrawer } = useApp();
  const t = UI_COPY[locale];
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="relative min-h-[78svh] sm:min-h-[88vh] flex items-end overflow-hidden bg-[var(--bg-charcoal)]">
        {/* Stacked Smooth Crossfade Background (zero flash between slides) */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === slideIdx;
          return (
            <motion.div
              key={slide.src}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.06,
              }}
              transition={{
                opacity: { duration: 1.4, ease: "easeInOut" },
                scale: { duration: 6, ease: "easeOut" },
              }}
              style={{ zIndex: isActive ? 1 : 0 }}
              className="absolute inset-0 pointer-events-none"
              aria-hidden={!isActive}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "low"}
                loading={idx === 0 ? "eager" : "lazy"}
                quality={85}
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          );
        })}

        {/* Constant directional scrims so text contrast never flickers */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#1E2024]/92 via-[#1E2024]/48 to-[#1E2024]/25 pointer-events-none" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#1E2024]/75 via-[#1E2024]/30 to-transparent pointer-events-none" />

        {/* Foreground Editorial Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 md:py-24">
          <div className="max-w-3xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ARCH_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-[var(--text-on-dark)]"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-brass)]" />
              <span>{t.heroBadge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: ARCH_EASE }}
              className="font-editorial text-3xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-white leading-[1.1]"
            >
              {locale === "hi" ? (
                <>
                  आपकी जीवनशैली के अनुसार{" "}
                  <span className="relative inline-block text-[#b38b54]">
                    डिज़ाइन
                    <svg
                      viewBox="0 0 180 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="absolute -bottom-1.5 left-0 w-full h-3"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 10.5C48 3.5 128 2.5 177 8.5"
                        stroke="var(--accent-brass)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  किए गए इंटीरियर।
                </>
              ) : (
                <>
                  Interiors{" "}
                  <span className="relative inline-block text-[#b38b54]">
                    designed
                    <svg
                      viewBox="0 0 220 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="absolute -bottom-1.5 left-0 w-full h-3"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 10.5C58 3.5 156 2.5 217 8.5"
                        stroke="var(--accent-brass)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  around the way you live.
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: ARCH_EASE }}
              className="font-[family-name:var(--font-poppins)] text-base sm:text-lg font-normal text-white/85 max-w-2xl leading-relaxed"
            >
              {t.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: ARCH_EASE }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <Button
                size="lg"
                variant="brass"
                onClick={() => openQuoteDrawer("Home Hero CTA")}
              >
                {t.ctaQuote}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Link href="/projects">{t.ctaProjects}</Link>
              </Button>
            </motion.div>

            {/* Slide Indicator Pills */}
            <div className="flex items-center gap-3 pt-4">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className="group flex items-center gap-2 text-left cursor-pointer"
                  aria-label={`View slide ${idx + 1}: ${s.label}`}
                >
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === slideIdx
                        ? "w-8 bg-[var(--accent-brass)]"
                        : "w-3 bg-white/35 group-hover:bg-white/60"
                    }`}
                  />
                  <span
                    className={`hidden sm:inline text-xs ${
                      idx === slideIdx ? "text-white font-medium" : "text-white/55"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Bar */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-stone)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7 grid grid-cols-2 lg:grid-cols-5 gap-6 items-center">
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-[var(--text-charcoal)] tabular-nums">
              <NumberTicker value={2020} />
            </p>
            <p className="text-xs text-[var(--text-ladder-grey)] mt-0.5">
              Serving Lucknow Since
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-[var(--text-charcoal)] tabular-nums">
              <NumberTicker value={140} suffix="+" />
            </p>
            <p className="text-xs text-[var(--text-ladder-grey)] mt-0.5">
              Spaces Delivered
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-[var(--text-charcoal)] tabular-nums">
              <NumberTicker value={125} suffix="+" />
            </p>
            <p className="text-xs text-[var(--text-ladder-grey)] mt-0.5">
              Happy Families & Brands
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Award className="h-8 w-8 text-[var(--accent-brass)] shrink-0" />
            <div>
              <p className="text-sm font-bold text-[var(--text-charcoal)]">
                Trust Seal Verified
              </p>
              <p className="text-xs text-[var(--text-ladder-grey)]">
                IndiaMART & GST Registered
              </p>
            </div>
          </div>
          <div className="col-span-2 lg:col-span-1 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-sage)]/15 text-[var(--accent-sage)]">
              <Star className="h-5 w-5 fill-current" />
            </div>
            <div>
              <p className="text-sm font-bold text-[var(--text-charcoal)] flex items-center gap-1">
                4.9 / 5 Google Rating
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
              </p>
              <p className="text-xs text-[var(--text-ladder-grey)]">
                On-time Lucknow handover
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
