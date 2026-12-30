"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, CheckCircle2, Eye, Heart, Images, Layers, Scale, X } from "lucide-react";
import type { ProductDetailItem } from "@/data/catalog-data";
import { useApp } from "@/components/providers/app-providers";
import { ProductDetailActions } from "@/components/products/product-actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: ProductDetailItem }) {
  const [detailOpen, setDetailOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0] ?? "");
  const { wishlistSlugs, toggleWishlist, compareSlugs, toggleCompare, openProductEnquiry } =
    useApp();

  const galleryImages = (
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.image]
  ).slice(0, 5);

  const categoryHref = `/products/${product.categorySlug}`;
  const isSaved = wishlistSlugs.includes(product.slug);
  const isCompared = compareSlugs.includes(product.slug);

  return (
    <Dialog.Root open={detailOpen} onOpenChange={setDetailOpen}>
      <article className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden flex flex-col justify-between shadow-xs hover:border-[var(--plum-300)] hover:shadow-lg transition-all duration-300">
        <div>
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-white border-b border-[var(--border)]/60">
            <button
              type="button"
              onClick={() => setDetailOpen(true)}
              aria-label={`View details for ${product.name}`}
              className="relative block h-full w-full cursor-pointer text-left"
            >
              <Image
                src={activeImage}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[var(--plum-900)]/90 px-3 py-1 text-[11px] font-semibold text-[var(--gold-300)]">
              {product.subGroup}
            </span>
            {galleryImages.length > 1 && (
              <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                <Images className="h-3 w-3 text-[var(--gold-300)]" />
                {galleryImages.length} Designs
              </span>
            )}

            {/* Quick Wishlist & Compare Pills */}
            <div className="absolute top-3 right-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleWishlist(product.slug, product.name)}
                aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                aria-pressed={isSaved}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer",
                  isSaved
                    ? "bg-[var(--plum-700)] border-[var(--gold-300)] text-white"
                    : "bg-black/45 border-white/25 text-white hover:bg-[var(--plum-700)]"
                )}
              >
                <Heart className={cn("h-3.5 w-3.5", isSaved && "fill-current text-[var(--gold-300)]")} />
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product.slug, product.name)}
                aria-label={isCompared ? `Remove ${product.name} from comparison` : `Compare ${product.name}`}
                aria-pressed={isCompared}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer",
                  isCompared
                    ? "bg-[var(--gold-500)] border-[var(--gold-300)] text-[var(--plum-900)]"
                    : "bg-black/45 border-white/25 text-white hover:bg-[var(--gold-500)] hover:text-[var(--plum-900)]"
                )}
              >
                <Scale className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {galleryImages.length > 1 && (
            <div className="px-4 pt-2.5 pb-1 bg-[var(--bg)]/50 border-b border-[var(--border)]/60">
              <div className="flex flex-wrap gap-1.5">
                {galleryImages.map((imgSrc, idx) => {
                  const selected = activeImage === imgSrc;
                  return (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() => setActiveImage(imgSrc)}
                      aria-label={`Preview ${product.name} design ${idx + 1}`}
                      className={cn(
                        "relative h-10 w-12 overflow-hidden rounded-lg border bg-white transition-all cursor-pointer",
                        selected
                          ? "border-[var(--plum-700)] ring-2 ring-[var(--gold-500)]/60"
                          : "border-[var(--border)] opacity-80 hover:opacity-100 hover:border-[var(--plum-300)]"
                      )}
                    >
                      <Image
                        src={imgSrc}
                        alt={`${product.name} design ${idx + 1}`}
                        fill
                        sizes="48px"
                        className="object-contain p-0.5"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="p-5 sm:p-6 space-y-3">
            <button
              type="button"
              onClick={() => setDetailOpen(true)}
              className="block text-left cursor-pointer"
            >
              <h3 className="font-editorial text-xl font-bold text-[var(--text)] group-hover:text-[var(--plum-700)] transition-colors leading-snug">
                {product.name}
              </h3>
            </button>

            <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {product.materials.slice(0, 3).map((mat) => (
                <span
                  key={mat}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--text)]"
                >
                  {mat}
                </span>
              ))}
              {product.finishes.slice(0, 2).map((fin) => (
                <span
                  key={fin}
                  className="rounded-md bg-[var(--plum-50)] px-2 py-0.5 text-[11px] font-medium text-[var(--plum-700)]"
                >
                  {fin}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[var(--border)] space-y-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-muted)]">
            <Layers className="h-3.5 w-3.5 text-[var(--gold-700)] shrink-0" />
            <span className="truncate">
              <strong className="text-[var(--text)]">Options:</strong>{" "}
              {product.variants.slice(0, 3).join(" · ")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="primary"
              className="flex-1"
              onClick={() => setDetailOpen(true)}
            >
              <Eye className="h-3.5 w-3.5" />
              View Specs
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openProductEnquiry({
                  sku: product.sku,
                  name: product.name,
                  category: product.category,
                  image: product.image,
                  variants: product.variants,
                  selectedVariant,
                })
              }
            >
              Enquire
            </Button>
          </div>
        </div>
      </article>

      {/* Product Spec-Sheet Modal */}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <Dialog.Content
          data-lenis-prevent
          className="fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-4xl max-h-[90vh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl focus:outline-none"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)]/95 px-6 py-4 backdrop-blur-md">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span className="uppercase tracking-widest text-[var(--gold-700)]">
                  {product.category}
                </span>
              </div>
              <Dialog.Title className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text)] truncate mt-0.5">
                {product.name}
              </Dialog.Title>
            </div>
            <Dialog.Close
              aria-label="Close product details"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] hover:bg-[var(--plum-50)] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </Dialog.Close>
          </div>

          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-white">
                <Image
                  src={activeImage}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain p-1.5"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[var(--plum-900)]/90 px-3 py-1 text-[11px] font-semibold text-[var(--gold-300)]">
                  {product.sourcingOrigin === "Direct China Import"
                    ? "Direct China Import"
                    : "In House Plant"}
                </span>
              </div>

              {galleryImages.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {galleryImages.map((imgSrc, idx) => {
                    const selected = activeImage === imgSrc;
                    return (
                      <button
                        key={imgSrc}
                        type="button"
                        onClick={() => setActiveImage(imgSrc)}
                        aria-label={`View ${product.name} variation ${idx + 1}`}
                        className={cn(
                          "relative aspect-square overflow-hidden rounded-xl border-2 bg-white transition-all cursor-pointer",
                          selected
                            ? "border-[var(--plum-700)] ring-2 ring-[var(--gold-500)]/60"
                            : "border-[var(--border)] opacity-75 hover:opacity-100"
                        )}
                      >
                        <Image
                          src={imgSrc}
                          alt={`${product.name} design ${idx + 1}`}
                          fill
                          sizes="80px"
                          className="object-contain p-0.5"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {product.rooms.map((room) => (
                  <span
                    key={room}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]"
                  >
                    {room}
                  </span>
                ))}
                {product.materials.map((mat) => (
                  <span
                    key={mat}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text)]"
                  >
                    {mat}
                  </span>
                ))}
                {product.finishes.map((fin) => (
                  <span
                    key={fin}
                    className="rounded-full bg-[var(--plum-50)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--plum-700)]"
                  >
                    {fin}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <Dialog.Description className="text-sm text-[var(--text-muted)] leading-relaxed">
                {product.description}
              </Dialog.Description>

              {product.variants.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Select Size / Configuration
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => {
                      const active = selectedVariant === variant;
                      return (
                        <button
                          key={variant}
                          type="button"
                          onClick={() => setSelectedVariant(variant)}
                          className={cn(
                            "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                            active
                              ? "border-[var(--plum-700)] bg-[var(--plum-700)] text-white"
                              : "border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--plum-300)]"
                          )}
                        >
                          {variant}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 text-xs">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Core Material
                  </span>
                  <span className="font-semibold text-[var(--text)]">{product.specs.coreMaterial}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Dimensions &amp; Sizing
                  </span>
                  <span className="font-semibold text-[var(--text)]">{product.specs.customSizing}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Hardware &amp; Build
                  </span>
                  <span className="font-semibold text-[var(--text)]">{product.specs.hardwareAndFit}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Finish Options
                  </span>
                  <span className="font-semibold text-[var(--text)]">{product.specs.finishOptions}</span>
                </div>
              </div>

              {product.highlights.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--plum-700)]">
                    Product Specifications
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[var(--text)]">
                    {product.highlights.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--gold-700)] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <ProductDetailActions product={product} selectedVariant={selectedVariant} />

              <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-xs">
                <Link
                  href={categoryHref}
                  onClick={() => setDetailOpen(false)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--plum-700)] hover:underline"
                >
                  Browse all {product.category}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
