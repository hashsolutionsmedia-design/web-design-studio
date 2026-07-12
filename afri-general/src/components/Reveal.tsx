"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** entrance direction */
  from?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  delay?: number;
  duration?: number;
  /** spring = snappy (Design B), tween = calm (Design A) */
  mode?: "tween" | "spring";
  className?: string;
  once?: boolean;
}

export function Reveal({
  children,
  from = "up",
  distance = 24,
  delay = 0,
  duration = 0.55,
  mode = "tween",
  className,
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();
  const offset =
    from === "up" ? { y: distance } :
    from === "down" ? { y: -distance } :
    from === "left" ? { x: distance } :
    from === "right" ? { x: -distance } : {};

  const variants: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition:
        mode === "spring"
          ? { type: "spring", stiffness: 260, damping: 28, delay }
          : { duration, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
}

export function Stagger({ children, className, gap = 0.06, delay = 0 }: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: gap, delayChildren: delay }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  mode = "tween",
  distance = 24,
}: {
  children: ReactNode;
  className?: string;
  mode?: "tween" | "spring";
  distance?: number;
}) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition:
        mode === "spring"
          ? { type: "spring", stiffness: 260, damping: 28 }
          : { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };
  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
