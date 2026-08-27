const styles: Record<string, string> = {
  today: "bg-danger-100 text-danger-500",
  this_week: "bg-gold-300/40 text-gold-700",
  flexible: "bg-coconut-100 text-coconut-700",
};

const labels: Record<string, string> = {
  today: "Today",
  this_week: "This week",
  flexible: "Flexible",
};

export function UrgencyBadge({ urgency }: { urgency: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${styles[urgency] ?? "bg-coconut-100 text-coconut-700"}`}
    >
      {labels[urgency] ?? urgency}
    </span>
  );
}
