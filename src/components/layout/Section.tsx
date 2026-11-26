import type { ReactNode } from "react";
import { Container } from "./Container";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  tone?: "default" | "white" | "forest";
}

export function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  tone = "default",
}: SectionProps) {
  const toneClass = {
    default: "bg-transparent",
    white: "bg-white border-y border-[#dce4da]/70",
    forest: "bg-forest text-white",
  }[tone];

  return (
    <section id={id} className={`py-14 sm:py-20 ${toneClass} ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
