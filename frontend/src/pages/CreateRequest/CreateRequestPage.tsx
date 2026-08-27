import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { requestsApi, categoriesApi } from "../../services";
import { useI18n } from "../../lib/i18n";
import { Button } from "../../components/ui/Button";
import { getApiErrorMessage } from "../../services/apiClient";

export default function CreateRequestPage() {
  const { language } = useI18n();
  const navigate = useNavigate();
  const categoriesQuery = useQuery({ queryKey: ["categories"], queryFn: categoriesApi.list });

  const [form, setForm] = useState({
    category: "",
    title: "",
    description: "",
    urgency: "flexible",
    area: "",
    accessibilityNotes: "",
  });
  const [formError, setFormError] = useState<string | null>(null);

  const createMutation = useMutation({
    mutationFn: () =>
      requestsApi.create({
        category: form.category,
        title: form.title,
        description: form.description,
        urgency: form.urgency,
        location: { lat: 10.85, lng: 76.27, visibility: "approximate", area: form.area || undefined },
        accessibilityNotes: form.accessibilityNotes || undefined,
      }),
    onSuccess: (request) => navigate(`/requests/${request.id}`),
    onError: (err) => setFormError(getApiErrorMessage(err)),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!form.category) return setFormError("Please choose a category.");
    if (form.title.trim().length < 5) return setFormError("Title needs at least 5 characters.");
    if (form.description.trim().length < 15) return setFormError("Please add a little more detail (15+ characters).");
    createMutation.mutate();
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl text-coconut-900">Ask for help</h1>
        <p className="text-sm text-ink-400 mt-1">
          Tell your community what you need. Your exact location is never shown publicly — only an
          approximate area, until someone is assigned to help.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="kerala-card p-6 space-y-5">
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-coconut-900 mb-1">
            Category
          </label>
          <select
            id="category"
            className="w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
          >
            <option value="">Choose a category</option>
            {(categoriesQuery.data ?? []).map((c) => (
              <option key={c.id} value={c.id}>
                {c.label[language]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-coconut-900 mb-1">
            Title
          </label>
          <input
            id="title"
            className="w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            placeholder="e.g. Medicine pickup needed"
            maxLength={140}
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-coconut-900 mb-1">
            Description
          </label>
          <textarea
            id="description"
            className="w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[100px]"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Share what kind of help is needed and any important details."
            maxLength={2000}
          />
        </div>

        <fieldset>
          <legend className="block text-sm font-medium text-coconut-900 mb-2">Urgency</legend>
          <div className="flex gap-2">
            {[
              { value: "today", label: "Today" },
              { value: "this_week", label: "This week" },
              { value: "flexible", label: "Flexible" },
            ].map((opt) => (
              <button
                type="button"
                key={opt.value}
                onClick={() => setForm((f) => ({ ...f, urgency: opt.value }))}
                className={`px-4 py-2 rounded-full text-sm border min-h-[44px] ${form.urgency === opt.value ? "bg-coconut-700 text-white border-coconut-700" : "border-coconut-100 text-coconut-900"}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="area" className="block text-sm font-medium text-coconut-900 mb-1">
            Approximate area / locality
          </label>
          <input
            id="area"
            className="w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
            value={form.area}
            onChange={(e) => setForm((f) => ({ ...f, area: e.target.value }))}
            placeholder="e.g. Thrissur"
          />
        </div>

        <div>
          <label htmlFor="accessibilityNotes" className="block text-sm font-medium text-coconut-900 mb-1">
            Accessibility notes (optional)
          </label>
          <input
            id="accessibilityNotes"
            className="w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
            value={form.accessibilityNotes}
            onChange={(e) => setForm((f) => ({ ...f, accessibilityNotes: e.target.value }))}
          />
        </div>

        {formError && (
          <p role="alert" className="text-sm text-danger-500">
            {formError}
          </p>
        )}

        <Button type="submit" disabled={createMutation.isPending} className="w-full">
          {createMutation.isPending ? "Submitting…" : "Submit request"}
        </Button>
      </form>
    </div>
  );
}
