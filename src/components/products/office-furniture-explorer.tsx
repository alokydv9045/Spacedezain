"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Armchair,
  Grid3X3,
  Layers,
  RotateCcw,
  Sofa,
  Table2,
  X,
} from "lucide-react";
import type { ProductDetailItem } from "@/data/catalog-data";
import { ProductCard } from "@/components/products/product-card";
import { ARCH_EASE, ARCH_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

type OfficeGroupKey =
  | "all"
  | "tables"
  | "chairs"
  | "sofas-waiting"
  | "partitions"
  | "stools";

interface TypeFilterMeta {
  slug: string;
  label: string;
  group: Exclude<OfficeGroupKey, "all">;
}

const GROUP_TABS: {
  key: OfficeGroupKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "all", label: "All", icon: Grid3X3 },
  { key: "tables", label: "Tables & Desks", icon: Table2 },
  { key: "chairs", label: "Office Chairs", icon: Armchair },
  { key: "sofas-waiting", label: "Sofas & Waiting", icon: Sofa },
  { key: "partitions", label: "Partitions", icon: Layers },
  { key: "stools", label: "Stools & Café", icon: Armchair },
];

const OFFICE_TYPE_FILTERS: TypeFilterMeta[] = [
  { slug: "office-table-series", label: "Office Table", group: "tables" },
  { slug: "corporate-conference-table", label: "Conference Table", group: "tables" },
  { slug: "meeting-huddle-table", label: "Meeting Table", group: "tables" },
  { slug: "reception-tables", label: "Reception Table", group: "tables" },
  { slug: "office-partitions", label: "Office Partitions", group: "partitions" },
  { slug: "director-executive-chairs", label: "Director Chairs", group: "chairs" },
  { slug: "visitor-office-chairs", label: "Visitor Chairs", group: "chairs" },
  { slug: "workstation-chairs", label: "Workstation Chairs", group: "chairs" },
  { slug: "mesh-series-chairs", label: "Mesh Series Chairs", group: "chairs" },
  { slug: "official-sofa-sets", label: "Official Sofa Sets", group: "sofas-waiting" },
  { slug: "modular-corner-sofa", label: "Cabin Lounge Sofa", group: "sofas-waiting" },
  { slug: "reception-bench-series", label: "Reception Bench", group: "sofas-waiting" },
  { slug: "lobby-waiting-seating", label: "Lobby Waiting Bench", group: "sofas-waiting" },
  { slug: "office-partitions", label: "Glass Partitions", group: "partitions" },
  { slug: "fluted-glass-cabin-partitions", label: "Fluted Glass Cabin", group: "partitions" },
  { slug: "acoustic-desk-dividers", label: "Desk Dividers", group: "partitions" },
  { slug: "slatted-walnut-room-dividers", label: "Slatted Divider", group: "partitions" },
  { slug: "office-cafe-stool-series", label: "Stool Series", group: "stools" },
  { slug: "breakout-cafe-chairs", label: "Breakout Chair", group: "stools" },
  { slug: "pantry-bar-stools", label: "Pantry Bar Stool", group: "stools" },
  { slug: "collaborative-lounge-stools", label: "Lounge Chair", group: "stools" },
  { slug: "designer-puff-chairs", label: "Puff Chair", group: "stools" },
];

const TYPE_GROUP_MAP = new Map<string, Exclude<OfficeGroupKey, "all">>(
  OFFICE_TYPE_FILTERS.map((t) => [t.slug, t.group])
);

