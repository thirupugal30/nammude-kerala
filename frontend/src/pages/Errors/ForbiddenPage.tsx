import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { ShieldAlert } from "lucide-react";

export default function ForbiddenPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-center">
      <div className="kerala-card p-10 max-w-md">
        <ShieldAlert className="mx-auto text-danger-500 mb-4" size={36} />
        <h1 className="font-display text-xl text-coconut-900 mb-2">You don't have access to this page.</h1>
        <p className="text-sm text-ink-400 mb-6">
          This area is restricted to a different role. If you think this is a mistake, contact an administrator.
        </p>
        <Link to="/home">
          <Button variant="secondary">Back to home</Button>
        </Link>
      </div>
    </div>
  );
}
