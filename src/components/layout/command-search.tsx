"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Building2, Layers, Search, Wrench } from "lucide-react";
import { ARCH_EASE } from "@/lib/motion";
import { useApp } from "@/components/providers/app-providers";
import { PRODUCT_CATEGORY_PAGES, PRODUCT_ITEMS } from "@/data/catalog-data";
import { PROJECTS, SERVICES } from "@/data/site-data";

export function CommandSearch() {
  const router = useRouter();
  const { commandOpen, setCommandOpen } = useApp();

  const go = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: ARCH_EASE }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--plum-900)]/55 backdrop-blur-sm pt-20 px-4"
          onClick={() => setCommandOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search Space Dezain"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.24, ease: ARCH_EASE }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Command className="w-full">
              <div className="flex items-center border-b border-[var(--border)] px-4">
                <Search className="h-4 w-4 text-[var(--text-muted)] mr-2.5 shrink-0" />
                <Command.Input
                  autoFocus
                  placeholder="Search sofas, modular kitchens, WPC doors, turnkey services..."
                  className="w-full bg-transparent py-3.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setCommandOpen(false)}
                  className="text-xs text-[var(--text-muted)] hover:text-[var(--text)] px-2 py-1 rounded border border-[var(--border)] cursor-pointer"
                >
                  ESC
                </button>
              </div>

              <Command.List data-lenis-prevent className="max-h-80 overflow-y-auto p-2 space-y-2">
                <Command.Empty className="py-8 text-center text-sm text-[var(--text-muted)]">
                  No matching item found. Try &ldquo;L-Shaped Kitchen&rdquo;, &ldquo;WPC Door&rdquo;, or &ldquo;Salon&rdquo;.
                </Command.Empty>

                <Command.Group
                  heading="Direct Imports & Collections"
                  className="text-xs font-semibold text-[var(--gold-700)] px-2 py-1"
                >
                  <Command.Item
                    value="Direct China Imports Designer Lighting Luxury Furniture On-Site Installation"
                    onSelect={() => go("/imports")}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[var(--text)] aria-selected:bg-[var(--plum-50)] cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Layers className="h-4 w-4 text-[var(--gold-700)]" />
                      Direct China Imports — Lighting &amp; Furniture
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  </Command.Item>
                </Command.Group>

                <Command.Group
                  heading="7 Product Categories"
                  className="text-xs font-semibold text-[var(--gold-700)] px-2 py-1"
                >
                  {PRODUCT_CATEGORY_PAGES.map((cat) => (
                    <Command.Item
                      key={cat.slug}
                      value={`${cat.title} ${cat.subcategories.join(" ")}`}
                      onSelect={() => go(`/products/${cat.slug}`)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[var(--text)] aria-selected:bg-[var(--plum-50)] cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Layers className="h-4 w-4 text-[var(--plum-700)]" />
                        {cat.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Individual Factory Products"
                  className="text-xs font-semibold text-[var(--gold-700)] px-2 py-1"
                >
                  {PRODUCT_ITEMS.map((item) => (
                    <Command.Item
                      key={item.slug}
                      value={`${item.name} ${item.category} ${item.subGroup} ${item.materials.join(" ")} ${item.finishes.join(" ")}`}
                      onSelect={() => go(`/products/${item.categorySlug}?q=${encodeURIComponent(item.name)}`)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[var(--text)] aria-selected:bg-[var(--plum-50)] cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Layers className="h-4 w-4 text-[var(--gold-700)] shrink-0" />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className="text-xs text-[var(--text-muted)] shrink-0 ml-2">
                        {item.subGroup}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Turnkey Services"
                  className="text-xs font-semibold text-[var(--gold-700)] px-2 py-1"
                >
                  {SERVICES.map((s) => (
                    <Command.Item
                      key={s.slug}
                      value={`${s.title} ${s.group} ${s.shortDesc}`}
                      onSelect={() => go(`/services/${s.slug}`)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[var(--text)] aria-selected:bg-[var(--plum-50)] cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Wrench className="h-4 w-4 text-[var(--plum-700)]" />
                        {s.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Featured Projects"
                  className="text-xs font-semibold text-[var(--gold-700)] px-2 py-1"
                >
                  {PROJECTS.map((p) => (
                    <Command.Item
                      key={p.slug}
                      value={`${p.title} ${p.scopeLabel} ${p.category}`}
                      onSelect={() => go(`/projects/${p.slug}`)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[var(--text)] aria-selected:bg-[var(--plum-50)] cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Building2 className="h-4 w-4 text-[var(--plum-700)]" />
                        <span>{p.title}</span>
                        <span className="text-xs text-[var(--text-muted)]">· {p.scopeLabel}</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
