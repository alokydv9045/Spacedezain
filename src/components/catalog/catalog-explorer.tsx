"use client";

import React, { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  CATALOG_CATEGORIES,
  PRODUCT_ITEMS,
  type CatalogCategory,
} from "@/data/catalog-data";
import { ARCH_EASE } from "@/lib/motion";
import { ProductCard } from "@/components/products/product-card";

export function CatalogExplorer({
  lockedCategory,
}: {
  lockedCategory?: CatalogCategory;
}) {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("category") as CatalogCategory | null;
  const queryParam = (searchParams.get("q") ?? "").trim().toLowerCase();

  const activeCategory: "All" | CatalogCategory =
    lockedCategory ??
    (catParam && CATALOG_CATEGORIES.includes(catParam) ? catParam : "All");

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

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map((item, idx) => (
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
  );
}
