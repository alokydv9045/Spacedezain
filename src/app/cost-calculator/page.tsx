"use client";

import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calculator, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl, formatINR } from "@/lib/utils";

const SCOPE_OPTIONS = [
  { id: "Modular Kitchen", baseCost: 145000 },
  { id: "Wardrobes & Storage", baseCost: 135000 },
  { id: "False Ceiling & LEDs", baseCost: 75000 },
  { id: "TV Unit & Living Paneling", baseCost: 65000 },
  { id: "Painting, Wallpaper & Curtains", baseCost: 85000 },
] as const;

const TIER_MULTIPLIER = {
  Basic: 1,
  Premium: 1.45,
  Luxe: 2.1,
} as const;

const leadCaptureSchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile"),
  locality: z.string().trim().min(2, "Enter your Lucknow locality"),
});

type LeadCaptureValues = z.infer<typeof leadCaptureSchema>;

export default function CostCalculatorPage() {
  const [propertyType, setPropertyType] = useState("Apartment");
  const [bhk, setBhk] = useState("3 BHK");
  const [carpetArea, setCarpetArea] = useState(1450);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    "Modular Kitchen",
    "Wardrobes & Storage",
    "False Ceiling & LEDs",
  ]);
  const [tier, setTier] = useState<"Basic" | "Premium" | "Luxe">("Premium");
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LeadCaptureValues>({
    resolver: zodResolver(leadCaptureSchema),
    defaultValues: { locality: "Gomti Nagar, Lucknow" },
  });

  const toggleScope = (id: string) => {
    setSelectedScopes((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const { minEstimate, maxEstimate } = useMemo(() => {
    const scopeSum = SCOPE_OPTIONS.filter((s) =>
      selectedScopes.includes(s.id)
    ).reduce((acc, s) => acc + s.baseCost, 0);

    const bhkFactor = bhk === "2 BHK" ? 0.9 : bhk === "4+ BHK" ? 1.35 : 1.1;
    const areaFactor = Math.max(0.85, carpetArea / 1300);
    const mult = TIER_MULTIPLIER[tier];

    const center = Math.round(scopeSum * bhkFactor * areaFactor * mult);
    return {
      minEstimate: Math.round(center * 0.92),
      maxEstimate: Math.round(center * 1.12),
    };
  }, [selectedScopes, bhk, carpetArea, tier]);

  const onSubmit = async (values: LeadCaptureValues) => {
    try {
      const res = await fetch("/api/calculator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          propertyType,
          bhk,
          carpetArea,
          scope: selectedScopes,
          tier,
          estimatedMin: minEstimate,
          estimatedMax: maxEstimate,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Could not save estimate");
      }
      setSaved(true);
      toast.success("Detailed estimate sent! You can also continue on WhatsApp.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to submit");
    }
  };

  const leadName = watch("name");

  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
            <Calculator className="h-4 w-4" />
            Lucknow Interior Cost Calculator
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
            Calculate Your Interior Budget
          </h1>
          <p className="text-base text-[var(--text-ladder-grey)]">
            Customize property size, rooms, and finish tier to get an instant Lucknow market estimate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 rounded-3xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/45 p-6 sm:p-8 space-y-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-ladder-grey)] mb-2">
                  Property Type
                </label>
                <div className="flex gap-2">
                  {["Apartment", "Villa", "Commercial"].map((pt) => (
                    <button
                      key={pt}
                      type="button"
                      onClick={() => setPropertyType(pt)}
                      className={`flex-1 rounded-xl py-2.5 text-xs font-semibold cursor-pointer transition-colors ${
                        propertyType === pt
                          ? "bg-[var(--bg-charcoal)] text-white"
                          : "bg-[var(--bg-offwhite)] border border-[var(--border-stone)]"
                      }`}
                    >
                      {pt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-ladder-grey)] mb-2">
                  Configuration
                </label>
                <div className="flex gap-2">
                  {["2 BHK", "3 BHK", "4+ BHK"].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBhk(b)}
                      className={`flex-1 rounded-xl py-2.5 text-xs font-semibold cursor-pointer transition-colors ${
                        bhk === b
                          ? "bg-[var(--bg-charcoal)] text-white"
                          : "bg-[var(--bg-offwhite)] border border-[var(--border-stone)]"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-ladder-grey)]">
                  Carpet Area
                </label>
                <span className="text-sm font-bold tabular-nums text-[var(--text-charcoal)]">
                  {carpetArea} sq.ft
                </span>
              </div>
              <input
                type="range"
                min={600}
                max={4500}
                step={50}
                value={carpetArea}
                onChange={(e) => setCarpetArea(Number(e.target.value))}
                className="w-full accent-[var(--accent-brass)] cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-ladder-grey)] mb-2">
                Scope Included
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SCOPE_OPTIONS.map((opt) => {
                  const active = selectedScopes.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleScope(opt.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-xs font-semibold text-left cursor-pointer transition-colors ${
                        active
                          ? "bg-[var(--bg-charcoal)] text-white"
                          : "bg-[var(--bg-offwhite)] border border-[var(--border-stone)] text-[var(--text-charcoal)]"
                      }`}
                    >
                      <span>{opt.id}</span>
                      {active && <CheckCircle2 className="h-4 w-4 text-[var(--accent-brass)]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-ladder-grey)] mb-2">
                Finish Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(["Basic", "Premium", "Luxe"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    className={`rounded-xl p-3 text-center cursor-pointer transition-colors ${
                      tier === t
                        ? "bg-[var(--accent-brass)] text-white"
                        : "bg-[var(--bg-offwhite)] border border-[var(--border-stone)]"
                    }`}
                  >
                    <span className="block text-sm font-bold">{t}</span>
                    <span className="block text-[10px] opacity-85">
                      {t === "Basic"
                        ? "Laminate + Essential"
                        : t === "Premium"
                        ? "Acrylic / BWP Ply"
                        : "PU / Veneer / Marble"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Output & Lead Capture */}
          <div className="lg:col-span-5 rounded-3xl border border-[var(--border-stone)] bg-[var(--bg-charcoal)] text-white p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--accent-brass)]">
                Estimated Investment
              </p>
              <p className="font-editorial text-2xl sm:text-4xl font-bold tabular-nums mt-2">
                {formatINR(minEstimate)} – {formatINR(maxEstimate)}
              </p>
              <p className="text-xs text-white/70 mt-1">
                {propertyType} · {bhk} · {carpetArea} sq.ft · {tier} Finish
              </p>
            </div>

            {saved ? (
              <div className="rounded-2xl bg-white/10 p-5 space-y-3 text-center">
                <CheckCircle2 className="h-10 w-10 text-[var(--accent-whatsapp)] mx-auto" />
                <p className="text-sm font-semibold">
                  Estimate saved for {leadName}!
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hi Gray Ladder, my ${bhk} (${carpetArea} sq.ft, ${tier}) estimate is ${formatINR(minEstimate)} - ${formatINR(maxEstimate)}. Please share the itemized BOQ.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-whatsapp)] py-3 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Get Itemized BOQ on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 pt-2 border-t border-white/15">
                <p className="text-xs font-semibold text-white/90">
                  Receive this itemized room-by-room breakdown via WhatsApp & Email:
                </p>
                <input
                  {...register("name")}
                  placeholder="Your Name"
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-[var(--accent-brass)] focus:outline-none"
                />
                {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}

                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="10-Digit Mobile Number"
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-[var(--accent-brass)] focus:outline-none"
                />
                {errors.phone && <p className="text-xs text-red-400">{errors.phone.message}</p>}

                <input
                  {...register("locality")}
                  placeholder="Locality (e.g., Gomti Nagar)"
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-[var(--accent-brass)] focus:outline-none"
                />
                {errors.locality && <p className="text-xs text-red-400">{errors.locality.message}</p>}

                <Button type="submit" variant="brass" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Estimate...
                    </>
                  ) : (
                    "Send Detailed Estimate"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
