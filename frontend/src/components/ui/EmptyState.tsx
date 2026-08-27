import { EmptyStateArt } from "../../assets/art/PageArt";
import { type ReactNode } from "react";

export function EmptyState({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6">
      <EmptyStateArt className="w-40 h-32 mb-4" />
      <p className="font-display text-lg text-coconut-900">{title}</p>
      {subtitle && <p className="text-sm text-ink-400 mt-1 max-w-sm">{subtitle}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
