import { Link } from "react-router-dom";
import { MapPin, Clock } from "lucide-react";
import { UrgencyBadge } from "../../components/ui/UrgencyBadge";
import { StatusBadge } from "../../components/ui/StatusBadge";
import type { CommunityRequest } from "../../services";

export function RequestCard({ request }: { request: CommunityRequest }) {
  const created = new Date(request.createdAt);
  return (
    <Link
      to={`/requests/${request.id}`}
      className="kerala-card p-5 flex flex-col gap-3 hover:shadow-[var(--shadow-soft-lg)] transition-shadow"
    >
      <div className="flex items-center justify-between gap-2">
        <UrgencyBadge urgency={request.urgency} />
        <StatusBadge status={request.status} />
      </div>
      <h3 className="font-display text-lg text-coconut-900 leading-snug">{request.title}</h3>
      <p className="text-sm text-ink-400 line-clamp-2">{request.description}</p>
      <div className="flex items-center gap-4 text-xs text-ink-400 mt-1">
        <span className="inline-flex items-center gap-1">
          <MapPin size={14} /> {request.location.area ?? "Approximate area"}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock size={14} /> {created.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
        </span>
      </div>
    </Link>
  );
}
