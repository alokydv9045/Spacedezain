"use client";

import dynamic from "next/dynamic";
import { useApp } from "@/components/providers/app-providers";

const CommandSearch = dynamic(
  () => import("@/components/layout/command-search").then((m) => m.CommandSearch),
  { ssr: false }
);

const QuoteDrawer = dynamic(
  () => import("@/components/layout/quote-drawer").then((m) => m.QuoteDrawer),
  { ssr: false }
);

const ProductEnquiryModal = dynamic(
  () => import("@/components/products/product-enquiry-modal").then((m) => m.ProductEnquiryModal),
  { ssr: false }
);

export function LazyGlobalOverlays() {
  const { commandMounted, quoteMounted, productEnquiryMounted } = useApp();

  return (
    <>
      {commandMounted && <CommandSearch />}
      {quoteMounted && <QuoteDrawer />}
      {productEnquiryMounted && <ProductEnquiryModal />}
    </>
  );
}
