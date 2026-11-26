import { Info } from "lucide-react";
import type { FeatureStatus } from "@/types";
import { Badge } from "./Badge";

interface DemoBadgeProps {
  label?: string;
  status?: FeatureStatus;
  explanation?: string;
  compact?: boolean;
  className?: string;
}

function toneForStatus(status?: FeatureStatus) {
  switch (status) {
    case "Real":
      return "emerald" as const;
    case "Planned":
      return "neutral" as const;
    case "Rule-based demo":
    case "Demo":
    default:
      return "lime" as const;
  }
}

export function DemoBadge({
  label = "DEMO",
  status,
  explanation,
  compact = false,
  className = "",
}: DemoBadgeProps) {
  const badgeText = status ? status : label;

  if (compact || !explanation) {
    return (
      <Badge tone={toneForStatus(status)} className={className}>
        <Info className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{badgeText}</span>
      </Badge>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 rounded-xl border border-[#dce4da] bg-offwhite px-3.5 py-2.5 text-sm text-charcoal ${className}`}
    >
      <Badge tone={toneForStatus(status)}>{badgeText}</Badge>
      <span className="text-xs sm:text-sm text-[#435249]">{explanation}</span>
    </div>
  );
}
