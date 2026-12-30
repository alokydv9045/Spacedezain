"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  Factory,
  Globe,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ARCH_EASE, ARCH_SPRING } from "@/lib/motion";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { SERVICES, UI_COPY } from "@/data/site-data";
import { cn, SITE_CONFIG } from "@/lib/utils";

const PRODUCT_MEGA_GROUPS = [
  {
    group: "Furniture & Joinery",
    items: [
      {
        title: "Furniture",
        subtitle: "Sofas, Beds, Dining & Home",
        href: "/products/furniture",
        image: "/images/living-and-dining/modern-white-marble-tv-unit-fluted-wood-display-shelves.jpeg",
      },
      {
        title: "Office Furniture",
        subtitle: "Tables, Chairs, Partitions & Sofas",
        href: "/products/office-furniture",
        image: "/images/catalog/office-furniture/conference-table.jpg",
      },
      {
        title: "Modular Kitchens & Wardrobes",
        subtitle: "Plant Built Kitchens & Closets",
        href: "/products/modular-kitchens-wardrobes",
        image: "/images/kitchens/kitchen-greige-led.png",
      },
    ],
  },
  {
    group: "Shell & Wall Paneling",
    items: [
      {
        title: "Doors & Windows",
        subtitle: "Wood, WPC, uPVC & Smart Locks",
        href: "/products/doors-and-windows",
        image: "/images/new images/02_Main-Doors/main-doors-01.jpg",
      },
      {
        title: "Wall & Luxury Paneling",
        subtitle: "Fabric, PS, 3D PU, Velvet & Leather",
        href: "/products/wall-paneling",
        image: "/images/new images/08_3D-PU-Panels/3d-pu-panels-01.jpg",
      },
      {
        title: "Exterior Louvers & Cladding",
        subtitle: "WPC Exterior & Interior Louvers",
        href: "/products/exterior-louvers",
        image: "/images/new images/12_Exterior-Louvers/exterior-louvers-01.jpg",
      },
    ],
  },
  {
    group: "Ceilings & Flooring",
    items: [
      {
        title: "Ceiling Designs",
        subtitle: "Gypsum, POP, Slats & Coves",
        href: "/products/ceiling-designs",
        image: "/images/ceilings-and-lighting/spiral-sculptural-false-ceiling-backlit-led-corridor.jpeg",
      },
      {
        title: "Flooring & Surfaces",
        subtitle: "Italian Marble, SPC & Quartz",
        href: "/products/flooring-and-surfaces",
        image: "/images/foyer-hall-and-panels/foyer-lobby-marble-flooring-brass-inlay-doors-elevator.jpeg",
      },
    ],
  },
  {
    group: "Lighting & Direct Imports",
    items: [
      {
        title: "Lighting & Furnishings",
        subtitle: "Tracks, Pendants & Blinds",
        href: "/products/lighting-and-furnishings",
        image: "/images/foyer-hall-and-panels/double-height-foyer-crystal-chandelier-3d-wall.jpeg",
      },
      {
        title: "Direct China Import",
        subtitle: "Imported Lighting & Furniture",
        href: "/imports",
        image: "/images/imports/bm-casa-1/bm-casa-004.jpg",
        featured: true,
      },
    ],
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { openQuoteDrawer } = useApp();
  const t = UI_COPY;

  const [megaOpen, setMegaOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const isOverHero = isHome && !scrolled && !megaOpen && !productsOpen && !mobileOpen;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const navLinkClass = (active: boolean) =>
    cn(
      "relative px-1.5 xl:px-2.5 py-2 text-[11px] xl:text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap",
      isOverHero
        ? active
          ? "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
          : "text-white/90 hover:text-white hover:bg-white/12 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
        : active
          ? "text-[var(--plum-700)]"
          : "text-[var(--text-muted)] hover:text-[var(--plum-700)] hover:bg-[var(--plum-50)]/60"
    );

  const activePillClass = cn(
    "absolute inset-0 rounded-lg",
    isOverHero
      ? "bg-white/18 backdrop-blur-xs border border-white/20"
      : "bg-[var(--plum-50)]"
  );

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMegaOpen(false);
    setProductsOpen(false);
    setMobileOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      if (document.documentElement.classList.contains("lenis")) {
        window.dispatchEvent(new CustomEvent("sd-scroll-top"));
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={cn(
        "top-0 left-0 right-0 z-40 w-full transition-all duration-300",
        isHome ? "fixed" : "sticky",
        isOverHero
          ? "border-b border-transparent bg-gradient-to-b from-black/45 via-black/15 to-transparent"
          : "border-b border-[var(--border)] bg-[var(--surface)]/98 shadow-xs"
      )}
      onMouseLeave={() => {
        setMegaOpen(false);
        setProductsOpen(false);
      }}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={handleHomeClick}
          aria-label="Space Dezain Home"
          className="group rounded-xl transition-transform hover:scale-[1.02] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--plum-700)]"
        >
          <BrandLogo tone={isOverHero ? "light" : "dark"} compact />
        </Link>

        {/* Desktop Nav — Complete Navigation Links */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main navigation">
          <Link
            href="/"
            onClick={handleHomeClick}
            className={navLinkClass(pathname === "/")}
            onMouseEnter={() => {
              setMegaOpen(false);
              setProductsOpen(false);
            }}
          >
            {pathname === "/" && (
              <motion.span
                layoutId="desktop-nav-active"
                transition={ARCH_SPRING}
                className={activePillClass}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{t.navHome}</span>
          </Link>

          {/* Services Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => {
              setMegaOpen(true);
              setProductsOpen(false);
            }}
          >
            <Link
              href="/services"
              className={cn(
                navLinkClass(pathname.startsWith("/services") || megaOpen),
                "inline-flex items-center gap-1"
              )}
            >
              {(pathname.startsWith("/services") || megaOpen) && (
                <motion.span
                  layoutId="desktop-nav-active"
                  transition={ARCH_SPRING}
                  className={activePillClass}
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1">
                {t.navServices}
                <ChevronDown
                  className={cn("h-3.5 w-3.5 transition-transform duration-200", megaOpen && "rotate-180")}
                />
              </span>
            </Link>
          </div>

          {/* Products Mega Menu Trigger (includes Direct China Import) */}
          <div
            className="relative"
            onMouseEnter={() => {
              setProductsOpen(true);
              setMegaOpen(false);
            }}
          >
            <Link
              href="/products"
              className={cn(
                navLinkClass(pathname.startsWith("/products") || productsOpen),
                "inline-flex items-center gap-1"
              )}
            >
              {(pathname.startsWith("/products") || productsOpen) && (
                <motion.span
                  layoutId="desktop-nav-active"
                  transition={ARCH_SPRING}
                  className={activePillClass}
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1">
                {t.navProducts}
                <ChevronDown
                  className={cn("h-3.5 w-3.5 transition-transform duration-200", productsOpen && "rotate-180")}
                />
              </span>
            </Link>
          </div>

          <Link
            href="/projects"
            onMouseEnter={() => {
              setMegaOpen(false);
              setProductsOpen(false);
            }}
            className={navLinkClass(pathname.startsWith("/projects"))}
          >
            {pathname.startsWith("/projects") && (
              <motion.span
                layoutId="desktop-nav-active"
                transition={ARCH_SPRING}
                className={activePillClass}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{t.navProjects}</span>
          </Link>

          <Link
            href="/photos"
            onMouseEnter={() => {
              setMegaOpen(false);
              setProductsOpen(false);
            }}
            className={navLinkClass(pathname.startsWith("/photos"))}
          >
            {pathname.startsWith("/photos") && (
              <motion.span
                layoutId="desktop-nav-active"
                transition={ARCH_SPRING}
                className={activePillClass}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{t.navGallery}</span>
          </Link>

          <Link
            href="/imports"
            onMouseEnter={() => {
              setMegaOpen(false);
              setProductsOpen(false);
            }}
            className={navLinkClass(pathname.startsWith("/imports"))}
          >
            {pathname.startsWith("/imports") && (
              <motion.span
                layoutId="desktop-nav-active"
                transition={ARCH_SPRING}
                className={activePillClass}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">
              <span className="hidden xl:inline">{t.navImports}</span>
              <span className="xl:hidden">China Import</span>
            </span>
          </Link>

          <Link
            href="/manufacturing"
            onMouseEnter={() => {
              setMegaOpen(false);
              setProductsOpen(false);
            }}
            className={navLinkClass(
              pathname.startsWith("/manufacturing") || pathname.startsWith("/our-process")
            )}
          >
            {(pathname.startsWith("/manufacturing") || pathname.startsWith("/our-process")) && (
              <motion.span
                layoutId="desktop-nav-active"
                transition={ARCH_SPRING}
                className={activePillClass}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{t.navManufacturing}</span>
          </Link>

          <Link
            href="/about-us"
            onMouseEnter={() => {
              setMegaOpen(false);
              setProductsOpen(false);
            }}
            className={navLinkClass(pathname.startsWith("/about"))}
          >
            {pathname.startsWith("/about") && (
              <motion.span
                layoutId="desktop-nav-active"
                transition={ARCH_SPRING}
                className={activePillClass}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{t.navAbout}</span>
          </Link>

          <Link
            href="/contact"
            onMouseEnter={() => {
              setMegaOpen(false);
              setProductsOpen(false);
            }}
            className={navLinkClass(pathname.startsWith("/contact"))}
          >
            {pathname.startsWith("/contact") && (
              <motion.span
                layoutId="desktop-nav-active"
                transition={ARCH_SPRING}
                className={activePillClass}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{t.navContact}</span>
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
          <Button
            size="sm"
            variant={isOverHero ? "gold" : "primary"}
            className="hidden md:inline-flex"
            onClick={() => openQuoteDrawer("Header: Book consultation")}
          >
            <CalendarCheck
              className={cn(
                "h-3.5 w-3.5",
                isOverHero ? "text-[var(--plum-900)]" : "text-[var(--gold-300)]"
              )}
            />
            {t.ctaQuote}
          </Button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            className={cn(
              "lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer",
              isOverHero
                ? "border-white/30 bg-black/20 text-white hover:bg-white/15 backdrop-blur-xs"
                : "border-[var(--border)] text-[var(--plum-700)] hover:bg-[var(--plum-50)]"
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Mega Menu — Space Dezain 60/30/10 Plum & Gold */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: ARCH_EASE }}
            className="hidden lg:block absolute left-0 right-0 top-full border-b-2 border-[var(--plum-700)] bg-[var(--plum-50)] shadow-2xl"
          >
            <div className="mx-auto max-w-7xl px-8 pt-7 pb-5 space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  "2d-3d-designing",
                  "turnkey-interior-design",
                  "full-house-interior-design",
                  "modular-kitchen-design",
                  "bedroom-interior-design",
                  "home-theater-interior",
                  "wall-paneling",
                  "false-ceiling-and-flooring",
                  "salon-and-spa-interiors",
                  "office-and-commercial-interiors",
                  "construction-and-colony-development",
                ]
                  .map((slug) => SERVICES.find((s) => s.slug === slug))
                  .filter((svc): svc is (typeof SERVICES)[number] => Boolean(svc))
                  .map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 hover:border-[var(--plum-500)] hover:shadow-sm transition-all"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[var(--plum-100)]">
                        <Image
                          src={svc.image}
                          alt={svc.title}
                          fill
                          sizes="48px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-[var(--text)] group-hover:text-[var(--plum-700)] transition-colors leading-snug">
                          {svc.title}
                        </span>
                        <span className="block text-xs font-semibold text-[var(--gold-700)] mt-0.5 truncate">
                          {svc.timeline} · {svc.priceRange}
                        </span>
                      </div>
                    </Link>
                  ))}
              </div>

              {/* Plum & Gold Mega Menu Footer Strip */}
              <div className="rounded-2xl bg-[var(--plum-900)] border border-[var(--gold-500)]/40 px-5 py-3.5 flex items-center justify-between gap-4 text-white">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[var(--gold-500)]">
                    <Factory className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[var(--gold-300)] uppercase tracking-wider">
                      Direct From Our Manufacturing Plant
                    </p>
                    <p className="text-xs text-[var(--plum-100)]">
                      In house civil engineers &amp; designers · Zero middleman commissions · Single window delivery
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <Link
                    href="/products"
                    onClick={() => setMegaOpen(false)}
                    className="rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    9-Category Products
                  </Link>
                  <Button
                    size="sm"
                    variant="gold"
                    onClick={() => {
                      setMegaOpen(false);
                      openQuoteDrawer("Mega Menu: Free Consultation");
                    }}
                  >
                    Book Consultation
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Products Mega Menu — Matches Services Mega Menu */}
      <AnimatePresence>
        {productsOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: ARCH_EASE }}
            className="hidden lg:block absolute left-0 right-0 top-full border-b-2 border-[var(--plum-700)] bg-[var(--plum-50)] shadow-2xl"
          >
            <div className="mx-auto max-w-7xl px-8 pt-7 pb-5 space-y-6">
              <div className="grid grid-cols-4 gap-5">
                {PRODUCT_MEGA_GROUPS.map((col) => (
                  <div key={col.group} className="space-y-3">
                    <div className="flex items-center gap-2 pb-1.5 border-b border-[var(--plum-100)]">
                      <span className="h-2 w-2 rounded-full bg-[var(--gold-500)]" />
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--plum-700)]">
                        {col.group}
                      </p>
                    </div>
                    <ul className="space-y-2">
                      {col.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setProductsOpen(false)}
                            className={cn(
                              "group flex items-center gap-3 rounded-xl border p-2.5 hover:border-[var(--plum-500)] hover:shadow-sm transition-all",
                              "featured" in item && item.featured
                                ? "border-[var(--gold-500)]/50 bg-[var(--gold-50)]/70"
                                : "border-[var(--border)] bg-[var(--surface)]"
                            )}
                          >
                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[var(--plum-100)]">
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                sizes="48px"
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                            <div className="min-w-0">
                              <span className="block text-sm font-semibold text-[var(--text)] group-hover:text-[var(--plum-700)] transition-colors truncate">
                                {item.title}
                              </span>
                              <span className="block text-xs font-semibold text-[var(--gold-700)] mt-0.5 truncate">
                                {item.subtitle}
                              </span>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Plum & Gold Products Mega Menu Footer Strip */}
              <div className="rounded-2xl bg-[var(--plum-900)] border border-[var(--gold-500)]/40 px-5 py-3.5 flex items-center justify-between gap-4 text-white">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[var(--gold-500)]">
                    <Globe className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[var(--gold-300)] uppercase tracking-wider">
                      9 Product Categories &amp; Direct China Imports
                    </p>
                    <p className="text-xs text-[var(--plum-100)]">
                      In house plant furniture, kitchens &amp; wardrobes · Direct China lighting &amp; furniture with complete on site installation
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <Link
                    href="/products"
                    onClick={() => setProductsOpen(false)}
                    className="rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    All 9 Categories
                  </Link>
                  <Button
                    size="sm"
                    variant="gold"
                    onClick={() => {
                      setProductsOpen(false);
                      openQuoteDrawer("Products Mega Menu: Consultation / Import Quote");
                    }}
                  >
                    Request Quote
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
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
            transition={{ duration: 0.3, ease: ARCH_EASE }}
            className="lg:hidden border-t border-[var(--border)] bg-[var(--surface)] overflow-hidden"
          >
            <div className="px-4 py-5 space-y-2">
              {[
                { href: "/", label: t.navHome },
                { href: "/services", label: t.navServices },
                { href: "/products", label: "Product Catalogue" },
                { href: "/projects", label: t.navProjects },
                { href: "/photos", label: t.navGallery },
                { href: "/imports", label: t.navImports },
                { href: "/manufacturing", label: "Manufacturing Facility" },
                { href: "/our-process", label: "Our Process" },
                { href: "/testimonials", label: "Testimonials" },
                { href: "/about-us", label: t.navAbout },
                { href: "/contact", label: t.navContact },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={link.href === "/" ? handleHomeClick : () => setMobileOpen(false)}
                  className={cn(
                    "block rounded-xl px-4 py-2.5 text-base font-semibold transition-colors",
                    pathname === link.href
                      ? "bg-[var(--plum-50)] text-[var(--plum-700)]"
                      : "text-[var(--text)] hover:bg-[var(--plum-50)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuoteDrawer("Mobile Menu: Book consultation");
                  }}
                >
                  {t.ctaQuote}
                </Button>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] py-2.5 text-xs font-semibold text-[var(--text)]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--plum-700)]" />
                    {SITE_CONFIG.phone}
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phoneSecondaryRaw}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] py-2.5 text-xs font-semibold text-[var(--text)]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--plum-700)]" />
                    {SITE_CONFIG.phoneSecondary}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
