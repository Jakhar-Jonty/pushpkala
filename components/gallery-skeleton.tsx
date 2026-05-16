export function GallerySkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="rounded-2xl overflow-hidden bg-card border border-border/50">
          <div className="aspect-[4/5] bg-muted/50 animate-pulse" />
          <div className="p-4 space-y-3">
            <div className="h-5 bg-muted/50 rounded-full w-3/4 animate-pulse" />
            <div className="h-4 bg-muted/50 rounded-full w-1/3 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  )
}
