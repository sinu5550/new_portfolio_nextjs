/** Instant skeleton while an admin page loads — navigation feels immediate. */
export default function Loading() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading">
      <div className="h-7 w-48 rounded-md bg-ink/[0.07]" />
      <div className="mt-2 h-4 w-72 rounded-md bg-ink/[0.05]" />
      <div className="mt-8 space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-16 rounded-md border border-line bg-ink/[0.03]" />
        ))}
      </div>
    </div>
  );
}
