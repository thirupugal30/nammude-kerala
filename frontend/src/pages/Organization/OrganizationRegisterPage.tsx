import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { organizationsApi } from "../../services";
import { Button } from "../../components/ui/Button";
import { getApiErrorMessage } from "../../services/apiClient";

export default function OrganizationRegisterPage() {
  const [form, setForm] = useState({ name: "", type: "", serviceAreas: "", contactEmail: "" });
  const mutation = useMutation({
    mutationFn: () =>
      organizationsApi.register({
        name: form.name,
        type: form.type,
        serviceAreas: form.serviceAreas.split(",").map((s) => s.trim()).filter(Boolean),
        contactEmail: form.contactEmail,
      }),
  });

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <h1 className="font-display text-2xl text-coconut-900">Register your organization</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate();
        }}
        className="kerala-card p-6 space-y-4"
      >
        <Field label="Organization name" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} />
        <Field label="Type (NGO, panchayat, resident association…)" value={form.type} onChange={(v) => setForm((f) => ({ ...f, type: v }))} />
        <Field label="Service areas (comma separated)" value={form.serviceAreas} onChange={(v) => setForm((f) => ({ ...f, serviceAreas: v }))} />
        <Field label="Contact email" value={form.contactEmail} onChange={(v) => setForm((f) => ({ ...f, contactEmail: v }))} />
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Submitting…" : "Submit for verification"}
        </Button>
        {mutation.isError && <p role="alert" className="text-sm text-danger-500">{getApiErrorMessage(mutation.error)}</p>}
        {mutation.isSuccess && (
          <p className="text-sm text-coconut-700">Submitted. An admin will review your organization for verification.</p>
        )}
      </form>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-sm text-coconut-900">
      {label}
      <input
        className="mt-1 w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
