"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Factory, Layers, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import { NumberTicker } from "@/components/magic/number-ticker";
import { Reveal } from "@/components/motion/Reveal";
import { HERO_BACKGROUND, HOMEPAGE_HIGHLIGHTS, UI_COPY } from "@/data/site-data";
import { ARCH_EASE } from "@/lib/motion";

export function HeroSection() {
  const { openQuoteDrawer } = useApp();
  const t = UI_COPY;
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <>
      <section
        ref={heroRef}
        className="relative min-h-[76svh] sm:min-h-[84vh] pt-24 flex items-end overflow-hidden bg-[var(--plum-900)]"
      >
        {/* Single Hero Section Background Image with Scroll Parallax */}
        <motion.div
          style={prefersReduced ? undefined : { y: bgY }}
          className="absolute inset-0 pointer-events-none will-change-transform"
        >
          <Image
            src={HERO_BACKGROUND.src}
            alt={HERO_BACKGROUND.alt}
            fill
            priority
            fetchPriority="high"
            loading="eager"
            quality={75}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Lightened Plum Scrims keeping the interior crisp and natural */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#33071F]/55 via-[#33071F]/12 to-transparent pointer-events-none" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#33071F]/62 via-[#33071F]/20 to-transparent pointer-events-none" />

        {/* Foreground Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 md:py-24">
          <div className="max-w-3xl space-y-5 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: ARCH_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--gold-500)]/45 bg-[var(--plum-900)]/70 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-semibold text-[var(--gold-300)]"
            >
              <ShieldCheck className="h-4 w-4 text-[var(--gold-500)] shrink-0" />
              <span>{t.heroBadge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: ARCH_EASE }}
              className="font-editorial text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-bold tracking-tight text-white leading-[1.08]"
            >
              <span className="block text-xs sm:text-sm font-sans font-semibold uppercase tracking-[0.24em] text-[var(--gold-300)]/95 mb-2.5">
                Space Dezain
              </span>
              We shape what you{" "}
              <span className="relative inline-block text-[var(--gold-300)]">
                imagine
                <svg
                  viewBox="0 0 220 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 w-full h-2.5 sm:h-3"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M3 10.5C58 3.5 156 2.5 217 8.5"
                    stroke="var(--gold-500)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    initial={prefersReduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    animate={
                      prefersReduced
                        ? { pathLength: 1, opacity: 1 }
                        : {
                            pathLength: [0, 1, 1, 0],
                            opacity: [0, 1, 1, 0],
                          }
                    }
                    transition={
                      prefersReduced
                        ? undefined
                        : {
                            duration: 3.4,
                            times: [0, 0.28, 0.78, 1],
                            ease: "easeInOut",
                            repeat: Infinity,
                            repeatDelay: 0.6,
                            delay: 0.25,
                          }
                    }
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: ARCH_EASE }}
              className="text-base sm:text-lg lg:text-xl font-normal text-white/90 max-w-2xl leading-relaxed"
            >
              {t.heroSubtitle}
            </motion.p>

            {/* Primary button on plum section: dark text on gold */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: ARCH_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Button
                size="lg"
                variant="gold"
                onClick={() => openQuoteDrawer("Hero: Get a free consultation")}
              >
                {t.ctaHero}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/35 bg-white/10 text-white hover:bg-white/20 hover:text-white hover:border-white/60 backdrop-blur-xs"
              >
                <Link href="/products">Explore 9-Category Products</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights Strip (Exact 3 Brand Pillars + Direct Trust Markers) */}
      <section className="border-b border-[var(--border)] bg-[var(--plum-50)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6 items-center">
          <Reveal delay={0.02}>
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--plum-700)] text-white shrink-0 shadow-xs">
                <span className="font-editorial text-lg font-bold tabular-nums">
                  <NumberTicker value={15} suffix="+" />
                </span>
              </div>
              <div>
                <p className="text-base font-bold text-[var(--text)]">
                  {HOMEPAGE_HIGHLIGHTS[0].title}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {HOMEPAGE_HIGHLIGHTS[0].text}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-[var(--plum-700)] shrink-0 shadow-xs">
                <Factory className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-bold text-[var(--text)]">
                  {HOMEPAGE_HIGHLIGHTS[1].title}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {HOMEPAGE_HIGHLIGHTS[1].text}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-[var(--gold-700)] shrink-0 shadow-xs">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-bold text-[var(--text)]">
                  {HOMEPAGE_HIGHLIGHTS[2].title}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {HOMEPAGE_HIGHLIGHTS[2].text}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="hidden lg:block">
            <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
              <CheckCircle2 className="h-5 w-5 text-[var(--success)] shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[var(--text)]">
                  Civil Engineers &amp; Designers
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Zero middleman commissions
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
