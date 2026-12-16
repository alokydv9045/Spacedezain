"use client";

import React from "react";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useApp } from "@/components/providers/app-providers";
import { ARCH_EASE } from "@/lib/motion";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/utils";

export function FloatingFunnel() {
  const { openQuoteDrawer } = useApp();
  const waUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappIntroMessage);

  return (
    <>
      {/* Desktop Floating Action Stack */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35, ease: ARCH_EASE }}
        className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-2.5"
      >
        <motion.button
          type="button"
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => openQuoteDrawer("Floating Dock: Share floor plan")}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--plum-900)] text-white px-4 py-2.5 text-xs font-semibold shadow-lg border border-[var(--gold-500)]/60 hover:bg-[var(--plum-700)] transition-colors cursor-pointer"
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
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--plum-700)] border border-[var(--border)] shadow-lg hover:bg-[var(--plum-50)] transition-colors"
          >
            <Phone className="h-5 w-5" />
          </motion.a>

          <motion.a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with Space Dezain"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent-whatsapp)] px-4 text-sm font-semibold text-white shadow-lg hover:brightness-95 transition-all"
          >
            <MessageCircle className="h-5 w-5" />
            <span>WhatsApp</span>
          </motion.a>
        </div>
      </motion.div>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2, ease: ARCH_EASE }}
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 grid grid-cols-3 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md shadow-2xl"
      >
        <a
          href={`tel:${SITE_CONFIG.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold text-[var(--text)] border-r border-[var(--border)]"
        >
          <Phone className="h-4 w-4 text-[var(--plum-700)]" />
          Call
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold text-white bg-[var(--accent-whatsapp)]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openQuoteDrawer("Mobile Sticky Bar: Share floor plan")}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold bg-[var(--plum-700)] text-white cursor-pointer"
        >
          <CalendarCheck className="h-4 w-4 text-[var(--gold-300)]" />
          Consultation
        </button>
      </motion.div>
    </>
  );
}
