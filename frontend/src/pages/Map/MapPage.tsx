import { useQuery } from "@tanstack/react-query";
import { MapArt } from "../../assets/art/PageArt";
import { requestsApi } from "../../services";
import { EmptyState } from "../../components/ui/EmptyState";
import { SkeletonList } from "../../components/ui/SkeletonList";
import { RequestCard } from "../../features/requests/RequestCard";

export default function MapPage() {
  const { data, isLoading } = useQuery({ queryKey: ["requests", "nearby-map"], queryFn: () => requestsApi.list({}) });

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[20px] h-56">
        <MapArt className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative px-6 py-6">
          <h1 className="font-display text-2xl text-coconut-900">Nearby</h1>
          <p className="text-sm text-coconut-900/70">
            A simplified list view. A full interactive map integration (Mapbox/Google Maps) can be added once a
            map provider key is configured — see README.
          </p>
        </div>
      </section>
      {isLoading && <SkeletonList count={3} />}
      {!isLoading && (data?.requests.length ?? 0) === 0 && <EmptyState title="No nearby requests to show." />}
      {!isLoading && (data?.requests.length ?? 0) > 0 && (
        <div className="grid sm:grid-cols-2 gap-4">
          {data!.requests.map((r) => (
            <RequestCard key={r.id} request={r} />
          ))}
        </div>
      )}
    </div>
  );
}
