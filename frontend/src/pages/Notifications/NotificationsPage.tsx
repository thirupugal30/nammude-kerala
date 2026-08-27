import { useQuery } from "@tanstack/react-query";
import { notificationsApi } from "../../services";
import { useI18n } from "../../lib/i18n";
import { EmptyState } from "../../components/ui/EmptyState";
import { SkeletonList } from "../../components/ui/SkeletonList";
import { ErrorState } from "../../components/ui/ErrorState";
import { getApiErrorMessage } from "../../services/apiClient";

export default function NotificationsPage() {
  const { t } = useI18n();
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["notifications"],
    queryFn: notificationsApi.list,
  });

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <h1 className="font-display text-2xl text-coconut-900">{t("nav.notifications")}</h1>
      {isLoading && <SkeletonList count={3} />}
      {isError && <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
      {!isLoading && !isError && (data?.length ?? 0) === 0 && <EmptyState title={t("empty.noNotifications")} />}
      {!isLoading && !isError && (data?.length ?? 0) > 0 && (
        <ul className="space-y-3">
          {data!.map((n: any) => (
            <li key={n.id} className={`kerala-card p-4 text-sm ${n.readAt ? "opacity-60" : ""}`}>
              <p className="font-medium text-coconut-900 capitalize">{n.type.replace(/\./g, " ")}</p>
              <p className="text-ink-400 text-xs mt-1">{new Date(n.createdAt).toLocaleString("en-IN")}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
