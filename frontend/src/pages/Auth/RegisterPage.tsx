import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthArt } from "../../assets/art/PageArt";
import { useAuth } from "../../lib/auth";
import { Button } from "../../components/ui/Button";
import { useI18n } from "../../lib/i18n";

export default function RegisterPage() {
  const { register, error } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [form, setForm] = useState({ displayName: "", email: "", password: "", role: "citizen" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await register(form.email, form.password, form.displayName, form.role);
      navigate("/home");
    } catch {
      // surfaced via context
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] grid md:grid-cols-2 rounded-[24px] overflow-hidden kerala-card">
      <div className="relative hidden md:block">
        <AuthArt className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <div className="p-8 sm:p-12 flex flex-col justify-center max-w-md mx-auto w-full">
        <h1 className="font-display text-2xl text-coconut-900 mb-1">{t("action.register")}</h1>
        <p className="text-sm text-ink-400 mb-6">Join {t("appName")} to help or ask for help.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm text-coconut-900">
            Full name
            <input
              required
              className="mt-1 w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
              value={form.displayName}
              onChange={(e) => setForm((f) => ({ ...f, displayName: e.target.value }))}
            />
          </label>
          <label className="block text-sm text-coconut-900">
            Email
            <input
              type="email"
              required
              className="mt-1 w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
          </label>
          <label className="block text-sm text-coconut-900">
            Password
            <input
              type="password"
              required
              minLength={8}
              className="mt-1 w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            />
          </label>
          <fieldset>
            <legend className="text-sm text-coconut-900 mb-1">I want to</legend>
            <div className="flex gap-2">
              {[
                { value: "citizen", label: "Ask for help" },
                { value: "volunteer", label: "Volunteer" },
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.value}
                  onClick={() => setForm((f) => ({ ...f, role: opt.value }))}
                  className={`px-4 py-2 rounded-full text-sm border min-h-[44px] ${form.role === opt.value ? "bg-coconut-700 text-white border-coconut-700" : "border-coconut-100 text-coconut-900"}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </fieldset>
          {error && <p role="alert" className="text-sm text-danger-500">{error}</p>}
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Creating account…" : t("action.register")}
          </Button>
        </form>
        <p className="text-sm text-ink-400 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-coconut-700 font-medium hover:underline">
            {t("action.signIn")}
          </Link>
        </p>
      </div>
    </div>
  );
}
