import type { Transition, Variants } from "motion/react";

export const ARCH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ARCH_TRANSITION: Transition = {
  duration: 0.65,
  ease: ARCH_EASE,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: ARCH_TRANSITION,
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15 as const,
};

export const revealVariants = {
  up: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: ARCH_TRANSITION },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: ARCH_TRANSITION },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1, transition: ARCH_TRANSITION },
  },
} satisfies Record<string, Variants>;

