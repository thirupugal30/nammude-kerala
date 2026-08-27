import { NavLink, Outlet } from "react-router-dom";
import { Home, ListChecks, HandHeart, Users, User, Bell, ShieldCheck, LogOut } from "lucide-react";
import { useAuth } from "../../lib/auth";
import { useI18n } from "../../lib/i18n";

const navItem =
  "flex flex-col items-center justify-center gap-1 text-xs px-3 py-2 rounded-2xl transition-colors min-h-[44px] min-w-[44px]";

export function AppShell() {
  const { user, logout } = useAuth();
  const { t, language, setLanguage } = useI18n();

  return (
    <div className="min-h-screen flex flex-col bg-cream-50">
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-coconut-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <NavLink to="/home" className="flex items-center gap-2 font-display text-lg text-coconut-900">
            <span
              className="inline-block w-8 h-8 rounded-full bg-coconut-700"
              aria-hidden="true"
            />
            {t("appName")}
          </NavLink>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {[
              { to: "/home", label: t("nav.home"), icon: Home },
              { to: "/requests", label: t("nav.requests"), icon: ListChecks },
              { to: "/volunteer", label: t("nav.volunteer"), icon: HandHeart },
              { to: "/community", label: t("nav.community"), icon: Users },
            ].map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium ${
                    isActive ? "bg-coconut-700 text-white" : "text-coconut-900 hover:bg-coconut-50"
                  }`
                }
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === "en-IN" ? "ml-IN" : "en-IN")}
              className="text-xs font-medium px-3 py-2 rounded-full border border-coconut-100 hover:bg-coconut-50 min-h-[44px]"
              aria-label="Switch language"
            >
              {t("language.switch")}
            </button>
            <NavLink to="/notifications" className="p-2 rounded-full hover:bg-coconut-50 min-h-[44px] min-w-[44px] flex items-center justify-center" aria-label={t("nav.notifications")}>
              <Bell size={18} />
            </NavLink>
            {user?.role === "admin" || user?.role === "moderator" ? (
              <NavLink to="/admin" className="p-2 rounded-full hover:bg-coconut-50 min-h-[44px] min-w-[44px] flex items-center justify-center" aria-label={t("nav.admin")}>
                <ShieldCheck size={18} />
              </NavLink>
            ) : null}
            {user ? (
              <button onClick={logout} className="hidden sm:flex items-center gap-1 text-xs px-3 py-2 rounded-full border border-coconut-100 hover:bg-coconut-50 min-h-[44px]">
                <LogOut size={14} /> {t("action.logout")}
              </button>
            ) : (
              <NavLink to="/login" className="text-xs font-medium px-3 py-2 rounded-full bg-coconut-700 text-white min-h-[44px] flex items-center">
                {t("action.signIn")}
              </NavLink>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 pb-24 md:pb-6">
        <Outlet />
      </main>

      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-coconut-100 flex justify-around py-1"
        aria-label="Primary mobile"
      >
        {[
          { to: "/home", label: t("nav.home"), icon: Home },
          { to: "/nearby", label: t("nav.nearby"), icon: ListChecks },
          { to: "/requests/create", label: t("nav.create"), icon: HandHeart },
          { to: "/volunteer", label: t("nav.activity"), icon: Users },
          { to: "/profile", label: t("nav.profile"), icon: User },
        ].map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `${navItem} ${isActive ? "text-coconut-700" : "text-ink-400"}`}>
            <Icon size={20} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
