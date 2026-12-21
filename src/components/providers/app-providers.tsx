"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { MotionConfig } from "motion/react";
import { Toaster, toast } from "sonner";
import { SmoothScroll } from "@/components/providers/smooth-scroll";

const WISHLIST_KEY = "spacedezain_wishlist_v1";
const COMPARE_KEY = "spacedezain_compare_v1";
const EMPTY_LIST: string[] = [];

const cachedParsed = new Map<string, { raw: string | null; list: string[] }>();

function readLocalSlugList(key: string): string[] {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(key);
    const prev = cachedParsed.get(key);
    if (prev && prev.raw === raw) return prev.list;
    const parsed = raw ? (JSON.parse(raw) as unknown) : EMPTY_LIST;
    const list = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : EMPTY_LIST;
    cachedParsed.set(key, { raw, list });
    return list;
  } catch {
    return EMPTY_LIST;
  }
}

function writeLocalSlugList(key: string, next: string[]): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(key, raw);
    cachedParsed.set(key, { raw, list: next });
    window.dispatchEvent(new CustomEvent("sd-storage-sync", { detail: { key } }));
  } catch {
    // Ignore storage quota errors
  }
}

function usePersistentSlugList(key: string): string[] {
  return useSyncExternalStore(
    useCallback(
      (onStoreChange) => {
        const handler = (e: Event) => {
          if (e instanceof StorageEvent && e.key && e.key !== key) return;
          if (e instanceof CustomEvent && e.detail?.key && e.detail.key !== key) return;
          onStoreChange();
        };
        window.addEventListener("storage", handler);
        window.addEventListener("sd-storage-sync", handler);
        return () => {
          window.removeEventListener("storage", handler);
          window.removeEventListener("sd-storage-sync", handler);
        };
      },
      [key]
    ),
    useCallback(() => readLocalSlugList(key), [key]),
    () => EMPTY_LIST
  );
}

export interface ProductEnquiryTarget {
  sku: string;
  name: string;
  category: string;
  image: string;
  variants: string[];
  selectedVariant?: string;
}

interface AppContextValue {
  quoteOpen: boolean;
  quoteMounted: boolean;
  setQuoteOpen: (open: boolean) => void;
  quoteContext: string;
  openQuoteDrawer: (contextLabel?: string) => void;
  productEnquiryOpen: boolean;
  productEnquiryMounted: boolean;
  productEnquiryTarget: ProductEnquiryTarget | null;
  setProductEnquiryOpen: (open: boolean) => void;
  openProductEnquiry: (target: ProductEnquiryTarget) => void;
  commandOpen: boolean;
  commandMounted: boolean;
  setCommandOpen: (open: boolean) => void;
  wishlistSlugs: string[];
  toggleWishlist: (slug: string, label?: string) => void;
  clearWishlist: () => void;
  compareSlugs: string[];
  toggleCompare: (slug: string, label?: string) => void;
  clearCompare: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProviders");
  return ctx;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [quoteOpen, setQuoteOpenState] = useState(false);
  const [quoteMounted, setQuoteMounted] = useState(false);
  const [quoteContext, setQuoteContext] = useState("Free Consultation");
  const [productEnquiryOpen, setProductEnquiryOpenState] = useState(false);
  const [productEnquiryMounted, setProductEnquiryMounted] = useState(false);
  const [productEnquiryTarget, setProductEnquiryTarget] = useState<ProductEnquiryTarget | null>(null);
  const [commandOpen, setCommandOpenState] = useState(false);
  const [commandMounted, setCommandMounted] = useState(false);

  const wishlistSlugs = usePersistentSlugList(WISHLIST_KEY);
  const compareSlugs = usePersistentSlugList(COMPARE_KEY);

  const setQuoteOpen = useCallback((open: boolean) => {
    if (open) setQuoteMounted(true);
    setQuoteOpenState(open);
  }, []);

  const setCommandOpen = useCallback((open: boolean) => {
    if (open) setCommandMounted(true);
    setCommandOpenState(open);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandMounted(true);
        setCommandOpenState((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openQuoteDrawer = useCallback((contextLabel?: string) => {
    setQuoteContext(contextLabel ?? "Free Consultation");
    setQuoteMounted(true);
    setQuoteOpenState(true);
  }, []);

  const setProductEnquiryOpen = useCallback((open: boolean) => {
    if (open) setProductEnquiryMounted(true);
    setProductEnquiryOpenState(open);
  }, []);

  const openProductEnquiry = useCallback((target: ProductEnquiryTarget) => {
    setProductEnquiryTarget(target);
    setProductEnquiryMounted(true);
    setProductEnquiryOpenState(true);
  }, []);

  const toggleWishlist = useCallback((slug: string, label?: string) => {
    const current = readLocalSlugList(WISHLIST_KEY);
    if (current.includes(slug)) {
      writeLocalSlugList(
        WISHLIST_KEY,
        current.filter((x) => x !== slug)
      );
      toast.info(label ? `Removed "${label}" from wishlist` : "Removed from wishlist");
    } else {
      writeLocalSlugList(WISHLIST_KEY, [...current, slug]);
      toast.success(label ? `Saved "${label}" to wishlist` : "Saved to wishlist");
    }
  }, []);

  const clearWishlist = useCallback(() => {
    writeLocalSlugList(WISHLIST_KEY, []);
  }, []);

  const toggleCompare = useCallback((slug: string, label?: string) => {
    const current = readLocalSlugList(COMPARE_KEY);
    if (current.includes(slug)) {
      writeLocalSlugList(
        COMPARE_KEY,
        current.filter((x) => x !== slug)
      );
      return;
    }
    if (current.length >= 3) {
      toast.info("Compare supports up to 3 products side-by-side. Remove one first.");
      return;
    }
    writeLocalSlugList(COMPARE_KEY, [...current, slug]);
    toast.success(label ? `Added "${label}" to comparison` : "Added to comparison");
  }, []);

  const clearCompare = useCallback(() => {
    writeLocalSlugList(COMPARE_KEY, []);
  }, []);

  return (
    <AppContext.Provider
      value={{
        quoteOpen,
        quoteMounted,
        setQuoteOpen,
        quoteContext,
        openQuoteDrawer,
        productEnquiryOpen,
        productEnquiryMounted,
        productEnquiryTarget,
        setProductEnquiryOpen,
        openProductEnquiry,
        commandOpen,
        commandMounted,
        setCommandOpen,
        wishlistSlugs,
        toggleWishlist,
        clearWishlist,
        compareSlugs,
        toggleCompare,
        clearCompare,
      }}
    >
      <MotionConfig reducedMotion="user">
        <SmoothScroll paused={quoteOpen || productEnquiryOpen || commandOpen} />
        {children}
        <Toaster position="top-right" richColors closeButton />
      </MotionConfig>
    </AppContext.Provider>
  );
}
