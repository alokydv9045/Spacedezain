"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, FileUp, Loader2, Lock } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/components/providers/app-providers";
import { quoteFormSchema, type QuoteFormValues } from "@/lib/schemas";
import { submitLeadRequest } from "@/lib/submit-lead";
import { Button } from "@/components/ui/button";

const ALLOWED_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
];

export function ContactFormClient() {
  const { wishlistSlugs } = useApp();
  const [sent, setSent] = useState(false);
  const [floorPlanFile, setFloorPlanFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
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
      utmSource: "Contact Page",
    },
  });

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
    if (file.size > 5 * 1024 * 1024) {
      setFileError("Floor plan file must be under 5 MB.");
      return;
    }
    setFloorPlanFile(file);
    setValue("floorPlanName", file.name);
  };

  const onSubmit = async (values: QuoteFormValues) => {
    try {
      await submitLeadRequest(values, floorPlanFile, wishlistSlugs);
      setSent(true);
      setFloorPlanFile(null);
      reset();
      toast.success("Enquiry received! Our team will reach out shortly.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit form");
    }
  };

  if (sent) {
    return (
      <div className="py-12 text-center space-y-4">
        <CheckCircle2 className="h-12 w-12 text-[var(--success)] mx-auto" />
        <h2 className="font-editorial text-3xl font-bold text-[var(--text)]">Thank You!</h2>
        <p className="text-sm text-[var(--text-muted)]">
          Your consultation / site visit request and floor plan attachment have been logged. Our engineering and design team will reach out shortly.
        </p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3 pb-4 border-b border-[var(--border)]">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold-700)]">
            Direct Studio Consultation
          </p>
          <h2 className="font-editorial text-2xl font-bold text-[var(--text)]">
            Request a Studio Review or Site Visit
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Share your project details below — our own design &amp; engineering team responds directly.
          </p>
        </div>
        {wishlistSlugs.length > 0 && (
          <span className="rounded-full bg-[var(--plum-50)] border border-[var(--plum-300)] px-3 py-1 text-[11px] font-semibold text-[var(--plum-700)]">
            {wishlistSlugs.length} shortlisted product(s) attached
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Full Name *</label>
          <input
            {...register("name")}
            placeholder="Your Name"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
          />
          {errors.name && (
            <p className="text-xs text-[var(--error)] mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Mobile Number *</label>
          <input
            {...register("phone")}
            type="tel"
            placeholder="10-digit mobile number"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
          />
          {errors.phone && (
            <p className="text-xs text-[var(--error)] mt-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">City / Location *</label>
          <input
            {...register("city")}
            placeholder="Your City"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
          />
          {errors.city && (
            <p className="text-xs text-[var(--error)] mt-1">{errors.city.message}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Visit Type</label>
          <select
            {...register("visitType")}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
          >
            <option value="Free Consultation">Free Consultation</option>
            <option value="Site Visit">Site Visit</option>
            <option value="Luxurious China Imported">Luxurious China Imported</option>
            <option value="Furniture">Furniture</option>
            <option value="2D & 3D Design">2D &amp; 3D Design</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Plot Size / Area</label>
          <input
            {...register("plotSize")}
            placeholder="e.g., 30x50 ft / 1500 sq.ft"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Project Scope</label>
          <select
            {...register("propertyType")}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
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
          <label className="block text-xs font-semibold mb-1">Estimated Budget</label>
          <select
            {...register("budget")}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
          >
            <option value="Under ₹5 Lakhs">Under ₹5 Lakhs</option>
            <option value="₹5L – ₹12 Lakhs">₹5L – ₹12 Lakhs</option>
            <option value="₹12L – ₹25 Lakhs">₹12L – ₹25 Lakhs</option>
            <option value="₹25L – ₹50 Lakhs">₹25L – ₹50 Lakhs</option>
            <option value="₹50 Lakhs+">₹50 Lakhs+</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Preferred Date</label>
          <input
            {...register("preferredDate")}
            type="date"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Preferred Time Slot</label>
          <select
            {...register("preferredSlot")}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
          >
            <option value="11:00 AM">11:00 AM</option>
            <option value="01:30 PM">01:30 PM</option>
            <option value="04:00 PM">04:00 PM</option>
            <option value="06:00 PM">06:00 PM</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">
          Upload Floor Plan or Project Photo (Optional · PDF/Image, max 5 MB)
        </label>
        <label className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-[var(--plum-300)] bg-[var(--plum-50)]/60 px-4 py-3 text-xs text-[var(--plum-900)] cursor-pointer hover:bg-[var(--plum-50)]">
          <span className="flex items-center gap-2 truncate">
            <FileUp className="h-4 w-4 text-[var(--plum-700)] shrink-0" />
            <span className="truncate">
              {floorPlanFile ? floorPlanFile.name : "Select floor plan PDF or image"}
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

      <div>
        <label className="block text-xs font-semibold mb-1">Project Requirements</label>
        <textarea
          {...register("message")}
          rows={3}
          placeholder="Share rooms, timelines, construction stage, or specific furniture/material needs..."
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--plum-700)] focus:outline-none"
        />
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
          </>
        ) : (
          "Book Direct Studio Consultation"
        )}
      </Button>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--text-muted)] text-center pt-1">
        <Lock className="h-3.5 w-3.5 text-[var(--gold-700)] shrink-0" />
        <span>Your details stay strictly private with Space Dezain — zero spam, zero broker calls.</span>
      </p>
    </form>
  );
}
