"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";

export type Locale = "en" | "hi";

interface AppContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  toggleLocale: () => void;
  quoteOpen: boolean;
  setQuoteOpen: (open: boolean) => void;
  quoteContext: string;
  openQuoteDrawer: (contextLabel?: string) => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProviders");
  return ctx;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteContext, setQuoteContext] = useState("General Consultation");
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleLocale = () => setLocale((prev) => (prev === "en" ? "hi" : "en"));

  const openQuoteDrawer = (contextLabel?: string) => {
    setQuoteContext(contextLabel ?? "Free Design Consultation");
    setQuoteOpen(true);
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        quoteOpen,
        setQuoteOpen,
        quoteContext,
        openQuoteDrawer,
        commandOpen,
        setCommandOpen,
      }}
    >
      <MotionConfig reducedMotion="user">
        {children}
        <Toaster position="top-right" richColors closeButton />
      </MotionConfig>
    </AppContext.Provider>
  );
}
