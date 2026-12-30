"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";
import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  FileUp,
  Quote,
  Star,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { PROJECTS } from "@/data/site-data";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/utils";

const TESTIMONIALS = PROJECTS.filter((p) => p.testimonial).map((p) => ({
  ...p.testimonial!,
  project: p.title,
  scopeLabel: p.scopeLabel,
  image: p.image,
}));

const emptySubscribe = () => () => {};

export function ConversionSections() {
  const { openQuoteDrawer } = useApp();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", dragFree: false });
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!emblaApi || reviewsPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 3200);
    return () => window.clearInterval(timer);
  }, [emblaApi, reviewsPaused]);

  return (
    <>
      {/* Finish Compare */}
      <section className="py-16 sm:py-24 bg-[var(--surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal variant="left" className="lg:col-span-5 space-y-5">
              <span className="text-micro text-[var(--gold-700)]">
                In House Plant Precision
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)]">
                Compare Finishes: Sage Green &amp; Walnut vs. High Gloss Slate Grey
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Slide across to compare two modular kitchen finishes manufactured in our own plant, from warm sage green cabinetry with tinted walnut pantry units to handleless high gloss grey with fluted glass uppers.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" onClick={() => openQuoteDrawer("Before/After: Kitchen Quote")}>
                  Get Factory Kitchen Quote
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/products/modular-kitchens-wardrobes">
                    Explore Kitchen Specs
                  </Link>
                </Button>
              </div>
            </Reveal>

          <Reveal variant="right" delay={0.1} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] shadow-xl aspect-[4/3] sm:aspect-[16/10]">
              {isClient ? (
                <ReactCompareSlider
                  className="h-full w-full"
                  itemOne={
                    <ReactCompareSliderImage
                      src="/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg"
                      alt="Sage green modular kitchen with dining island and tinted glass walnut pantry manufactured by Space Dezain"
                    />
                  }
                  itemTwo={
                    <ReactCompareSliderImage
                      src="/images/kitchens/grey-high-gloss-modular-kitchen-fluted-glass-cabinets.jpeg"
                      alt="High gloss slate grey modular kitchen with fluted glass profile uppers manufactured by Space Dezain"
                    />
                  }
                />
              ) : (
                <Image
                  src="/images/kitchens/sage-green-modular-kitchen-dining-pantry-cove-ceiling.jpeg"
                  alt="Sage green modular kitchen with dining island and tinted glass walnut pantry manufactured by Space Dezain"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              )}
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-16 sm:py-24 bg-[var(--plum-50)]/65 border-y border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div>
                <span className="text-micro text-[var(--gold-700)]">
                  Client Satisfaction
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--text)] mt-2">
                  15 Years of Delivering On Time &amp; On Budget
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/testimonials"
                  className="hidden sm:inline-flex text-xs font-semibold text-[var(--plum-700)] hover:underline mr-1"
                >
                  All Reviews &rarr;
                </Link>
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => emblaApi?.scrollPrev()}
                  className="h-10 w-10 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--plum-700)] flex items-center justify-center hover:bg-[var(--plum-50)] hover:scale-105 transition-all cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => emblaApi?.scrollNext()}
                  className="h-10 w-10 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--plum-700)] flex items-center justify-center hover:bg-[var(--plum-50)] hover:scale-105 transition-all cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              className="overflow-hidden py-2 -my-2"
              ref={emblaRef}
              onMouseEnter={() => setReviewsPaused(true)}
              onMouseLeave={() => setReviewsPaused(false)}
              onFocus={() => setReviewsPaused(true)}
              onBlur={() => setReviewsPaused(false)}
            >
              <div className="flex -ml-5 md:-ml-6">
                {TESTIMONIALS.map((item) => (
                  <div
                    key={item.project}
                    className="min-w-0 shrink-0 grow-0 basis-full md:basis-1/2 lg:basis-1/3 pl-5 md:pl-6"
                  >
                    <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm hover:border-[var(--plum-300)] transition-colors">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex gap-1 text-[var(--gold-700)]">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-current" />
                            ))}
                          </div>
                          <Quote className="h-5 w-5 text-[var(--plum-300)] shrink-0" />
                        </div>
                        <p className="text-sm text-[var(--text)] leading-relaxed">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>

                      <div className="flex items-center gap-3.5 pt-5 border-t border-[var(--border)]">
                        <div className="relative h-11 w-11 rounded-full overflow-hidden border border-[var(--border)] shrink-0">
                          <Image
                            src={item.image}
                            alt={item.project}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[var(--text)] truncate">
                            {item.author}
                          </p>
                          <p className="text-xs text-[var(--text-muted)] leading-snug mt-0.5">
                            {item.role} · {item.scopeLabel}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Flagship Plum Call To Action: Share Floor Plan */}
      <section className="py-16 sm:py-24 bg-[var(--bg)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="scale">
            <div className="rounded-3xl bg-[var(--plum-700)] border border-[var(--gold-500)]/40 p-8 sm:p-12 lg:p-14 text-white shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-10">
              <div className="space-y-3 max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-300)]">
                  Free Consultation or Site Visit
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-white">
                  Planning a home or commercial project?
                </h2>
                <p className="text-base text-[var(--plum-100)] leading-relaxed">
                  Share your plot size or floor plan to book a free consultation or site visit.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Button
                  variant="gold"
                  size="lg"
                  onClick={() => openQuoteDrawer("Homepage CTA: Share floor plan")}
                >
                  <FileUp className="h-4 w-4" />
                  Share floor plan
                </Button>
                <a
                  href={buildWhatsAppUrl(SITE_CONFIG.whatsappIntroMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 hover:-translate-y-0.5 transition-all"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                  WhatsApp Floor Plan
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
