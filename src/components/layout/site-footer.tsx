"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ARCH_EASE } from "@/lib/motion";
import {
  ArrowRight,
  Building2,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { toast } from "sonner";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { HOMEPAGE_WHAT_WE_DO } from "@/data/site-data";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/utils";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Unable to subscribe right now.");
      }
      setEmail("");
      toast.success(json.message || "Subscribed to Space Dezain updates!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Subscription failed");
    } finally {
      setSubmitting(false);
    }
  };

  const featuredServices = HOMEPAGE_WHAT_WE_DO.slice(0, 3);

  return (
    <footer className="bg-[var(--plum-900)] text-white rounded-t-3xl border-t border-[var(--plum-700)] pt-12 pb-24 md:pb-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Newsletter Bar */}
        <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <span className="w-1 self-stretch rounded-full bg-[var(--gold-500)] shrink-0" />
            <div>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-white">
                Space Dezain Factory &amp; Design Updates
              </h2>
              <p className="text-xs sm:text-sm text-[var(--plum-100)] mt-0.5">
                Get modular kitchen specs, turnkey planning checklists, and factory material guides.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="w-full sm:w-64 rounded-xl border border-white/15 bg-[var(--plum-900)]/90 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-[var(--gold-500)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-[var(--gold-500)] hover:bg-[var(--gold-300)] px-6 py-2.5 text-sm font-semibold text-[var(--plum-900)] transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? "Joining..." : "Subscribe"}
            </button>
          </form>
        </div>

        {/* Middle 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo tone="light" />
            <p className="text-xs sm:text-sm text-[var(--plum-100)] leading-relaxed">
              <strong className="text-[var(--gold-300)] font-semibold">We shape what you imagine.</strong>{" "}
              Turnkey interior design and construction with 15 years of experience, in-house civil engineers and manufacturing plant—plus direct China imports of designer lighting and luxury furniture with complete on-site installation.
            </p>
            <div className="space-y-2.5 pt-1 text-xs text-[var(--plum-100)]">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[var(--gold-500)] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Office:</strong> {SITE_CONFIG.address}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[var(--gold-500)] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Plant Address:</strong> {SITE_CONFIG.plantAddress}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[var(--gold-500)] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Service Area ({SITE_CONFIG.serviceRadius}):</strong>{" "}
                  {SITE_CONFIG.serviceCities}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[var(--gold-500)] shrink-0" />
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="hover:text-white transition-colors font-semibold">
                    {SITE_CONFIG.phone}
                  </a>
                  <span className="text-white/40">·</span>
                  <a href={`tel:${SITE_CONFIG.phoneSecondaryRaw}`} className="hover:text-white transition-colors font-semibold">
                    {SITE_CONFIG.phoneSecondary}
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[var(--gold-500)] shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-[var(--gold-500)] shrink-0" />
                <a href={SITE_CONFIG.url} className="hover:text-white transition-colors">
                  {SITE_CONFIG.domain}
                </a>
              </p>
            </div>
          </div>

          {/* Col 2: Consultation & Factory Visit */}
          <div className="lg:col-span-3 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-white pb-1.5 border-b-2 border-[var(--gold-500)] inline-block font-sans">
                Consultation &amp; Plant Visit
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <p className="text-[var(--plum-300)]">Direct Enquiries</p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-white hover:text-[var(--gold-300)] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div>
                <p className="text-[var(--plum-300)]">Phone / WhatsApp</p>
                <div className="space-y-1">
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="block font-semibold text-white hover:text-[var(--gold-300)] transition-colors"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phoneSecondaryRaw}`}
                    className="block font-semibold text-white hover:text-[var(--gold-300)] transition-colors"
                  >
                    {SITE_CONFIG.phoneSecondary}
                  </a>
                </div>
              </div>
              <div>
                <p className="text-[var(--plum-300)]">Hours</p>
                <p className="font-semibold text-white/90">{SITE_CONFIG.hours}</p>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--gold-500)] hover:bg-[var(--gold-300)] px-4 py-2.5 text-xs font-semibold text-[var(--plum-900)] transition-colors shadow-sm"
            >
              Book Consultation / Visit
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Col 3: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-white pb-1.5 border-b-2 border-[var(--gold-500)] inline-block font-sans">
                Explore
              </h3>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-[var(--plum-100)]">
              {[
                { href: "/projects", label: "Projects" },
                { href: "/services", label: "Services" },
                { href: "/products", label: "Product Catalogue" },
                { href: "/imports", label: "Direct China Imports" },
                { href: "/manufacturing", label: "Manufacturing Facility" },
                { href: "/our-process", label: "Our Process" },
                { href: "/testimonials", label: "Testimonials" },
                { href: "/about-us", label: "About Us" },
                { href: "/photos", label: "Gallery" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 hover:text-[var(--gold-300)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Factory-Direct Offerings */}
          <div className="lg:col-span-3 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-white pb-1.5 border-b-2 border-[var(--gold-500)] inline-block font-sans">
                Factory-Direct Solutions
              </h3>
            </div>
            <div className="space-y-3">
              {featuredServices.map((svc) => (
                <Link
                  key={svc.title}
                  href={svc.href}
                  className="block rounded-xl border border-white/12 bg-white/[0.04] hover:border-[var(--gold-500)]/60 p-3.5 transition-colors"
                >
                  <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
                    {svc.title}
                  </p>
                  <p className="text-[11px] text-[var(--plum-300)] mt-1">
                    {svc.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="border-t border-white/12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--plum-100)]">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/faqs" className="hover:text-white transition-colors">
              FAQs
            </Link>
            <span>·</span>
            <Link href="/products" className="hover:text-white transition-colors">
              7-Category Products
            </Link>
            <span>·</span>
            <Link href="/manufacturing" className="hover:text-white transition-colors">
              Book Factory Visit
            </Link>
            <span>·</span>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>

          <div className="text-center space-y-1.5">
            <p>© 2026 Space Dezain · www.spacedezain.com · 15 Years of Turnkey Craft</p>
            <p className="text-[var(--plum-300)]">
              Developed by{" "}
              <a
                href="https://alokydv.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-[var(--gold-300)] underline underline-offset-4 decoration-[var(--gold-500)]/60 transition-colors"
              >
                Alok Yadav
              </a>
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {[
              {
                label: "Instagram",
                href: SITE_CONFIG.social.instagram,
                external: true,
                icon: <FaInstagram className="h-4 w-4" />,
              },
              {
                label: "IndiaMART Profile",
                href: SITE_CONFIG.social.indiamart,
                external: true,
                icon: <Building2 className="h-4 w-4" />,
              },
              {
                label: "WhatsApp",
                href: buildWhatsAppUrl(SITE_CONFIG.whatsappIntroMessage),
                external: true,
                icon: <FaWhatsapp className="h-4 w-4" />,
              },
              {
                label: "Email Space Dezain",
                href: `mailto:${SITE_CONFIG.email}`,
                external: false,
                icon: <Mail className="h-4 w-4" />,
              },
              {
                label: "Call Space Dezain",
                href: `tel:${SITE_CONFIG.phoneRaw}`,
                external: false,
                icon: <Phone className="h-4 w-4" />,
              },
            ].map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target={soc.external ? "_blank" : undefined}
                rel={soc.external ? "noopener noreferrer" : undefined}
                aria-label={soc.label}
                title={soc.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-[var(--plum-100)] hover:text-white hover:border-[var(--gold-500)] hover:bg-white/12 transition-colors"
              >
                {soc.icon}
              </a>
            ))}
            <Link
              href="/admin"
              aria-label="Admin Portal"
              title="Admin Portal"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-[var(--plum-100)] hover:text-[var(--gold-300)] hover:border-[var(--gold-500)] hover:bg-white/12 transition-colors"
            >
              <ShieldCheck className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Subtle Oversized Brand Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: ARCH_EASE }}
          className="pt-4 pb-2 select-none pointer-events-none overflow-hidden"
        >
          <p className="text-center font-editorial text-4xl sm:text-6xl lg:text-8xl font-bold uppercase tracking-[0.16em] sm:tracking-[0.22em] leading-none text-white/15">
            SPACE DEZAIN
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
