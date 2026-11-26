import type { ReactNode } from "react";

type BadgeTone =
  | "lime"
  | "emerald"
  | "forest"
  | "neutral"
  | "amber"
  | "red";

const TONE_CLASSES: Record<BadgeTone, string> = {
  // Lime background always pairs with charcoal text for WCAG AA contrast
  lime: "bg-lime text-charcoal border border-lime/80",
  emerald: "bg-emerald/12 text-forest border border-emerald/25",
  forest: "bg-forest text-white border border-forest",
  neutral: "bg-offwhite text-charcoal border border-[#dce4da]",
  amber: "bg-amber-100 text-amber-950 border border-amber-300",
  red: "bg-red-100 text-red-900 border border-red-300",
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
