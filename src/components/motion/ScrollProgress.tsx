"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left will-change-transform bg-gradient-to-r from-[var(--plum-700)] via-[var(--plum-500)] to-[var(--gold-500)] pointer-events-none"
    />
  );
}
