import { Button } from "../../components/ui/Button";

export default function ServerErrorPage({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-center">
      <div className="kerala-card p-10 max-w-md">
        <h1 className="font-display text-xl text-coconut-900 mb-2">Something went wrong on our end.</h1>
        <p className="text-sm text-ink-400 mb-6">Please try again in a moment.</p>
        {onRetry && <Button onClick={onRetry}>Try again</Button>}
      </div>
    </div>
  );
}
