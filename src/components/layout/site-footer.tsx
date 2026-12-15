"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { toast } from "sonner";
import { NodeXLogo } from "@/components/shared/NodeXLogo";
import { BLOG_POSTS } from "@/data/site-data";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/utils";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setEmail("");
      toast.success("Subscribed to Gray Ladder Design Insights!");
    }, 350);
  };

  const latestPosts = BLOG_POSTS.slice(0, 2);

  return (
    <footer className="bg-[var(--bg-charcoal)] text-[var(--text-on-dark)] rounded-t-3xl border-t border-white/10 pt-10 pb-24 md:pb-8 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Newsletter Bar */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <span className="w-1 self-stretch rounded-full bg-[var(--accent-brass)] shrink-0" />
            <div>
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                Subscribe to Gray Ladder Design Insights
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted-on-dark)] mt-0.5">
                Practical guides on Lucknow interior costs, modular kitchens, Vastu &amp; materials. No spam.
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
              className="w-full sm:w-64 rounded-xl border border-white/10 bg-[#141619] px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[var(--accent-brass)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-[var(--accent-brass)] hover:bg-[var(--accent-brass-hover)] px-6 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? "Joining..." : "Signup"}
            </button>
          </form>
        </div>

        {/* Middle 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <NodeXLogo tone="light" />
            <p className="text-xs sm:text-sm text-[var(--text-muted-on-dark)] leading-relaxed">
              Gray Ladder Interior designs and executes calm architectural homes, modular kitchens, salons, and commercial spaces across Lucknow since 2020.
            </p>
            <div className="space-y-2.5 pt-1 text-xs text-[var(--text-muted-on-dark)]">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[var(--accent-brass)] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[var(--palette-crimson)] shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[var(--palette-cerulean)] shrink-0" />
                <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Col 2: Project Inquiry */}
          <div className="lg:col-span-3 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white pb-1.5 border-b-2 border-[var(--accent-brass)] inline-block">
                Project Inquiry
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <p className="text-[var(--text-muted-on-dark)]">Project Estimates</p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-white hover:text-[var(--accent-brass)] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div>
                <p className="text-[var(--text-muted-on-dark)]">Direct Call / WhatsApp</p>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="font-semibold text-white hover:text-[var(--accent-brass)] transition-colors"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
              <div>
                <p className="text-[var(--text-muted-on-dark)]">Working Hours</p>
                <p className="font-medium text-white/90">{SITE_CONFIG.hours} IST</p>
              </div>
            </div>

            <Link
              href="/cost-calculator"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-brass)] hover:bg-[var(--accent-brass-hover)] px-4 py-2.5 text-xs font-semibold text-white transition-colors shadow-sm"
            >
              Estimate Your Project
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Col 3: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white pb-1.5 border-b-2 border-[var(--accent-brass)] inline-block">
                Quick Links
              </h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-muted-on-dark)]">
              {[
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/projects", label: "Case Studies" },
                { href: "/photos", label: "Photo Gallery" },
                { href: "/how-we-work", label: "How We Work" },
                { href: "/materials", label: "Materials & Décor" },
                { href: "/blog", label: "Design Blog" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[var(--accent-brass)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Latest From Our Blog */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white pb-1.5 border-b-2 border-[var(--accent-brass)] inline-block">
                Latest From Our Blog
              </h3>
            </div>
            <div className="space-y-3">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block rounded-xl border border-white/10 bg-white/[0.04] hover:border-[var(--accent-brass)]/50 p-4 transition-colors"
                >
                  <p className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-2">
                    {post.title}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted-on-dark)] mt-1.5">
                    {post.date} · {post.readTime}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted-on-dark)]">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/faq" className="hover:text-white transition-colors">
              FAQs
            </Link>
            <span>·</span>
            <Link href="/areas/gomti-nagar" className="hover:text-white transition-colors">
              Areas Served
            </Link>
          </div>

          <div className="text-center space-y-1">
            <p>© 2020–2026 Gray Ladder Interior · Lucknow, Uttar Pradesh · GST Registered</p>
            <p className="text-[11px] text-[var(--text-muted-on-dark)]">
              Developed by{" "}
              <a
                href="https://alokydv.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--accent-brass)] hover:underline"
              >
                Rao Alok Yadav
              </a>
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[
              {
                label: "Instagram",
                href: "https://instagram.com",
                icon: (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                ),
              },
              {
                label: "YouTube",
                href: "https://youtube.com",
                icon: (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3v6Z" />
                  </svg>
                ),
              },
              {
                label: "LinkedIn",
                href: "https://linkedin.com",
                icon: (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                ),
              },
              {
                label: "WhatsApp",
                href: buildWhatsAppUrl("Hi Gray Ladder Interior, I'd like to discuss a project."),
                icon: <MessageCircle className="h-4 w-4" />,
              },
            ].map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[var(--text-muted-on-dark)] hover:text-white hover:border-[var(--accent-brass)]/60 transition-colors"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Subtle Oversized Watermark */}
        <div className="pt-2 select-none pointer-events-none overflow-hidden">
          <p className="text-center font-sans text-3xl sm:text-5xl lg:text-7xl font-extrabold uppercase tracking-[0.14em] text-white/[0.035] leading-none">
            GRAY LADDER INTERIOR
          </p>
        </div>
      </div>
    </footer>
  );
}
