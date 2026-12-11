"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { quoteFormSchema, type QuoteFormValues } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/utils";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      city: "Lucknow",
      propertyType: "3 BHK Apartment",
      budget: "₹7L – ₹15 Lakhs",
      preferredSlot: "11:00 AM",
      utmSource: "Contact Page",
    },
  });

  const onSubmit = async (values: QuoteFormValues) => {
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Submission failed");
      }
      setSent(true);
      reset();
      toast.success("Enquiry received! Our team will reach out shortly.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit form");
    }
  };

  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
            Get In Touch
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
            Visit Our Lucknow Studio
          </h1>
          <p className="text-sm text-[var(--text-ladder-grey)] leading-relaxed">
            Book a studio visit or schedule a free site measurement anywhere in Gomti Nagar, Indira Nagar, Aliganj, Hazratganj, or Sushant Golf City.
          </p>

          <div className="space-y-4 rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/50 p-6 text-sm">
            <p className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-[var(--accent-brass)] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.address}</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-[var(--accent-brass)] shrink-0" />
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="font-semibold">
                {SITE_CONFIG.phone}
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-[var(--accent-brass)] shrink-0" />
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </p>
            <p className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-[var(--accent-sage)] shrink-0" />
              <span>{SITE_CONFIG.hours}</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/35 p-6 sm:p-10">
          {sent ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="h-12 w-12 text-[var(--accent-sage)] mx-auto" />
              <h2 className="font-editorial text-3xl font-semibold">Thank You!</h2>
              <p className="text-sm text-[var(--text-ladder-grey)]">
                Your consultation request is confirmed. Our senior designer will call you within 2 business hours.
              </p>
              <Button variant="outline" onClick={() => setSent(false)}>
                Send Another Enquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold mb-2">
                Request a Free Quote or Site Visit
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Full Name *</label>
                  <input
                    {...register("name")}
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm"
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Mobile Number *</label>
                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder="98390XXXXX"
                    className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm"
                  />
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Locality *</label>
                  <input
                    {...register("city")}
                    className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Property Type</label>
                  <select
                    {...register("propertyType")}
                    className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm"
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
                  <label className="block text-xs font-semibold mb-1">Budget</label>
                  <select
                    {...register("budget")}
                    className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="Under ₹3 Lakhs">Under ₹3 Lakhs</option>
                    <option value="₹3L – ₹7 Lakhs">₹3L – ₹7 Lakhs</option>
                    <option value="₹7L – ₹15 Lakhs">₹7L – ₹15 Lakhs</option>
                    <option value="₹15L – ₹30 Lakhs">₹15L – ₹30 Lakhs</option>
                    <option value="₹30 Lakhs+">₹30 Lakhs+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Project Details</label>
                <textarea
                  {...register("message")}
                  rows={3}
                  placeholder="Tell us about your space, timeline, or floor plan..."
                  className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <Button type="submit" variant="brass" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  "Submit Consultation Request"
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
