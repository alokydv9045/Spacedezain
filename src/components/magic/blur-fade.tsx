"use client";

import { motion, useReducedMotion } from "motion/react";
import { ARCH_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function BlurFade({
  children,
  className,
  delay = 0,
  yOffset = 18,
}: BlurFadeProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: 0.5,
        delay,
        ease: ARCH_EASE,
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
