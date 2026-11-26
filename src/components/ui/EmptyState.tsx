import type { ReactNode } from "react";
import { Sprout } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#c8d4c6] bg-offwhite/70 px-6 py-10 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald/10 text-emerald">
        {icon ?? <Sprout className="h-6 w-6" aria-hidden="true" />}
      </div>
      <h3 className="text-base font-semibold text-forest">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#526158]">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
