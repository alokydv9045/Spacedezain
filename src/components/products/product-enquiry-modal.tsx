"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { CheckCircle2, Loader2, PackageCheck, Send, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { toast } from "sonner";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import {
  productEnquiryFormSchema,
  type ProductEnquiryFormValues,
  type QuoteFormValues,
} from "@/lib/schemas";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

function mapCategoryToPropertyType(category: string): QuoteFormValues["propertyType"] {
  const c = category.toLowerCase();
  if (c.includes("kitchen") || c.includes("wardrobe")) return "Modular Kitchen & Wardrobes";
  if (c.includes("furniture")) return "Custom Furniture";
  if (c.includes("import")) return "Imported Designer Lighting & Furniture";
  if (c.includes("panel") || c.includes("ceiling") || c.includes("floor") || c.includes("door")) {
    return "Wall Paneling, Ceilings & Flooring";
  }
  return "Custom Furniture";
}

export function ProductEnquiryModal() {
  const { productEnquiryOpen, setProductEnquiryOpen, productEnquiryTarget } = useApp();
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<ProductEnquiryFormValues>({
    resolver: zodResolver(productEnquiryFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      city: "",
      productVariant: "",
      productQuantityOrSize: "",
      message: "",
    },
  });

  const selectedVariant =
    useWatch({
      control,
      name: "productVariant",
    }) || "";

  useEffect(() => {
    if (productEnquiryOpen && productEnquiryTarget) {
      setValue(
        "productVariant",
        productEnquiryTarget.selectedVariant || productEnquiryTarget.variants[0] || ""
      );
    }
  }, [productEnquiryOpen, productEnquiryTarget, setValue]);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setSubmittedLeadId(null);
    }
    setProductEnquiryOpen(open);
  };

  if (!productEnquiryTarget) return null;

  const onSubmit = async (values: ProductEnquiryFormValues) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          city: values.city,
          propertyType: mapCategoryToPropertyType(productEnquiryTarget.category),
          visitType: "Free Consultation",
          budget: "₹5L – ₹12 Lakhs",
          plotSize: values.productQuantityOrSize || undefined,
          message: values.message || undefined,
          utmSource: `Product Enquiry: [${productEnquiryTarget.sku}] ${productEnquiryTarget.name}`,
          enquiryType: "product",
          productSku: productEnquiryTarget.sku,
          productName: productEnquiryTarget.name,
          productCategory: productEnquiryTarget.category,
          productVariant: values.productVariant || undefined,
          productQuantityOrSize: values.productQuantityOrSize || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json.message || "Could not submit product enquiry.");
        return;
      }
      setSubmittedLeadId(json.data?.id ?? "Submitted");
      toast.success(`Enquiry sent for ${productEnquiryTarget.name}!`);
      reset();
    } catch {
      toast.error("Network error while submitting enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const waUrl = buildWhatsAppUrl(
    `Hi Space Dezain, I am enquiring about:\nSKU: ${productEnquiryTarget.sku}\nProduct: ${productEnquiryTarget.name}${selectedVariant ? `\nOption: ${selectedVariant}` : ""}\nCategory: ${productEnquiryTarget.category}`
  );

  return (
    <Dialog.Root open={productEnquiryOpen} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm" />
        <Dialog.Content
          data-lenis-prevent
          className="fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-lg max-h-[90vh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl focus:outline-none"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--plum-900)] px-5 py-4 text-white">
            <div className="flex items-center gap-2">
              <PackageCheck className="h-4 w-4 text-[var(--gold-300)]" />
              <Dialog.Title className="font-editorial text-lg font-bold">
                Quick Product Enquiry
              </Dialog.Title>
            </div>
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              aria-label="Close product enquiry"
              className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            {/* Selected Product Mini Banner */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--plum-100)] bg-[var(--plum-50)]/70 p-3">
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--plum-900)]">
                <Image
                  src={productEnquiryTarget.image}
                  alt={productEnquiryTarget.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <span className="font-mono text-[var(--plum-700)]">
                    {productEnquiryTarget.sku}
                  </span>
                  <span className="text-[var(--border)]">·</span>
                  <span className="text-[var(--gold-700)] truncate">
                    {productEnquiryTarget.category}
                  </span>
                </div>
                <p className="font-editorial text-base font-bold text-[var(--text)] leading-snug line-clamp-2 mt-0.5">
                  {productEnquiryTarget.name}
                </p>
              </div>
            </div>

            {submittedLeadId ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                <div>
                  <p className="text-xs font-mono font-bold text-emerald-800">
                    Reference: {submittedLeadId}
                  </p>
                  <h3 className="font-editorial text-xl font-bold text-[var(--text)] mt-1">
                    Product Enquiry Received!
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    Our team has received your enquiry for{" "}
                    <strong>{productEnquiryTarget.name}</strong> and will call you shortly with specs &amp; factory pricing.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-whatsapp)] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-95"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    Also Send on WhatsApp
                  </a>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleOpenChange(false)}
                  >
                    Done
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {productEnquiryTarget.variants.length > 0 && (
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[var(--text)]">
                      Select Option / Configuration
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {productEnquiryTarget.variants.map((variant) => {
                        const active = selectedVariant === variant;
                        return (
                          <button
                            key={variant}
                            type="button"
                            onClick={() => setValue("productVariant", variant)}
                            className={cn(
                              "rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer",
                              active
                                ? "border-[var(--plum-700)] bg-[var(--plum-700)] text-white"
                                : "border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--plum-300)]"
                            )}
                          >
                            {variant}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                      Full Name *
                    </label>
                    <input
                      {...register("name")}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-xs focus:border-[var(--plum-700)] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="text-[11px] text-[var(--error)] mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                      Mobile / WhatsApp *
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      inputMode="numeric"
                      placeholder="10-digit number"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-xs focus:border-[var(--plum-700)] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-[var(--error)] mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                      City / Location *
                    </label>
                    <input
                      {...register("city")}
                      placeholder="e.g. Rudrapur, Bareilly, Haldwani"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-xs focus:border-[var(--plum-700)] focus:outline-none"
                    />
                    {errors.city && (
                      <p className="text-[11px] text-[var(--error)] mt-1">{errors.city.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                      Size / Quantity (Optional)
                    </label>
                    <input
                      {...register("productQuantityOrSize")}
                      placeholder="e.g. 1 Unit / 8x10 ft"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-xs focus:border-[var(--plum-700)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text)] mb-1">
                    Custom Finish or Note (Optional)
                  </label>
                  <textarea
                    {...register("message")}
                    rows={2}
                    placeholder="Mention preferred finish, delivery timeline, or any specific question..."
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs focus:border-[var(--plum-700)] focus:outline-none resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={submitting}
                    className="flex-1"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Product Enquiry
                      </>
                    )}
                  </Button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-whatsapp)] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-95"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
