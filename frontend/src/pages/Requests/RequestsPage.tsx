import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { RequestsArt } from "../../assets/art/PageArt";
import { requestsApi, categoriesApi } from "../../services";
import { useI18n } from "../../lib/i18n";
import { EmptyState } from "../../components/ui/EmptyState";
import { SkeletonList } from "../../components/ui/SkeletonList";
import { ErrorState } from "../../components/ui/ErrorState";
import { getApiErrorMessage } from "../../services/apiClient";
import { RequestCard } from "../../features/requests/RequestCard";

export default function RequestsPage() {
  const { t, language } = useI18n();
  const [category, setCategory] = useState<string>("");

  const categoriesQuery = useQuery({ queryKey: ["categories"], queryFn: categoriesApi.list });
  const requestsQuery = useQuery({
    queryKey: ["requests", category],
    queryFn: () => requestsApi.list({ category: category || undefined }),
  });

  const categories = useMemo(() => categoriesQuery.data ?? [], [categoriesQuery.data]);

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[20px]">
        <RequestsArt className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-coconut-900/35" />
        <div className="relative px-6 py-10">
          <h1 className="font-display text-2xl sm:text-3xl text-white">{t("nav.requests")}</h1>
          <p className="text-white/85 text-sm mt-1">Discover community needs you can respond to.</p>
        </div>
      </section>

      <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter by category">
        <button
          onClick={() => setCategory("")}
          className={`shrink-0 px-4 py-2 rounded-full text-sm border min-h-[44px] ${category === "" ? "bg-coconut-700 text-white border-coconut-700" : "border-coconut-100 text-coconut-900"}`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm border min-h-[44px] ${category === c.id ? "bg-coconut-700 text-white border-coconut-700" : "border-coconut-100 text-coconut-900"}`}
          >
            {c.label[language]}
          </button>
        ))}
      </div>

      {requestsQuery.isLoading && <SkeletonList count={4} />}
      {requestsQuery.isError && (
        <ErrorState message={getApiErrorMessage(requestsQuery.error)} onRetry={() => requestsQuery.refetch()} />
      )}
      {!requestsQuery.isLoading && !requestsQuery.isError && (requestsQuery.data?.requests.length ?? 0) === 0 && (
        <EmptyState title={t("empty.noRequests")} subtitle={t("empty.noRequestsSub")} />
      )}
      {!requestsQuery.isLoading && !requestsQuery.isError && (requestsQuery.data?.requests.length ?? 0) > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {requestsQuery.data!.requests.map((r) => (
            <RequestCard key={r.id} request={r} />
          ))}
        </div>
      )}
    </div>
  );
}
