"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, CalendarCheck, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { AnimatePresence, motion } from "motion/react";
import { useApp } from "@/components/providers/app-providers";
import { ARCH_EASE } from "@/lib/motion";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/utils";

export function FloatingFunnel() {
  const { openQuoteDrawer } = useApp();
  const [showTop, setShowTop] = useState(false);
  const waUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappIntroMessage);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    if (document.documentElement.classList.contains("lenis")) {
      window.dispatchEvent(new CustomEvent("sd-scroll-top"));
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.25, ease: ARCH_EASE }}
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end gap-2.5"
    >
      {/* Scroll-to-Top Floating Badge */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            initial={{ opacity: 0, scale: 0.8, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 8 }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.22, ease: ARCH_EASE }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--plum-700)] text-white border border-[var(--gold-500)]/45 shadow-lg hover:bg-[var(--plum-900)] transition-colors cursor-pointer"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Desktop Quick Floor Plan Action */}
      <motion.button
        type="button"
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => openQuoteDrawer("Floating Dock: Share floor plan")}
        className="hidden md:inline-flex items-center gap-2 rounded-full bg-[var(--plum-900)] text-white px-4 py-2.5 text-xs font-semibold shadow-lg border border-[var(--gold-500)]/60 hover:bg-[var(--plum-700)] transition-colors cursor-pointer"
      >
        <CalendarCheck className="h-4 w-4 text-[var(--gold-500)]" />
        Share floor plan
      </motion.button>

      <div className="flex items-center gap-2">
        <motion.a
          href={`tel:${SITE_CONFIG.phoneRaw}`}
          aria-label={`Call Space Dezain at ${SITE_CONFIG.phone}`}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--plum-700)] border border-[var(--border)] shadow-lg hover:bg-[var(--plum-50)] transition-colors"
        >
          <Phone className="h-5 w-5" />
        </motion.a>

        {/* WhatsApp Floating Badge (All Screen Sizes) */}
        <motion.a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Space Dezain"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex h-12 w-12 md:w-auto md:px-4 items-center justify-center gap-2 rounded-full bg-[var(--accent-whatsapp)] text-sm font-semibold text-white shadow-lg hover:brightness-95 transition-all"
        >
          <FaWhatsapp className="h-6 w-6 md:h-5 md:w-5" />
          <span className="hidden md:inline">WhatsApp</span>
        </motion.a>
      </div>
    </motion.div>
  );
}
