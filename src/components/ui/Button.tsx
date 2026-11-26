"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type ButtonVariant = "primary" | "secondary" | "lime" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-emerald text-white hover:brightness-110 shadow-sm border border-transparent",
  secondary:
    "bg-forest text-white hover:brightness-110 shadow-sm border border-transparent",
  lime:
    "bg-lime text-charcoal hover:brightness-95 shadow-sm border border-transparent font-semibold",
  outline:
    "bg-white text-forest border border-[#dce4da] hover:bg-offwhite hover:border-emerald/50",
  ghost:
    "bg-transparent text-charcoal hover:bg-forest/5 border border-transparent",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs rounded-xl",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3.5 text-base rounded-2xl",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  disabled,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const prefersReduced = useReducedMotion();

  const classes = `inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (prefersReduced || disabled) {
    return (
      <button type={type} disabled={disabled} className={classes} {...rest}>
        {children}
      </button>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={{ filter: "brightness(1.06)" }}
      whileTap={{ scale: 0.97 }}
      className={classes}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
}: ButtonLinkProps) {
  const prefersReduced = useReducedMotion();
  const classes = `inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (prefersReduced) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <motion.div
      whileHover={{ filter: "brightness(1.06)" }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex"
    >
      <Link href={href} className={classes}>
        {children}
      </Link>
    </motion.div>
  );
}
