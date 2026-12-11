"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { ArrowRight, Building2, Layers, MapPin, Search, Wrench } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import {
  LUCKNOW_LOCALITIES,
  MATERIALS_CATALOG,
  PROJECTS,
  SERVICES,
} from "@/data/site-data";

export function CommandSearch() {
  const router = useRouter();
  const { commandOpen, setCommandOpen } = useApp();

  if (!commandOpen) return null;

  const go = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 backdrop-blur-sm pt-20 px-4"
      onClick={() => setCommandOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search Gray Ladder Interior"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="w-full">
          <div className="flex items-center border-b border-[var(--border-stone)] px-4">
            <Search className="h-4 w-4 text-[var(--text-ladder-grey)] mr-2.5" />
            <Command.Input
              autoFocus
              placeholder="Search services, kitchens, salons, Lucknow areas..."
              className="w-full bg-transparent py-3.5 text-sm text-[var(--text-charcoal)] placeholder:text-[var(--text-ladder-grey)] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setCommandOpen(false)}
              className="text-xs text-[var(--text-ladder-grey)] hover:text-[var(--text-charcoal)] px-2 py-1 rounded border border-[var(--border-stone)] cursor-pointer"
            >
              ESC
            </button>
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2 space-y-2">
            <Command.Empty className="py-8 text-center text-sm text-[var(--text-ladder-grey)]">
              No matching service or project found. Try &ldquo;Kitchen&rdquo;, &ldquo;Salon&rdquo;, or &ldquo;Gomti Nagar&rdquo;.
            </Command.Empty>

            <Command.Group heading="Services" className="text-xs font-semibold text-[var(--text-ladder-grey)] px-2 py-1">
              {SERVICES.map((s) => (
                <Command.Item
                  key={s.slug}
                  value={`${s.title} ${s.group} ${s.shortDesc}`}
                  onSelect={() => go(`/services/${s.slug}`)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[var(--text-charcoal)] aria-selected:bg-[var(--bg-stone)] cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Wrench className="h-4 w-4 text-[var(--accent-brass)]" />
                    {s.title}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-ladder-grey)]" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Featured Projects" className="text-xs font-semibold text-[var(--text-ladder-grey)] px-2 py-1">
              {PROJECTS.map((p) => (
                <Command.Item
                  key={p.slug}
                  value={`${p.title} ${p.locality} ${p.category}`}
                  onSelect={() => go(`/projects/${p.slug}`)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[var(--text-charcoal)] aria-selected:bg-[var(--bg-stone)] cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Building2 className="h-4 w-4 text-[var(--accent-sage)]" />
                    <span>{p.title}</span>
                    <span className="text-xs text-[var(--text-ladder-grey)]">· {p.locality}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-ladder-grey)]" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Materials & Décor" className="text-xs font-semibold text-[var(--text-ladder-grey)] px-2 py-1">
              {MATERIALS_CATALOG.map((m) => (
                <Command.Item
                  key={m.id}
                  value={`${m.name} ${m.category} ${m.hsnCode}`}
                  onSelect={() => go("/materials")}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[var(--text-charcoal)] aria-selected:bg-[var(--bg-stone)] cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-[var(--accent-brass)]" />
                    {m.name}
                  </span>
                  <span className="text-xs text-[var(--text-ladder-grey)]">{m.hsnCode}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Lucknow Areas Served" className="text-xs font-semibold text-[var(--text-ladder-grey)] px-2 py-1">
              {LUCKNOW_LOCALITIES.map((loc) => (
                <Command.Item
                  key={loc.slug}
                  value={`${loc.name} ${loc.landmarks}`}
                  onSelect={() => go(`/areas/${loc.slug}`)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[var(--text-charcoal)] aria-selected:bg-[var(--bg-stone)] cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-[var(--accent-brass)]" />
                    {loc.name}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-ladder-grey)]" />
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
