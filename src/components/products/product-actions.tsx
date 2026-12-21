"use client";

import React from "react";
import { Heart, Scale } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { ProductDetailItem } from "@/data/catalog-data";
import { useApp } from "@/components/providers/app-providers";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

export function ProductDetailActions({
  product,
  selectedVariant,
}: {
  product: ProductDetailItem;
  selectedVariant?: string;
}) {
  const { wishlistSlugs, toggleWishlist, compareSlugs, toggleCompare, openProductEnquiry } =
    useApp();

  const isSaved = wishlistSlugs.includes(product.slug);
  const isCompared = compareSlugs.includes(product.slug);
  const variantLabel = selectedVariant ? ` (${selectedVariant})` : "";

  const waUrl = buildWhatsAppUrl(
    `Hi Space Dezain, I'd like details & availability for:\nModel: ${product.sku}\nProduct: ${product.name}${variantLabel}\nCategory: ${product.category}\nCore Material: ${product.specs.coreMaterial}`
  );

  return (
    <div className="space-y-3 pt-2">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="primary"
          size="lg"
          onClick={() =>
            openProductEnquiry({
              sku: product.sku,
              name: product.name,
              category: product.category,
              image: product.image,
              variants: product.variants,
              selectedVariant,
            })
          }
        >
          Enquire This Product
        </Button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-[var(--accent-whatsapp)] px-6 text-sm font-semibold text-white hover:brightness-95 transition-all shadow-sm"
        >
          <FaWhatsapp className="h-4 w-4" />
          WhatsApp Enquiry
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug, product.name)}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
            isSaved
              ? "border-[var(--plum-700)] bg-[var(--plum-50)] text-[var(--plum-700)]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--plum-50)]"
          )}
        >
          <Heart className={cn("h-3.5 w-3.5", isSaved && "fill-current text-[var(--plum-700)]")} />
          {isSaved ? "Saved in Shortlist" : "Save to Shortlist"}
        </button>

        <button
          type="button"
          onClick={() => toggleCompare(product.slug, product.name)}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
            isCompared
              ? "border-[var(--gold-500)] bg-[var(--gold-50)] text-[var(--gold-900)]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--gold-50)]"
          )}
        >
          <Scale className="h-3.5 w-3.5" />
          {isCompared ? "Added to Compare" : "Compare Product"}
        </button>
      </div>
    </div>
  );
}
