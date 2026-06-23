interface SkeletonProps {
  className?: string
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-surface-dark rounded ${className}`}
    />
  )
}

export function SkeletonCard() {
  return (
    <div className="rounded overflow-hidden">
      <Skeleton className="aspect-[3/4] w-full" />
      <div className="pt-3 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/3" />
      </div>
    </div>
  )
}
