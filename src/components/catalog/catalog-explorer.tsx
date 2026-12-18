"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  Filter,
  Heart,
  RotateCcw,
  Scale,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { AnimatePresence, motion } from "motion/react";
import {
  CATALOG_CATEGORIES,
  FINISH_FILTER_TAGS,
  MATERIAL_FILTER_TAGS,
  PRODUCT_CATEGORY_PAGES,
  PRODUCT_ITEMS,
  ROOM_FILTER_TAGS,
  getProductBySlug,
  type CatalogCategory,
  type FinishTag,
  type MaterialTag,
  type RoomTag,
  type SourcingOrigin,
} from "@/data/catalog-data";
import { ARCH_EASE, ARCH_SPRING } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { useApp } from "@/components/providers/app-providers";
import { buildWhatsAppUrl } from "@/lib/utils";

function parseTagList<T extends string>(
  rawSingle: string | null,
  rawMulti: string | null,
  allowed: readonly T[]
): T[] {
  const combined = rawMulti ?? rawSingle ?? "";
  if (!combined.trim()) return [];
  return combined
    .split(",")
    .map((s) => s.trim() as T)
    .filter((tag) => allowed.includes(tag));
}

export function CatalogExplorer({
  lockedCategory,
}: {
  lockedCategory?: CatalogCategory;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const {
    openQuoteDrawer,
    wishlistSlugs,
    toggleWishlist,
    clearWishlist,
    compareSlugs,
    toggleCompare,
    clearCompare,
  } = useApp();

  const initialCatParam = searchParams.get("category") as CatalogCategory | null;
  const [category, setCategory] = useState<"All" | CatalogCategory>(
    lockedCategory ??
      (initialCatParam && CATALOG_CATEGORIES.includes(initialCatParam)
        ? initialCatParam
        : "All")
  );
  const [selectedRooms, setSelectedRooms] = useState<RoomTag[]>(() =>
    parseTagList(searchParams.get("room"), searchParams.get("rooms"), ROOM_FILTER_TAGS)
  );
  const [selectedMaterials, setSelectedMaterials] = useState<MaterialTag[]>(() =>
    parseTagList(
      searchParams.get("material"),
      searchParams.get("materials"),
      MATERIAL_FILTER_TAGS
    )
  );
  const [selectedFinishes, setSelectedFinishes] = useState<FinishTag[]>(() =>
    parseTagList(searchParams.get("finish"), searchParams.get("finishes"), FINISH_FILTER_TAGS)
  );
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [originFilter, setOriginFilter] = useState<"All" | SourcingOrigin>("All");
  const [compareOpen, setCompareOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  const activeCategory = lockedCategory ?? category;

  const syncUrl = (
    nextCat: "All" | CatalogCategory,
    rooms: RoomTag[],
    materials: MaterialTag[],
    finishes: FinishTag[],
    nextQ: string
  ) => {
    const params = new URLSearchParams();
    if (!lockedCategory && nextCat !== "All") params.set("category", nextCat);
    if (rooms.length > 0) params.set("rooms", rooms.join(","));
    if (materials.length > 0) params.set("materials", materials.join(","));
    if (finishes.length > 0) params.set("finishes", finishes.join(","));
    if (nextQ.trim()) params.set("q", nextQ.trim());
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const toggleItem = <T extends string>(
    val: T,
    list: T[],
    setter: React.Dispatch<React.SetStateAction<T[]>>,
    type: "room" | "material" | "finish"
  ) => {
    const next = list.includes(val) ? list.filter((x) => x !== val) : [...list, val];
    setter(next);
    syncUrl(
      activeCategory,
      type === "room" ? (next as RoomTag[]) : selectedRooms,
      type === "material" ? (next as MaterialTag[]) : selectedMaterials,
      type === "finish" ? (next as FinishTag[]) : selectedFinishes,
      query
    );
  };

  const handleCategoryChange = (nextCat: "All" | CatalogCategory) => {
    setCategory(nextCat);
    syncUrl(nextCat, selectedRooms, selectedMaterials, selectedFinishes, query);
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    syncUrl(activeCategory, selectedRooms, selectedMaterials, selectedFinishes, val);
  };

  const clearFilters = () => {
    if (!lockedCategory) setCategory("All");
    setOriginFilter("All");
    setSelectedRooms([]);
    setSelectedMaterials([]);
    setSelectedFinishes([]);
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCT_ITEMS.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) return false;
      if (originFilter !== "All" && item.sourcingOrigin !== originFilter) return false;
      if (
        selectedRooms.length > 0 &&
        !selectedRooms.some((r) => item.rooms.includes(r))
      ) {
        return false;
      }
      if (
        selectedMaterials.length > 0 &&
        !selectedMaterials.some((m) => item.materials.includes(m))
      ) {
        return false;
      }
      if (
        selectedFinishes.length > 0 &&
        !selectedFinishes.some((f) => item.finishes.includes(f))
      ) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.category} ${item.subGroup} ${item.description} ${item.specs.coreMaterial} ${item.specs.finishOptions} ${item.materials.join(" ")} ${item.finishes.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, originFilter, selectedRooms, selectedMaterials, selectedFinishes, query]);

  const activeFilterCount =
    (!lockedCategory && activeCategory !== "All" ? 1 : 0) +
    (originFilter !== "All" ? 1 : 0) +
    selectedRooms.length +
    selectedMaterials.length +
    selectedFinishes.length +
    (query.trim() ? 1 : 0);

  const wishlistProducts = useMemo(
    () => wishlistSlugs.map(getProductBySlug).filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [wishlistSlugs]
  );

  const compareProducts = useMemo(
    () => compareSlugs.map(getProductBySlug).filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [compareSlugs]
  );

  return (
    <div className="space-y-8">
      {/* Category Switcher + SEO Category Links */}
      {!lockedCategory && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCategoryChange("All")}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategory === "All"
                    ? "text-white"
                    : "bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:bg-[var(--plum-50)]"
                }`}
              >
                {activeCategory === "All" && (
                  <motion.span
                    layoutId="catalog-cat-pill"
                    transition={ARCH_SPRING}
                    className="absolute inset-0 rounded-full bg-[var(--plum-700)]"
                  />
                )}
                <span className="relative z-10">All 7 Categories</span>
              </button>
              {CATALOG_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:bg-[var(--plum-50)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-cat-pill"
                        transition={ARCH_SPRING}
                        className="absolute inset-0 rounded-full bg-[var(--plum-700)]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-semibold text-[var(--plum-700)]">Dedicated Category Pages:</span>
            {PRODUCT_CATEGORY_PAGES.map((c) => (
              <Link
                key={c.slug}
                href={`/products/${c.slug}`}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 hover:border-[var(--plum-300)] hover:text-[var(--plum-700)] transition-colors"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Search, Shortlist Bar & 3-Axis Filter Panel */}
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 space-y-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-[var(--text-muted)] absolute left-3.5 top-3" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search L-shaped sofa, sliding wardrobe, WPC fluted, SPC, quartz..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] pl-10 pr-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--plum-700)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--plum-700)]">
              <Filter className="h-3.5 w-3.5" />
              Showing {filtered.length} product solutions
            </span>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--plum-50)]/70 px-3 py-1.5 font-semibold text-[var(--plum-700)] hover:bg-[var(--plum-50)] cursor-pointer"
            >
              <Heart className="h-3.5 w-3.5 text-[var(--plum-700)]" />
              Wishlist ({wishlistProducts.length})
            </button>

            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--gold-300)] bg-[var(--gold-50)] px-3 py-1.5 font-semibold text-[var(--gold-900)] hover:bg-[var(--gold-100)] cursor-pointer"
            >
              <Scale className="h-3.5 w-3.5 text-[var(--gold-700)]" />
              Compare ({compareProducts.length}/3)
            </button>

            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] px-2.5 py-1.5 font-semibold text-[var(--text-muted)] hover:text-[var(--plum-700)] hover:bg-[var(--plum-50)] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset ({activeFilterCount})
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-semibold text-[var(--text-muted)] mr-1">Origin:</span>
          {(["All", "In-House Plant", "Direct China Import"] as const).map((orig) => (
            <button
              key={orig}
              type="button"
              onClick={() => setOriginFilter(orig)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                originFilter === orig
                  ? "bg-[var(--gold-500)] text-[var(--plum-900)]"
                  : "border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:bg-[var(--plum-50)]"
              }`}
            >
              {orig === "All" ? "All Origins" : orig}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4 border-t border-[var(--border)]">
          {/* By Room */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
              By Room
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ROOM_FILTER_TAGS.map((room) => {
                const active = selectedRooms.includes(room);
                return (
                  <button
                    key={room}
                    type="button"
                    onClick={() => toggleItem(room, selectedRooms, setSelectedRooms, "room")}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--plum-700)] text-white"
                        : "bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--plum-50)]"
                    }`}
                  >
                    {room}
                  </button>
                );
              })}
            </div>
          </div>

          {/* By Material */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
              By Material
            </p>
            <div className="flex flex-wrap gap-1.5">
              {MATERIAL_FILTER_TAGS.map((mat) => {
                const active = selectedMaterials.includes(mat);
                return (
                  <button
                    key={mat}
                    type="button"
                    onClick={() =>
                      toggleItem(mat, selectedMaterials, setSelectedMaterials, "material")
                    }
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--plum-700)] text-white"
                        : "bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--plum-50)]"
                    }`}
                  >
                    {mat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* By Finish */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-700)]">
              By Finish
            </p>
            <div className="flex flex-wrap gap-1.5">
              {FINISH_FILTER_TAGS.map((fin) => {
                const active = selectedFinishes.includes(fin);
                return (
                  <button
                    key={fin}
                    type="button"
                    onClick={() => toggleItem(fin, selectedFinishes, setSelectedFinishes, "finish")}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--gold-500)] text-[var(--plum-900)]"
                        : "bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--gold-50)]"
                    }`}
                  >
                    {fin}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center space-y-4">
          <Search className="h-8 w-8 text-[var(--gold-700)] mx-auto" />
          <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
            No exact match for those combined filters
          </h2>
          <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
            Try removing one material or finish tag, or reset filters to browse all Space Dezain factory-direct solutions.
          </p>
          <Button variant="primary" onClick={clearFilters}>
            Reset All Filters
          </Button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.slug}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.025, 0.2), ease: ARCH_EASE }}
              >
                <ProductCard product={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Side-by-Side Compare Modal */}
      <Dialog.Root open={compareOpen} onOpenChange={setCompareOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--plum-900)]/55 backdrop-blur-xs" />
          <Dialog.Content
            data-lenis-prevent
            className="fixed left-1/2 top-1/2 z-50 w-[95vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-2xl max-h-[88vh] overflow-y-auto no-scrollbar space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--gold-700)]">
                  Side-by-Side Specification Comparison
                </p>
                <Dialog.Title className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text)] mt-1">
                  Compare Selected Products ({compareProducts.length}/3)
                </Dialog.Title>
              </div>
              <div className="flex items-center gap-2">
                {compareProducts.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCompare}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--error)] hover:bg-[var(--plum-50)] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close product comparison"
                    className="rounded-xl p-2 text-[var(--text-muted)] hover:bg-[var(--plum-50)] cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </Dialog.Close>
              </div>
            </div>

            {compareProducts.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)] py-8 text-center">
                Tap the scale icon on any 2 or 3 products to compare core materials, finishes, hardware, and factory timelines side-by-side.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border)]">
                      <th className="py-3 pr-4 font-semibold text-[var(--text-muted)] w-36">
                        Specification
                      </th>
                      {compareProducts.map((p) => (
                        <th key={p.slug} className="py-3 px-3 min-w-[190px]">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${p.categorySlug}?q=${encodeURIComponent(p.name)}`}
                              onClick={() => setCompareOpen(false)}
                              className="font-editorial text-base font-bold text-[var(--plum-700)] hover:underline"
                            >
                              {p.name}
                            </Link>
                            <button
                              type="button"
                              aria-label={`Remove ${p.name}`}
                              onClick={() => toggleCompare(p.slug, p.name)}
                              className="text-[var(--text-muted)] hover:text-[var(--error)] cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[var(--text)]">Category</td>
                      {compareProducts.map((p) => (
                        <td key={p.slug} className="py-3 px-3 text-[var(--text-muted)]">
                          {p.category} · {p.subGroup}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[var(--text)]">Core Material</td>
                      {compareProducts.map((p) => (
                        <td key={p.slug} className="py-3 px-3 font-medium text-[var(--text)]">
                          {p.specs.coreMaterial}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[var(--text)]">Finishes</td>
                      {compareProducts.map((p) => (
                        <td key={p.slug} className="py-3 px-3 text-[var(--text-muted)]">
                          {p.specs.finishOptions}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[var(--text)]">Hardware &amp; Fit</td>
                      {compareProducts.map((p) => (
                        <td key={p.slug} className="py-3 px-3 text-[var(--text-muted)]">
                          {p.specs.hardwareAndFit}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[var(--text)]">Factory Lead Time</td>
                      {compareProducts.map((p) => (
                        <td key={p.slug} className="py-3 px-3 font-semibold text-[var(--gold-700)]">
                          {p.specs.factoryLeadTime}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[var(--text)]">Custom Sizing</td>
                      {compareProducts.map((p) => (
                        <td key={p.slug} className="py-3 px-3 text-[var(--text-muted)]">
                          {p.specs.customSizing}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {compareProducts.length > 0 && (
              <div className="flex flex-wrap justify-end gap-3 pt-2 border-t border-[var(--border)]">
                <Button
                  variant="primary"
                  onClick={() => {
                    const names = compareProducts.map((p) => p.name).join(" vs ");
                    setCompareOpen(false);
                    openQuoteDrawer(`Compare Enquiry: ${names}`);
                  }}
                >
                  Request Quote for Compared Items
                </Button>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Saved Wishlist Modal */}
      <Dialog.Root open={wishlistOpen} onOpenChange={setWishlistOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--plum-900)]/55 backdrop-blur-xs" />
          <Dialog.Content
            data-lenis-prevent
            className="fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-2xl max-h-[86vh] overflow-y-auto no-scrollbar space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--gold-700)]">
                  Saved Shortlist
                </p>
                <Dialog.Title className="font-editorial text-2xl font-bold text-[var(--text)] mt-1">
                  Your Wishlist ({wishlistProducts.length})
                </Dialog.Title>
              </div>
              <div className="flex items-center gap-2">
                {wishlistProducts.length > 0 && (
                  <button
                    type="button"
                    onClick={clearWishlist}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--error)] hover:bg-[var(--plum-50)] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close wishlist"
                    className="rounded-xl p-2 text-[var(--text-muted)] hover:bg-[var(--plum-50)] cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </Dialog.Close>
              </div>
            </div>

            {wishlistProducts.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)] py-8 text-center">
                Tap the heart icon on any product to save it to your project shortlist for quotation or factory inspection.
              </p>
            ) : (
              <>
                <ul className="divide-y divide-[var(--border)]">
                  {wishlistProducts.map((p) => (
                    <li key={p.slug} className="py-3 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${p.categorySlug}?q=${encodeURIComponent(p.name)}`}
                          onClick={() => setWishlistOpen(false)}
                          className="text-sm font-semibold text-[var(--text)] hover:text-[var(--plum-700)] truncate block"
                        >
                          {p.name}
                        </Link>
                        <p className="text-xs text-[var(--text-muted)]">
                          {p.category} · {p.specs.coreMaterial}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(p.slug, p.name)}
                        aria-label={`Remove ${p.name}`}
                        className="rounded-lg p-1.5 text-[var(--text-muted)] hover:text-[var(--error)] hover:bg-[var(--plum-50)] cursor-pointer shrink-0"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-3 border-t border-[var(--border)]">
                  <Button
                    variant="primary"
                    onClick={() => {
                      const summary = wishlistProducts.map((p) => p.name).join(", ");
                      setWishlistOpen(false);
                      openQuoteDrawer(`Wishlist (${wishlistProducts.length}): ${summary}`);
                    }}
                  >
                    Request Quotation for All ({wishlistProducts.length})
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Space Dezain, please share factory pricing & specifications for my shortlisted items:\n${wishlistProducts
                        .map((p, i) => `${i + 1}. ${p.name} (${p.category})`)
                        .join("\n")}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-whatsapp)] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-95"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    Send Shortlist on WhatsApp
                  </a>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
