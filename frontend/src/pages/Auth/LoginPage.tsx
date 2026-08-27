import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthArt } from "../../assets/art/PageArt";
import { useAuth } from "../../lib/auth";
import { Button } from "../../components/ui/Button";
import { useI18n } from "../../lib/i18n";

export default function LoginPage() {
  const { login, error } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/home");
    } catch {
      // error is surfaced via auth context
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
        <h1 className="font-display text-2xl text-coconut-900 mb-1">{t("action.signIn")}</h1>
        <p className="text-sm text-ink-400 mb-6">Welcome back to {t("appName")}.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm text-coconut-900">
            Email
            <input
              type="email"
              required
              className="mt-1 w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="block text-sm text-coconut-900">
            Password
            <input
              type="password"
              required
              className="mt-1 w-full rounded-xl border border-coconut-100 px-3 py-2.5 min-h-[44px]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && <p role="alert" className="text-sm text-danger-500">{error}</p>}
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Signing in…" : t("action.signIn")}
          </Button>
        </form>
        <p className="text-sm text-ink-400 mt-6">
          New here?{" "}
          <Link to="/register" className="text-coconut-700 font-medium hover:underline">
            {t("action.register")}
          </Link>
        </p>
      </div>
    </div>
  );
}
