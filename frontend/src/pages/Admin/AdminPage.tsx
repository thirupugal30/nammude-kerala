import { useQuery } from "@tanstack/react-query";
import { AdminHeroArt } from "../../assets/art/PageArt";
import { adminApi } from "../../services";
import { SkeletonList } from "../../components/ui/SkeletonList";
import { ErrorState } from "../../components/ui/ErrorState";
import { getApiErrorMessage } from "../../services/apiClient";

const METRIC_LABELS: Record<string, string> = {
  openRequests: "Open requests",
  assignedRequests: "Assigned",
  inProgressRequests: "In progress",
  completedRequests: "Completed",
  verificationQueue: "Verification queue",
  moderationQueue: "Moderation queue",
  availableVolunteers: "Available volunteers",
  pendingOrganizations: "Pending organizations",
  totalUsers: "Total users",
};

export default function AdminPage() {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin", "metrics"],
    queryFn: adminApi.metrics,
  });

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[20px]">
        <AdminHeroArt className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative px-6 py-10">
          <h1 className="font-display text-2xl sm:text-3xl text-white">Operations dashboard</h1>
          <p className="text-white/70 text-sm mt-1">What needs attention right now.</p>
        </div>
      </section>

      {isLoading && <SkeletonList count={2} />}
      {isError && <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
      {data && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(METRIC_LABELS).map(([key, label]) => (
            <div key={key} className="kerala-card p-5">
              <p className="text-xs text-ink-400 uppercase tracking-wide">{label}</p>
              <p className="font-display text-3xl text-coconut-900 mt-2">
                {(data as Record<string, number>)[key] ?? 0}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
