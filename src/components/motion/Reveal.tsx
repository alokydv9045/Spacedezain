"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { revealVariants, VIEWPORT_CONFIG } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  variant?: keyof typeof revealVariants;
  delay?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = "up",
  delay = 0,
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
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
