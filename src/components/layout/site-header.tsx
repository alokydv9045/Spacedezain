"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  CalendarCheck,
  ChevronDown,
  Languages,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import { NodeXLogo } from "@/components/shared/NodeXLogo";
import { SERVICES, UI_COPY, type ServiceGroup } from "@/data/site-data";
import { cn, SITE_CONFIG } from "@/lib/utils";

const GROUPS: ServiceGroup[] = ["Residential", "Kitchens", "Commercial", "Specialty"];

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, openQuoteDrawer } = useApp();
  const t = UI_COPY[locale];

  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/projects", label: t.navProjects },
    { href: "/photos", label: locale === "hi" ? "गैलरी" : "Gallery" },
    { href: "/about", label: t.navAbout },
    { href: "/contact", label: t.navContact },
  ];

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-[var(--border-stone)] bg-[var(--bg-offwhite)]/92 backdrop-blur-md"
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="mx-auto flex h-16 sm:h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group transition-transform hover:scale-[1.02] shrink-0">
          <NodeXLogo tone="dark" />
        </Link>

        {/* Desktop Nav — Home, Services, Projects, Gallery, About, Contact */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          <Link
            href="/"
            className={cn(
              "px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap",
              pathname === "/"
                ? "text-[var(--text-charcoal)] bg-[var(--bg-stone)]"
                : "text-[var(--text-ladder-grey)] hover:text-[var(--text-charcoal)]"
            )}
          >
            {t.navHome}
          </Link>

          {/* Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
          >
            <Link
              href="/services"
              className={cn(
                "inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap",
                pathname.startsWith("/services")
                  ? "text-[var(--text-charcoal)] bg-[var(--bg-stone)]"
                  : "text-[var(--text-ladder-grey)] hover:text-[var(--text-charcoal)]"
              )}
            >
              {t.navServices}
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", megaOpen && "rotate-180")} />
            </Link>
          </div>

          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap",
                pathname.startsWith(item.href)
                  ? "text-[var(--text-charcoal)] bg-[var(--bg-stone)]"
                  : "text-[var(--text-ladder-grey)] hover:text-[var(--text-charcoal)]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Toggle English or Hindi language"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-stone)] px-2.5 py-2 text-xs font-semibold text-[var(--text-charcoal)] hover:bg-[var(--bg-stone)] transition-colors cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5 text-[var(--accent-brass)]" />
            <span>{locale === "en" ? "EN / हिं" : "हिं / EN"}</span>
          </button>

          <Button
            size="sm"
            variant="brass"
            className="hidden md:inline-flex"
            onClick={() => openQuoteDrawer("Header CTA")}
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            {t.ctaQuote}
          </Button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-stone)] text-[var(--text-charcoal)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="hidden lg:block absolute left-0 right-0 top-full border-b border-[var(--border-stone)] bg-[var(--bg-offwhite)] shadow-xl"
          >
            <div className="mx-auto max-w-7xl px-8 py-7 grid grid-cols-4 gap-6">
              {GROUPS.map((group) => {
                const items = SERVICES.filter((s) => s.group === group);
                return (
                  <div key={group} className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent-brass)]">
                      {group}
                    </p>
                    <ul className="space-y-2.5">
                      {items.map((svc) => (
                        <li key={svc.slug}>
                          <Link
                            href={`/services/${svc.slug}`}
                            onClick={() => setMegaOpen(false)}
                            className="group flex items-center gap-3 rounded-xl p-2 hover:bg-[var(--bg-stone)] transition-colors"
                          >
                            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[var(--border-stone)]">
                              <Image
                                src={svc.image}
                                alt={svc.title}
                                fill
                                sizes="44px"
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <span className="block text-sm font-semibold text-[var(--text-charcoal)] group-hover:text-[var(--accent-brass)] transition-colors">
                                {locale === "hi" ? svc.titleHi : svc.title}
                              </span>
                              <span className="block text-xs text-[var(--text-ladder-grey)]">
                                {svc.priceRange}
                              </span>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-[var(--border-stone)] bg-[var(--bg-offwhite)] overflow-hidden"
          >
            <div className="px-4 py-5 space-y-2">
              {[{ href: "/", label: t.navHome }, { href: "/services", label: t.navServices }, ...navLinks, { href: "/materials", label: t.navMaterials }, { href: "/how-we-work", label: t.navProcess }].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-[var(--text-charcoal)] hover:bg-[var(--bg-stone)]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <Button
                  variant="brass"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuoteDrawer("Mobile Menu");
                  }}
                >
                  {t.ctaQuote}
                </Button>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-stone)] py-2.5 text-sm font-semibold text-[var(--text-charcoal)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent-brass)]" />
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