export function OfficeFurnitureExplorer({
  products,
}: {
  products: ProductDetailItem[];
}) {
  const searchParams = useSearchParams();
  const initialGroupParam = searchParams.get("group") as OfficeGroupKey | null;
  const initialTypeParam = searchParams.get("type");

  const validInitialGroup: OfficeGroupKey =
    initialGroupParam && GROUP_TABS.some((g) => g.key === initialGroupParam)
      ? initialGroupParam
      : initialTypeParam && TYPE_GROUP_MAP.has(initialTypeParam)
        ? (TYPE_GROUP_MAP.get(initialTypeParam) ?? "all")
        : "all";

  const [activeGroup, setActiveGroup] = useState<OfficeGroupKey>(validInitialGroup);
  const [activeType, setActiveType] = useState<string | null>(
    initialTypeParam && TYPE_GROUP_MAP.has(initialTypeParam) ? initialTypeParam : null
  );

  const visibleTypeChips = useMemo(() => {
    if (activeGroup === "all") return OFFICE_TYPE_FILTERS;
    return OFFICE_TYPE_FILTERS.filter((t) => t.group === activeGroup);
  }, [activeGroup]);

  const filtered = useMemo(() => {
    return products.filter((item) => {
      const itemGroup = TYPE_GROUP_MAP.get(item.slug);
      if (activeGroup !== "all" && itemGroup !== activeGroup) return false;
      if (activeType && item.slug !== activeType) return false;
      return true;
    });
  }, [products, activeGroup, activeType]);

  const hasFilters = activeGroup !== "all" || Boolean(activeType);

  const resetFilters = () => {
    setActiveGroup("all");
    setActiveType(null);
  };

  const handleGroupClick = (key: OfficeGroupKey) => {
    setActiveGroup(key);
    setActiveType(null);
  };

  return (
    <div className="space-y-8">
      {/* Multi-Level Filter Bar */}
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 shadow-xs space-y-4">
        {/* Level 1: Group Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-4"
          role="tablist"
          aria-label="Office furniture categories"
        >
          {GROUP_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeGroup === tab.key && !activeType;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleGroupClick(tab.key)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                  isActive
                    ? "text-white"
                    : "text-[var(--text)] bg-[var(--plum-50)]/60 hover:bg-[var(--plum-50)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="office-group-tab-pill"
                    transition={ARCH_SPRING}
                    className="absolute inset-0 rounded-full bg-[var(--plum-900)] shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  className={cn(
                    "relative z-10 h-3.5 w-3.5",
                    isActive ? "text-[var(--gold-300)]" : "text-[var(--plum-700)]"
                  )}
                />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Level 2: Exact Furniture Type Chips */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--gold-700)]">
            Filter by Furniture Type
          </p>
          <div className="flex flex-wrap gap-2">
            {visibleTypeChips.map((chip) => {
              const isSelected = activeType === chip.slug;
              return (
                <button
                  key={chip.slug}
                  type="button"
                  onClick={() =>
                    setActiveType((prev) => (prev === chip.slug ? null : chip.slug))
                  }
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    isSelected
                      ? "border-[var(--gold-500)] bg-[var(--gold-50)] text-[var(--plum-900)] shadow-xs"
                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:border-[var(--plum-300)] hover:text-[var(--plum-700)]"
                  )}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Count */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-[var(--text-muted)]">
        <div className="flex items-center gap-3">
          <p>
            Showing <strong className="text-[var(--text)]">{filtered.length}</strong> of{" "}
            <strong className="text-[var(--text)]">{products.length}</strong> Office Furniture lines
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--plum-50)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--plum-700)] hover:bg-[var(--plum-100)] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
        {activeType && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--gold-50)] border border-[var(--gold-200)] px-3 py-0.5 text-xs font-semibold text-[var(--plum-900)]">
            {OFFICE_TYPE_FILTERS.find((t) => t.slug === activeType)?.label}
            <button
              type="button"
              onClick={() => setActiveType(null)}
              aria-label="Remove type filter"
              className="hover:text-[var(--plum-700)] cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        )}
      </div>

      {/* Product Grid / Empty State */}
      <AnimatePresence mode="popLayout">
        {filtered.length > 0 ? (
          <motion.div
            key={`${activeGroup}-${activeType ?? "all"}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: ARCH_EASE }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((item, idx) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.2), ease: ARCH_EASE }}
                className="h-full"
              >
                <ProductCard product={item} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center space-y-4"
          >
            <Grid3X3 className="h-10 w-10 text-[var(--gold-700)] mx-auto opacity-80" />
            <div className="space-y-1">
              <h3 className="font-editorial text-2xl font-bold text-[var(--text)]">
                No matching office furniture found
              </h3>
              <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
                Try clearing your search term or switching back to all office furniture categories.
              </p>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--plum-900)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--plum-700)] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset All Filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
