export default function Loading() {
  return (
    <div
      className="min-h-[75vh] bg-[var(--bg)] py-16 sm:py-20"
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero / Header Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="h-6 w-36 rounded-full bg-[var(--plum-100)]/70 animate-pulse" />
            <div className="h-11 w-4/5 rounded-2xl bg-[var(--plum-100)]/60 animate-pulse" />
            <div className="h-11 w-3/5 rounded-2xl bg-[var(--plum-100)]/50 animate-pulse" />
            <div className="space-y-2 pt-2">
              <div className="h-4 w-full rounded-lg bg-[var(--border)] animate-pulse" />
              <div className="h-4 w-5/6 rounded-lg bg-[var(--border)] animate-pulse" />
            </div>
            <div className="flex gap-3 pt-3">
              <div className="h-11 w-44 rounded-full bg-[var(--plum-100)]/80 animate-pulse" />
              <div className="h-11 w-36 rounded-full bg-[var(--border)] animate-pulse" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-72 sm:h-96 w-full rounded-3xl border border-[var(--border)] bg-[var(--plum-50)] animate-pulse" />
          </div>
        </div>

        {/* Cards Grid Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="aspect-[4/3] w-full bg-[var(--plum-50)] animate-pulse" />
              <div className="p-5 space-y-3">
                <div className="h-4 w-24 rounded-full bg-[var(--gold-100)]/80 animate-pulse" />
                <div className="h-5 w-3/4 rounded-lg bg-[var(--plum-100)]/60 animate-pulse" />
                <div className="h-3.5 w-full rounded-lg bg-[var(--border)] animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
