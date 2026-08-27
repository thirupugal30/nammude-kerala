export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4" aria-busy="true" aria-live="polite">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton h-24 w-full" />
      ))}
      <span className="sr-only">Loading content…</span>
    </div>
  );
}
