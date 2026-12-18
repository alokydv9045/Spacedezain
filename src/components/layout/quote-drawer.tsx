"use client";

import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Calendar,
  CheckCircle2,
  FileUp,
  Loader2,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { toast } from "sonner";
import { useApp } from "@/components/providers/app-providers";
import { quoteFormSchema, type QuoteFormValues } from "@/lib/schemas";
import { submitLeadRequest } from "@/lib/submit-lead";
import { ARCH_EASE, ARCH_SPRING } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/utils";

const SLOTS = ["11:00 AM", "01:30 PM", "04:00 PM", "06:00 PM"];
const ALLOWED_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
];
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export function QuoteDrawer() {
  const { quoteOpen, setQuoteOpen, quoteContext, wishlistSlugs } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [floorPlanFile, setFloorPlanFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      city: "",
      propertyType: "Turnkey Home (Design + Construction)",
      visitType: "Free Consultation",
      budget: "₹12L – ₹25 Lakhs",
      preferredSlot: "11:00 AM",
      utmSource: quoteContext,
    },
  });

  const watchedName = watch("name");
  const watchedProperty = watch("propertyType");
  const watchedVisitType = watch("visitType");
  const watchedPlotSize = watch("plotSize");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const file = e.target.files?.[0];
    if (!file) {
      setFloorPlanFile(null);
      setValue("floorPlanName", undefined);
      return;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      setFileError("Upload PDF, PNG, JPG, or WEBP only.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError("Floor plan file must be under 5 MB.");
      return;
    }
    setFloorPlanFile(file);
    setValue("floorPlanName", file.name);
  };

  const onSubmit = async (values: QuoteFormValues) => {
    try {
      await submitLeadRequest(
        {
          ...values,
          utmSource: quoteContext,
        },
        floorPlanFile,
        wishlistSlugs
      );
      setSubmitted(true);
      toast.success("Request received! Our engineers & design team will contact you shortly.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const handleClose = (open: boolean) => {
    setQuoteOpen(open);
    if (!open) {
      setTimeout(() => {
        setSubmitted(false);
        setFloorPlanFile(null);
        setFileError("");
        reset();
      }, 250);
    }
  };

  const whatsappSummary = [
    `Hi Space Dezain, I'd like to schedule a ${watchedVisitType || "Free Consultation"}.`,
    `Name: ${watchedName || "Client"}`,
    `Scope: ${watchedProperty}`,
    watchedPlotSize ? `Plot Size / Area: ${watchedPlotSize}` : null,
    floorPlanFile ? `Floor Plan Attached: ${floorPlanFile.name}` : null,
    wishlistSlugs.length > 0 ? `Shortlisted Items: ${wishlistSlugs.join(", ")}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <Dialog.Root open={quoteOpen} onOpenChange={handleClose}>
      <AnimatePresence>
        {quoteOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: ARCH_EASE }}
                className="fixed inset-0 z-50 bg-[var(--plum-900)]/55 backdrop-blur-xs"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild data-lenis-prevent>
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={ARCH_SPRING}
                className="fixed inset-0 m-auto h-fit z-50 w-[94vw] max-w-2xl max-h-[88vh] overflow-y-auto no-scrollbar rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8 shadow-2xl"
              >
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--gold-700)]">
                Single-Window Consultation &amp; Plant Visit
              </span>
              <Dialog.Title className="font-editorial text-2xl font-bold text-[var(--text)] mt-1">
                Book Consultation or Share Floor Plan
              </Dialog.Title>
              <Dialog.Description className="text-xs text-[var(--text-muted)] mt-1">
                Meet our in-house civil engineers &amp; designers ({quoteContext}).
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close consultation modal"
                className="rounded-xl p-2 text-[var(--text-muted)] hover:bg-[var(--plum-50)] hover:text-[var(--plum-700)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="submitted"
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: ARCH_EASE }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--plum-50)] p-6 text-center space-y-4"
              >
                <CheckCircle2 className="h-12 w-12 text-[var(--success)] mx-auto" />
                <h3 className="font-editorial text-2xl font-bold text-[var(--text)]">
                  Thank you, {watchedName || "Guest"}!
                </h3>
                <p className="text-sm text-[var(--text-muted)]">
                  Your <strong>{watchedVisitType}</strong> enquiry for{" "}
                  <strong>{watchedProperty}</strong> has been logged. Want to send your floor plan file directly on WhatsApp now?
                </p>
                <a
                  href={buildWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-whatsapp)] py-3 text-sm font-semibold text-white hover:brightness-95"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  Send Floor Plan on WhatsApp
                </a>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: ARCH_EASE }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
              >
              <div>
                <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                  Request Type
                </label>
                <select
                  {...register("visitType")}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
                >
                  <option value="Free Consultation">Free Design Consultation</option>
                  <option value="Factory Visit">In-House Manufacturing Plant Visit</option>
                  <option value="Site Visit">Civil &amp; Interior Site Visit</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                  Full Name *
                </label>
                <input
                  {...register("name")}
                  placeholder="Your Full Name"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
                />
                {errors.name && (
                  <p className="text-xs text-[var(--error)] mt-1">{errors.name.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder="10-digit mobile"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[var(--error)] mt-1">{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                    City / Location *
                  </label>
                  <input
                    {...register("city")}
                    placeholder="City & Locality"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
                  />
                  {errors.city && (
                    <p className="text-xs text-[var(--error)] mt-1">{errors.city.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                    Project Scope
                  </label>
                  <select
                    {...register("propertyType")}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
                  >
                    <option value="Turnkey Home (Design + Construction)">
                      Turnkey Home (Design + Construction)
                    </option>
                    <option value="2 BHK / 3 BHK Interior">2 BHK / 3 BHK Interior</option>
                    <option value="4+ BHK / Independent Villa">4+ BHK / Independent Villa</option>
                    <option value="Modular Kitchen & Wardrobes">Modular Kitchen &amp; Wardrobes</option>
                    <option value="Custom Furniture">Custom Furniture</option>
                    <option value="Wall Paneling, Ceilings & Flooring">
                      Wall Paneling, Ceilings &amp; Flooring
                    </option>
                    <option value="Imported Designer Lighting & Furniture">
                      Imported Designer Lighting &amp; Furniture
                    </option>
                    <option value="Commercial / Office / Salon">Commercial / Office / Salon</option>
                    <option value="Exterior Elevation">Exterior Elevation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                    Plot Size / Area
                  </label>
                  <input
                    {...register("plotSize")}
                    placeholder="e.g., 30x50 ft / 1,500 sq.ft"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                  Estimated Budget
                </label>
                <select
                  {...register("budget")}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
                >
                  <option value="Under ₹5 Lakhs">Under ₹5 Lakhs</option>
                  <option value="₹5L – ₹12 Lakhs">₹5L – ₹12 Lakhs</option>
                  <option value="₹12L – ₹25 Lakhs">₹12L – ₹25 Lakhs</option>
                  <option value="₹25L – ₹50 Lakhs">₹25L – ₹50 Lakhs</option>
                  <option value="₹50 Lakhs+">₹50 Lakhs+</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                  Attach Floor Plan / Sketch (Optional · PDF/Image)
                </label>
                <label className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-[var(--plum-300)] bg-[var(--plum-50)]/60 px-3.5 py-2.5 text-xs text-[var(--plum-900)] cursor-pointer hover:bg-[var(--plum-50)]">
                  <span className="flex items-center gap-2 truncate">
                    <FileUp className="h-4 w-4 text-[var(--plum-700)] shrink-0" />
                    <span className="truncate">
                      {floorPlanFile ? floorPlanFile.name : "Choose floor plan file (max 5 MB)"}
                    </span>
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg,.webp"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
                {fileError && <p className="text-xs text-[var(--error)] mt-1">{fileError}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                    <Calendar className="inline h-3.5 w-3.5 mr-1 text-[var(--gold-700)]" />
                    Preferred Date
                  </label>
                  <input
                    {...register("preferredDate")}
                    type="date"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm focus:border-[var(--plum-700)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                    Time Slot
                  </label>
                  <select
                    {...register("preferredSlot")}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm focus:border-[var(--plum-700)] focus:outline-none"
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
                <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                  Notes (Optional)
                </label>
                <textarea
                  {...register("message")}
                  rows={2}
                  placeholder="Share rooms, timelines, or specific furniture/material preferences..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm focus:border-[var(--plum-700)] focus:outline-none"
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Consultation Request"
                )}
              </Button>
              </motion.form>
            )}
          </AnimatePresence>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
