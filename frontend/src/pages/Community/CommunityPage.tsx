import { CommunityArt } from "../../assets/art/PageArt";
import { EmptyState } from "../../components/ui/EmptyState";

export default function CommunityPage() {
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[20px]">
        <CommunityArt className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative px-6 py-14">
          <h1 className="font-display text-2xl sm:text-3xl text-white">Community</h1>
          <p className="text-white/85 text-sm mt-1">Local groups, programs, and shared events.</p>
        </div>
      </section>
      <EmptyState
        title="No community programs published yet."
        subtitle="Verified organizations can publish programs and events here once they're approved."
      />
    </div>
  );
}
