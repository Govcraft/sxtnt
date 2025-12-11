/**
 * Loading State for Protected Routes
 * Displays a loading skeleton while pages are loading
 */

import { Skeleton } from '@/src/components/atoms/skeleton'

export default function ProtectedLoading() {
  return (
    <div className="animate-pulse p-6 lg:p-8">
      {/* Page header skeleton */}
      <div className="mb-8">
        <Skeleton variant="text" className="mb-2 h-8 w-48" />
        <Skeleton variant="text" className="h-4 w-64" />
      </div>

      {/* Content skeleton */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700"
          >
            <Skeleton variant="rectangular" className="mb-4 h-32 w-full" />
            <Skeleton variant="text" className="mb-2 w-3/4" />
            <Skeleton variant="text" className="w-1/2" />
          </div>
        ))}
      </div>
    </div>
  )
}
