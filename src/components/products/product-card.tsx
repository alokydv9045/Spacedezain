"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Factory, Heart, Scale } from "lucide-react";
import type { ProductDetailItem } from "@/data/catalog-data";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: ProductDetailItem }) {
  const { wishlistSlugs, toggleWishlist, compareSlugs, toggleCompare, openQuoteDrawer } =
    useApp();

  const href = `/products/${product.categorySlug}/${product.slug}`;
  const isSaved = wishlistSlugs.includes(product.slug);
  const isCompared = compareSlugs.includes(product.slug);

  return (
    <article className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden flex flex-col justify-between shadow-xs hover:border-[var(--plum-300)] hover:shadow-lg transition-all duration-300">
      <div>
        <div className="relative h-56 w-full overflow-hidden bg-[var(--plum-900)]">
          <Link href={href} className="block h-full w-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[var(--plum-900)]/90 px-3 py-1 text-[11px] font-semibold text-[var(--gold-300)]">
            {product.subGroup}
          </span>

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

        <div className="p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
            <Link
              href={`/products/${product.categorySlug}`}
              className="uppercase tracking-wider text-[var(--gold-700)] hover:underline truncate"
            >
              {product.category}
            </Link>
            <span
              className={cn(
                "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                product.sourcingOrigin === "Direct China Import"
                  ? "bg-[var(--gold-100)] text-[var(--gold-900)]"
                  : "text-[var(--text-muted)]"
              )}
            >
              {product.sourcingOrigin === "Direct China Import"
                ? "China Direct Import"
                : product.specs.factoryLeadTime}
            </span>
          </div>

          <Link href={href} className="block">
            <h3 className="font-editorial text-xl font-bold text-[var(--text)] group-hover:text-[var(--plum-700)] transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>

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
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--plum-700)]">
          <Factory className="h-3.5 w-3.5 text-[var(--gold-700)] shrink-0" />
          <span className="truncate">{product.specs.coreMaterial}</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="primary"
            className="flex-1"
            onClick={() => openQuoteDrawer(`Product: ${product.name}`)}
          >
            Request Quote
          </Button>
          <Button size="sm" variant="outline" asChild>
            <Link href={href}>
              Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
