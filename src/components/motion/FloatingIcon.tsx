"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface FloatingIconProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  yOffset?: number;
  xOffset?: number;
  delay?: number;
}

export function FloatingIcon({
  children,
  className,
  duration = 7.5,
  yOffset = 10,
  xOffset = 4,
  delay = 0,
}: FloatingIconProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      animate={{
        y: [-yOffset, yOffset, -yOffset],
        x: [-xOffset, xOffset, -xOffset],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}
