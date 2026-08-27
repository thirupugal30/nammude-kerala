const styles: Record<string, string> = {
  submitted: "bg-coconut-100 text-coconut-700",
  review: "bg-gold-300/40 text-gold-700",
  assigned: "bg-coconut-300/40 text-coconut-900",
  in_progress: "bg-coconut-500/20 text-coconut-900",
  completed: "bg-coconut-700 text-white",
  cancelled: "bg-ink-400/20 text-ink-700",
  rejected: "bg-danger-100 text-danger-500",
  expired: "bg-ink-400/20 text-ink-700",
  escalated: "bg-danger-100 text-danger-500",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium capitalize ${styles[status] ?? "bg-coconut-100 text-coconut-700"}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}
