import { useParams, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MapPin, Clock, ShieldAlert } from "lucide-react";
import { requestsApi } from "../../services";
import { UrgencyBadge } from "../../components/ui/UrgencyBadge";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Button } from "../../components/ui/Button";
import { SkeletonList } from "../../components/ui/SkeletonList";
import { ErrorState } from "../../components/ui/ErrorState";
import { getApiErrorMessage } from "../../services/apiClient";
import { useAuth } from "../../lib/auth";

export default function RequestDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: request, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["request", id],
    queryFn: () => requestsApi.get(id!),
    enabled: Boolean(id),
  });

  const cancelMutation = useMutation({
    mutationFn: () => requestsApi.cancel(id!),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["request", id] }),
  });

  const startMutation = useMutation({
    mutationFn: () => requestsApi.start(id!),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["request", id] }),
  });

  const completeMutation = useMutation({
    mutationFn: () => requestsApi.complete(id!),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["request", id] }),
  });

  if (isLoading) return <SkeletonList count={2} />;
  if (isError) return <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />;
  if (!request) return null;

  const isOwner = user?.id === request.requesterId;
  const isAssignedVolunteer = user?.id === request.assignedVolunteerId;
  const isStaff = user?.role === "moderator" || user?.role === "admin";

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link to="/requests" className="text-sm text-coconut-700 hover:underline">
        &larr; Back to requests
      </Link>

      <div className="kerala-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <UrgencyBadge urgency={request.urgency} />
          <StatusBadge status={request.status} />
        </div>
        <h1 className="font-display text-2xl text-coconut-900">{request.title}</h1>
        <p className="text-ink-700 whitespace-pre-line">{request.description}</p>

        <div className="flex flex-wrap gap-4 text-sm text-ink-400 pt-2 border-t border-coconut-100">
          <span className="inline-flex items-center gap-1">
            <MapPin size={14} /> {request.location.area ?? "Approximate area"} (
            {request.location.visibility === "exact" ? "exact location shared with assignee" : "approximate"})
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={14} /> Submitted {new Date(request.createdAt).toLocaleString("en-IN")}
          </span>
        </div>

        {(isOwner || isStaff) && ["draft", "submitted", "review"].includes(request.status) && (
          <Button variant="danger" onClick={() => cancelMutation.mutate()} disabled={cancelMutation.isPending}>
            Cancel request
          </Button>
        )}

        {isAssignedVolunteer && request.status === "assigned" && (
          <Button onClick={() => startMutation.mutate()} disabled={startMutation.isPending}>
            Start task
          </Button>
        )}

        {isAssignedVolunteer && request.status === "in_progress" && (
          <Button onClick={() => completeMutation.mutate()} disabled={completeMutation.isPending}>
            Mark completed
          </Button>
        )}
      </div>

      <section className="kerala-card p-6">
        <h2 className="font-display text-lg text-coconut-900 mb-3">Status history</h2>
        <ol className="space-y-3">
          {request.history.map((h, i) => (
            <li key={i} className="flex items-start gap-3 text-sm">
              <span className="mt-1 w-2 h-2 rounded-full bg-coconut-700 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-medium text-coconut-900 capitalize">{h.status.replace(/_/g, " ")}</p>
                <p className="text-ink-400 text-xs">{new Date(h.at).toLocaleString("en-IN")}</p>
                {h.note && <p className="text-ink-700 text-sm mt-0.5">{h.note}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex items-center gap-2 text-xs text-ink-400">
        <ShieldAlert size={14} />
        Report content that seems unsafe, misleading, or inappropriate to a moderator.
      </div>
    </div>
  );
}
