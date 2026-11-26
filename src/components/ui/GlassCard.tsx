import type { HTMLAttributes, ReactNode } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  variant?: "solid" | "glass" | "dark";
}

export function GlassCard({
  children,
  className = "",
  variant = "solid",
  ...rest
}: GlassCardProps) {
  const variantClasses = {
    solid:
      "bg-white border border-[#dce4da] shadow-[0_8px_30px_rgb(14,59,46,0.05)]",
    glass:
      "bg-white/80 backdrop-blur-md border border-white/60 shadow-[0_12px_36px_rgb(14,59,46,0.08)]",
    dark: "bg-forest/95 text-white border border-white/15 shadow-[0_14px_40px_rgb(14,59,46,0.22)]",
  }[variant];

  return (
    <div
      className={`rounded-2xl ${variantClasses} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
