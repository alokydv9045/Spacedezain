"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ARCH_EASE, revealVariants, VIEWPORT_CONFIG } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  variant?: keyof typeof revealVariants;
  delay?: number;
  duration?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 0.6,
  className,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      variants={revealVariants[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      transition={{ duration, delay, ease: ARCH_EASE }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
