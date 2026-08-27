import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { VolunteerArt } from "../../assets/art/PageArt";
import { volunteersApi } from "../../services";
import { useAuth } from "../../lib/auth";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { SkeletonList } from "../../components/ui/SkeletonList";
import { getApiErrorMessage } from "../../services/apiClient";

export default function VolunteerPage() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ["volunteer", "me"],
    queryFn: volunteersApi.getMine,
    enabled: user?.role === "volunteer",
  });

  const assignmentsQuery = useQuery({
    queryKey: ["volunteer", "assignments"],
    queryFn: volunteersApi.myAssignments,
    enabled: user?.role === "volunteer",
  });

  const [form, setForm] = useState({ skills: "", serviceAreas: "", days: "", hours: "", transport: false });

  useEffect(() => {
    if (profileQuery.data) {
      setForm({
        skills: profileQuery.data.skills.join(", "),
        serviceAreas: profileQuery.data.serviceAreas.join(", "),
        days: profileQuery.data.availability.days.join(", "),
        hours: profileQuery.data.availability.hours,
        transport: profileQuery.data.transportCapable,
      });
    }
  }, [profileQuery.data]);

  const saveMutation = useMutation({
    mutationFn: () =>
      volunteersApi.upsertMine({
        skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
        serviceAreas: form.serviceAreas.split(",").map((s) => s.trim()).filter(Boolean),
        availability: { days: form.days.split(",").map((s) => s.trim()).filter(Boolean), hours: form.hours },
        transportCapable: form.transport,
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["volunteer", "me"] }),
  });

  if (user?.role !== "volunteer") {
    return (
      <div className="space-y-6">
        <HeroBanner />
        <EmptyState
          title="This area is for registered volunteers."
          subtitle="Create an account with the volunteer role, or update your role from your profile, to set up skills and availability."
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <HeroBanner />

      <section className="kerala-card p-6 space-y-4">
        <h2 className="font-display text-lg text-coconut-900">Your volunteer profile</h2>
        {profileQuery.isLoading ? (
          <SkeletonList count={1} />
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveMutation.mutate();
            }}
            className="grid sm:grid-cols-2 gap-4"
          >
            <Field label="Skills (comma separated)" value={form.skills} onChange={(v) => setForm((f) => ({ ...f, skills: v }))} />
            <Field label="Service areas (comma separated)" value={form.serviceAreas} onChange={(v) => setForm((f) => ({ ...f, serviceAreas: v }))} />
            <Field label="Available days (comma separated)" value={form.days} onChange={(v) => setForm((f) => ({ ...f, days: v }))} />
            <Field label="Available hours" value={form.hours} onChange={(v) => setForm((f) => ({ ...f, hours: v }))} />
            <label className="flex items-center gap-2 text-sm text-ink-700 sm:col-span-2">
              <input
                type="checkbox"
                checked={form.transport}
                onChange={(e) => setForm((f) => ({ ...f, transport: e.target.checked }))}
              />
              I can help with transport
            </label>
            {profileQuery.data && (
              <p className="sm:col-span-2 text-xs text-ink-400">
                Verification status: <span className="font-medium capitalize">{profileQuery.data.verificationStatus}</span>
              </p>
            )}
            <div className="sm:col-span-2">
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending ? "Saving…" : "Save profile"}
              </Button>
            </div>
            {saveMutation.isError && (
              <p role="alert" className="sm:col-span-2 text-sm text-danger-500">
                {getApiErrorMessage(saveMutation.error)}
              </p>
            )}
          </form>
        )}
      </section>

      <section>
        <h2 className="font-display text-lg text-coconut-900 mb-4">Your active tasks</h2>
        {assignmentsQuery.isLoading && <SkeletonList count={2} />}
        {!assignmentsQuery.isLoading && (assignmentsQuery.data?.length ?? 0) === 0 && (
          <EmptyState title="No active tasks yet." subtitle="Eligible tasks will appear here once you're assigned." />
        )}
      </section>
    </div>
  );
}

function HeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-[20px]">
      <VolunteerArt className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-coconut-900/25" />
      <div className="relative px-6 py-10">
        <h1 className="font-display text-2xl sm:text-3xl text-coconut-900">Volunteer</h1>
        <p className="text-coconut-900/80 text-sm mt-1">Skills, availability, and the tasks you take on.</p>
      </div>
    </section>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="text-sm text-coconut-900">
      {label}
      <input
        className="mt-1 w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
