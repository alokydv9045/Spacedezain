"use client";

import React from "react";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/utils";

export function FloatingFunnel() {
  const { openQuoteDrawer } = useApp();
  const waUrl = buildWhatsAppUrl(
    "Hi Gray Ladder Interior, I'd like to discuss an interior design project in Lucknow."
  );

  return (
    <>
      {/* Desktop Floating Action Stack */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => openQuoteDrawer("Floating Dock")}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-charcoal)] text-[var(--text-on-dark)] px-4 py-2.5 text-xs font-semibold shadow-lg border border-[var(--accent-brass)]/40 hover:bg-[var(--bg-charcoal-soft)] transition-all cursor-pointer"
        >
          <CalendarCheck className="h-4 w-4 text-[var(--accent-brass)]" />
          Book Consultation
        </button>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${SITE_CONFIG.phoneRaw}`}
            aria-label="Call Gray Ladder Interior"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bg-offwhite)] text-[var(--text-charcoal)] border border-[var(--border-stone)] shadow-lg hover:bg-[var(--bg-stone)] transition-transform hover:scale-105"
          >
            <Phone className="h-5 w-5 text-[var(--accent-brass)]" />
          </a>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent-whatsapp)] px-4 text-sm font-semibold text-white shadow-lg hover:brightness-95 transition-transform hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 grid grid-cols-3 border-t border-[var(--border-stone)] bg-[var(--bg-offwhite)]/95 backdrop-blur-md shadow-2xl">
        <a
          href={`tel:${SITE_CONFIG.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold text-[var(--text-charcoal)] border-r border-[var(--border-stone)]"
        >
          <Phone className="h-4 w-4 text-[var(--accent-brass)]" />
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
          onClick={() => openQuoteDrawer("Mobile Sticky Bar")}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold bg-[var(--accent-brass)] text-white cursor-pointer"
        >
          <CalendarCheck className="h-4 w-4" />
          Free Quote
        </button>
      </div>
    </>
  );
}
