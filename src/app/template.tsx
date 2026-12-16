"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ARCH_EASE } from "@/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: ARCH_EASE }}
    >
      {children}
    </motion.div>
  );
}
