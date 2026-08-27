import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { HandHeart, MessageSquarePlus, Flag, ShieldCheck } from "lucide-react";
import { HomeHeroArt } from "../../assets/art/HomeHeroArt";
import { requestsApi } from "../../services";
import { useI18n } from "../../lib/i18n";
import { EmptyState } from "../../components/ui/EmptyState";
import { SkeletonList } from "../../components/ui/SkeletonList";
import { ErrorState } from "../../components/ui/ErrorState";
import { getApiErrorMessage } from "../../services/apiClient";
import { RequestCard } from "../../features/requests/RequestCard";

export default function HomePage() {
  const { t } = useI18n();
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["requests", "nearby"],
    queryFn: () => requestsApi.list({ status: "submitted" }),
  });

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-[24px] shadow-[var(--shadow-soft-lg)]">
        <HomeHeroArt className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-coconut-900/80 via-coconut-900/30 to-transparent" />
        <div className="relative px-6 py-16 sm:px-12 sm:py-24 max-w-2xl">
          <p className="text-gold-300 text-sm font-medium tracking-wide uppercase mb-3">{t("tagline")}</p>
          <h1 className="font-display text-3xl sm:text-5xl text-white leading-tight mb-8">
            {t("home.heroTitle")}
          </h1>
          <div className="flex flex-wrap gap-3">
            <Link to="/volunteer" className="inline-flex items-center gap-2 rounded-full bg-white text-coconut-900 px-5 py-3 text-sm font-medium hover:bg-cream-100 min-h-[44px]">
              <HandHeart size={16} /> {t("action.helpSomeone")}
            </Link>
            <Link to="/requests/create" className="inline-flex items-center gap-2 rounded-full bg-coconut-700 text-white px-5 py-3 text-sm font-medium hover:bg-coconut-900 border border-white/20 min-h-[44px]">
              <MessageSquarePlus size={16} /> {t("action.askForHelp")}
            </Link>
            <Link to="/requests/create" className="inline-flex items-center gap-2 rounded-full bg-transparent text-white px-5 py-3 text-sm font-medium border border-white/40 hover:bg-white/10 min-h-[44px]">
              <Flag size={16} /> {t("action.reportIssue")}
            </Link>
          </div>
        </div>
      </section>

      <section className="kerala-card p-4 sm:p-6 flex items-center gap-4">
        <ShieldCheck className="text-coconut-700 shrink-0" size={28} />
        <p className="text-sm text-ink-700">
          Nammude Kerala complements official emergency and public services — it does not replace them.
          If someone is in immediate danger, contact the appropriate official emergency channel first.
        </p>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl text-coconut-900">Nearby community requests</h2>
          <Link to="/requests" className="text-sm text-coconut-700 font-medium hover:underline">
            View all
          </Link>
        </div>

        {isLoading && <SkeletonList count={3} />}
        {isError && <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
        {!isLoading && !isError && (data?.requests.length ?? 0) === 0 && (
          <EmptyState title={t("empty.noRequests")} subtitle={t("empty.noRequestsSub")} />
        )}
        {!isLoading && !isError && (data?.requests.length ?? 0) > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data!.requests.slice(0, 6).map((r) => (
              <RequestCard key={r.id} request={r} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
