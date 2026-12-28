"use client";

import React from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[var(--plum-700)] via-[var(--plum-500)] to-[var(--gold-500)] pointer-events-none"
    />
  );
}
