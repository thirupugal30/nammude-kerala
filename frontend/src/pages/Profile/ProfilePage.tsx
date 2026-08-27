import { ProfileArt } from "../../assets/art/PageArt";
import { useAuth } from "../../lib/auth";
import { Button } from "../../components/ui/Button";
import { useI18n } from "../../lib/i18n";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { t } = useI18n();

  if (!user) return null;

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <section className="relative overflow-hidden rounded-[20px]">
        <ProfileArt className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative px-6 py-10">
          <div className="w-16 h-16 rounded-full bg-coconut-700 text-white flex items-center justify-center font-display text-xl">
            {user.displayName.slice(0, 1).toUpperCase()}
          </div>
          <h1 className="font-display text-2xl text-coconut-900 mt-3">{user.displayName}</h1>
          <p className="text-sm text-ink-400">{user.email}</p>
        </div>
      </section>

      <section className="kerala-card p-6 space-y-3 text-sm">
        <Row label="Role" value={user.role.replace(/_/g, " ")} />
        <Row label="Language" value={user.language} />
        <Row label="Status" value={user.status} />
      </section>

      <Button variant="secondary" onClick={logout}>
        {t("action.logout")}
      </Button>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-coconut-100 pb-2 last:border-0">
      <span className="text-ink-400">{label}</span>
      <span className="text-coconut-900 font-medium capitalize">{value}</span>
    </div>
  );
}
