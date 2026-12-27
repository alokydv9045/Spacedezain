"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  CATALOG_CATEGORIES,
  PRODUCT_ITEMS,
  type CatalogCategory,
} from "@/data/catalog-data";
import { ARCH_EASE } from "@/lib/motion";
import { ProductCard } from "@/components/products/product-card";
import { cn } from "@/lib/utils";

export function CatalogExplorer({
  lockedCategory,
}: {
  lockedCategory?: CatalogCategory;
}) {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("category") as CatalogCategory | null;
  const queryParam = (searchParams.get("q") ?? "").trim().toLowerCase();

  const initialCategory: "All" | CatalogCategory =
    lockedCategory ??
    (catParam && CATALOG_CATEGORIES.includes(catParam) ? catParam : "All");

  const [selectedCategory, setSelectedCategory] = useState<"All" | CatalogCategory>(
    initialCategory
  );
  const [visibleLimit, setVisibleLimit] = useState<number>(18);

  const activeCategory: "All" | CatalogCategory = lockedCategory ?? selectedCategory;

  const filtered = useMemo(() => {
    return PRODUCT_ITEMS.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      if (queryParam) {
        const hay = `${item.name} ${item.sku} ${item.category} ${item.subGroup} ${item.description}`.toLowerCase();
        if (!hay.includes(queryParam)) return false;
      }
      return true;
    });
  }, [activeCategory, queryParam]);

  const visibleItems = filtered.slice(0, visibleLimit);

  return (
    <div className="space-y-6">
      {!lockedCategory && (
        <div
          className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
          role="tablist"
          aria-label="Filter products by category"
        >
          {(["All", ...CATALOG_CATEGORIES] as const).map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleLimit(18);
                }}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                  isActive
                    ? "bg-[var(--plum-900)] text-white shadow-xs"
                    : "bg-[var(--plum-50)]/70 text-[var(--text)] hover:bg-[var(--plum-50)] hover:text-[var(--plum-700)]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item, idx) => (
          <motion.div
            key={item.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25), ease: ARCH_EASE }}
            className="h-full"
          >
            <ProductCard product={item} />
          </motion.div>
        ))}
      </div>

      {filtered.length > visibleLimit && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleLimit((prev) => prev + 18)}
            className="rounded-full border border-[var(--plum-300)] bg-[var(--surface)] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[var(--plum-700)] hover:bg-[var(--plum-50)] transition-colors cursor-pointer shadow-xs"
          >
            Show More Products ({filtered.length - visibleLimit} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
