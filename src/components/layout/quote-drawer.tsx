"use client";

import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, CheckCircle2, Loader2, MessageCircle, X } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/components/providers/app-providers";
import { quoteFormSchema, type QuoteFormValues } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/utils";

const SLOTS = ["11:00 AM", "01:30 PM", "04:00 PM", "06:00 PM"];

export function QuoteDrawer() {
  const { quoteOpen, setQuoteOpen, quoteContext } = useApp();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      city: "Lucknow",
      propertyType: "3 BHK Apartment",
      budget: "₹7L – ₹15 Lakhs",
      preferredSlot: "11:00 AM",
      utmSource: quoteContext,
    },
  });

  const watchedName = watch("name");
  const watchedProperty = watch("propertyType");

  const onSubmit = async (values: QuoteFormValues) => {
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, utmSource: quoteContext }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Could not submit your request");
      }
      setSubmitted(true);
      toast.success("Consultation request received! Our Lucknow design lead will call shortly.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const handleClose = (open: boolean) => {
    setQuoteOpen(open);
    if (!open) {
      setTimeout(() => {
        setSubmitted(false);
        reset();
      }, 250);
    }
  };

  return (
    <Dialog.Root open={quoteOpen} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs" />
        <Dialog.Content className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[var(--bg-offwhite)] border-l border-[var(--border-stone)] p-6 sm:p-8 overflow-y-auto shadow-2xl">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-brass)]">
                Free 3D Consultation
              </span>
              <Dialog.Title className="font-editorial text-2xl font-semibold text-[var(--text-charcoal)] mt-1">
                Book Your Lucknow Design Session
              </Dialog.Title>
              <Dialog.Description className="text-xs text-[var(--text-ladder-grey)] mt-1">
                Get an itemized estimate & floor-plan review ({quoteContext}).
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close quote modal"
                className="rounded-xl p-2 text-[var(--text-ladder-grey)] hover:bg-[var(--bg-stone)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          {submitted ? (
            <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/60 p-6 text-center space-y-4">
              <CheckCircle2 className="h-12 w-12 text-[var(--accent-sage)] mx-auto" />
              <h3 className="font-editorial text-2xl font-semibold">
                Thank you, {watchedName || "Guest"}!
              </h3>
              <p className="text-sm text-[var(--text-ladder-grey)]">
                We have logged your {watchedProperty} enquiry. Want an instant response on WhatsApp right now?
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hi Gray Ladder Interior, I just requested a quote for ${watchedProperty}. Name: ${watchedName}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-whatsapp)] py-3 text-sm font-semibold text-white hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp Now
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-charcoal)] mb-1">
                  Full Name *
                </label>
                <input
                  {...register("name")}
                  placeholder="e.g., Anurag Verma"
                  className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
                />
                {errors.name && (
                  <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-charcoal)] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder="98390XXXXX"
                    className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-charcoal)] mb-1">
                    Locality / City *
                  </label>
                  <input
                    {...register("city")}
                    placeholder="Gomti Nagar, Lucknow"
                    className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
                  />
                  {errors.city && (
                    <p className="text-xs text-red-600 mt-1">{errors.city.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-charcoal)] mb-1">
                  Project Scope
                </label>
                <select
                  {...register("propertyType")}
                  className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
                >
                  <option value="2 BHK Apartment">2 BHK Apartment</option>
                  <option value="3 BHK Apartment">3 BHK Apartment</option>
                  <option value="4+ BHK / Villa">4+ BHK / Villa</option>
                  <option value="Modular Kitchen">Modular Kitchen</option>
                  <option value="Salon / Spa / Café">Salon / Spa / Café</option>
                  <option value="Retail / Office">Retail / Office</option>
                  <option value="Materials & Décor (Retail/B2B)">Materials & Décor (Retail/B2B)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-charcoal)] mb-1">
                  Estimated Budget
                </label>
                <select
                  {...register("budget")}
                  className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
                >
                  <option value="Under ₹3 Lakhs">Under ₹3 Lakhs</option>
                  <option value="₹3L – ₹7 Lakhs">₹3L – ₹7 Lakhs</option>
                  <option value="₹7L – ₹15 Lakhs">₹7L – ₹15 Lakhs</option>
                  <option value="₹15L – ₹30 Lakhs">₹15L – ₹30 Lakhs</option>
                  <option value="₹30 Lakhs+">₹30 Lakhs+</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-charcoal)] mb-1">
                    <Calendar className="inline h-3.5 w-3.5 mr-1 text-[var(--accent-brass)]" />
                    Preferred Date
                  </label>
                  <input
                    {...register("preferredDate")}
                    type="date"
                    className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3 py-2 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-charcoal)] mb-1">
                    Time Slot
                  </label>
                  <select
                    {...register("preferredSlot")}
                    className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3 py-2 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
                  >
                    {SLOTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-charcoal)] mb-1">
                  Notes (Optional)
                </label>
                <textarea
                  {...register("message")}
                  rows={2}
                  placeholder="Share possession date, floor plan details, or specific requirements..."
                  className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
                />
              </div>

              <Button type="submit" variant="brass" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Get Free Quote & Consultation"
                )}
              </Button>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
