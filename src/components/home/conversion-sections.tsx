"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, Calculator, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import { BLOG_POSTS, PROJECTS } from "@/data/site-data";
import { formatINR } from "@/lib/utils";

const TESTIMONIALS = PROJECTS.filter((p) => p.testimonial).map((p) => ({
  ...p.testimonial!,
  project: p.title,
  locality: p.locality,
  image: p.image,
}));

export function ConversionSections() {
  const { openQuoteDrawer } = useApp();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [quickBhk, setQuickBhk] = useState<"2 BHK" | "3 BHK" | "4 BHK">("3 BHK");
  const [quickTier, setQuickTier] = useState<"Basic" | "Premium" | "Luxe">("Premium");

  const quickEstimates = {
    "2 BHK": { Basic: [380000, 520000], Premium: [580000, 820000], Luxe: [900000, 1350000] },
    "3 BHK": { Basic: [540000, 740000], Premium: [850000, 1250000], Luxe: [1350000, 2100000] },
    "4 BHK": { Basic: [750000, 1050000], Premium: [1250000, 1800000], Luxe: [1950000, 3200000] },
  };

  const [estMin, estMax] = quickEstimates[quickBhk][quickTier];

  return (
    <>
      {/* Section 7: Before / After Kitchen & Interior Comparison */}
      <section className="py-20 bg-[var(--bg-offwhite)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
              Design Transformation
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-charcoal)]">
              Compare Styles: Classic Teal vs. Minimalist Gloss Greige
            </h2>
            <p className="text-sm text-[var(--text-ladder-grey)] leading-relaxed">
              Slide across to compare two real Gray Ladder modular kitchens delivered in Aliganj and Indira Nagar—from heritage teal shaker shutters to handleless gloss greige with plinth LED lighting.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="brass" onClick={() => openQuoteDrawer("Before/After Section")}>
                Request Kitchen Quote
              </Button>
              <Button variant="outline" asChild>
                <Link href="/projects">View All Case Studies</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-stone)] shadow-xl aspect-[4/3] sm:aspect-[16/10]">
              <ReactCompareSlider
                itemOne={
                  <ReactCompareSliderImage
                    src="/images/kitchen-teal-brass.png"
                    alt="Teal and brass heritage modular kitchen"
                  />
                }
                itemTwo={
                  <ReactCompareSliderImage
                    src="/images/kitchen-greige-led.png"
                    alt="Modern gloss greige L-shaped modular kitchen with LED plinth"
                  />
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Testimonials Carousel */}
      <section className="py-20 bg-[var(--bg-stone)]/50 border-y border-[var(--border-stone)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
                Client Stories
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-charcoal)] mt-2">
                Loved Across Lucknow
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => emblaApi?.scrollPrev()}
                className="h-10 w-10 rounded-full border border-[var(--border-stone)] bg-[var(--bg-offwhite)] flex items-center justify-center hover:bg-[var(--bg-stone)] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => emblaApi?.scrollNext()}
                className="h-10 w-10 rounded-full border border-[var(--border-stone)] bg-[var(--bg-offwhite)] flex items-center justify-center hover:bg-[var(--bg-stone)] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.author}
                  className="min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                >
                  <div className="h-full rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-6 flex flex-col justify-between gap-5 shadow-sm">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-0.5 text-[var(--accent-brass)]">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <Quote className="h-5 w-5 text-[var(--border-stone)]" />
                      </div>
                      <p className="text-sm text-[var(--text-charcoal)] leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-stone)]">
                      <div className="relative h-11 w-11 rounded-full overflow-hidden border border-[var(--border-stone)] shrink-0">
                        <Image
                          src={item.image}
                          alt={item.project}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-charcoal)]">
                          {item.author}
                        </p>
                        <p className="text-xs text-[var(--text-ladder-grey)]">
                          {item.role} · {item.locality}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Interactive Cost Estimator Teaser */}
      <section className="py-20 bg-[var(--bg-offwhite)]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-5 sm:p-8 lg:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-offwhite)] px-3 py-1 text-xs font-semibold text-[var(--accent-brass)]">
                  <Calculator className="h-3.5 w-3.5" />
                  Instant Lucknow Cost Estimator
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-charcoal)]">
                  Plan Your Interior Budget in 15 Seconds
                </h2>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-ladder-grey)] mb-2">
                      Select Home Size
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(["2 BHK", "3 BHK", "4 BHK"] as const).map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setQuickBhk(b)}
                          className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                            quickBhk === b
                              ? "bg-[var(--bg-charcoal)] text-white"
                              : "bg-[var(--bg-offwhite)] text-[var(--text-charcoal)] border border-[var(--border-stone)]"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-ladder-grey)] mb-2">
                      Finish Tier
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(["Basic", "Premium", "Luxe"] as const).map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setQuickTier(tier)}
                          className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                            quickTier === tier
                              ? "bg-[var(--accent-brass)] text-white"
                              : "bg-[var(--bg-offwhite)] text-[var(--text-charcoal)] border border-[var(--border-stone)]"
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[var(--bg-offwhite)] border border-[var(--border-stone)] p-6 sm:p-7 text-center space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-ladder-grey)]">
                  Estimated Range ({quickBhk} · {quickTier})
                </p>
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-charcoal)] tabular-nums leading-snug">
                  {formatINR(estMin)} – {formatINR(estMax)}
                </p>
                <p className="text-xs text-[var(--text-ladder-grey)] leading-relaxed">
                  Includes modular kitchen, wardrobes, ceiling &amp; electricals.
                </p>
                <Button
                  variant="brass"
                  size="default"
                  className="w-full h-auto min-h-11 py-3 px-5 text-sm whitespace-normal text-center"
                  asChild
                >
                  <Link href="/cost-calculator">
                    <span>Get Room-by-Room Quote</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Latest Blog & Ideas */}
      <section className="py-20 bg-[var(--bg-stone)]/40 border-t border-[var(--border-stone)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
                Ideas & Cost Guides
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-charcoal)] mt-2">
                Lucknow Interior Insights
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-[var(--text-charcoal)] hover:text-[var(--accent-brass)]"
            >
              Read all articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] overflow-hidden hover:shadow-md transition-all"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[var(--accent-brass)] font-semibold">
                    <span>{post.category}</span>
                    <span>·</span>
                    <span className="text-[var(--text-ladder-grey)]">{post.readTime}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-[var(--text-charcoal)] group-hover:text-[var(--accent-brass)] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[var(--text-ladder-grey)] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
