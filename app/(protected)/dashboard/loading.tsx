/**
 * Dashboard Loading State
 * Displays skeleton while dashboard data is being fetched
 */

import { Skeleton } from '@/src/components/atoms/skeleton'
import { Divider } from '@/src/components/atoms/divider'

export default function DashboardLoading() {
  return (
    <div className="animate-pulse space-y-8 p-6 lg:p-8">
      {/* Page Header */}
      <div>
        <Skeleton variant="text" className="mb-2 h-8 w-32" />
        <Skeleton variant="text" className="h-4 w-48" />
      </div>

      {/* Health Metrics */}
      <section>
        <Skeleton variant="text" className="mb-4 h-5 w-28" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700"
            >
              <Skeleton variant="text" className="mb-2 w-24" />
              <Skeleton variant="text" className="mb-1 h-8 w-16" />
              <Skeleton variant="text" className="w-20" />
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* Quick Actions */}
      <section>
        <Skeleton variant="text" className="mb-4 h-5 w-28" />
        <div className="flex flex-wrap gap-3">
          <Skeleton variant="rectangular" className="h-10 w-36 rounded-md" />
          <Skeleton variant="rectangular" className="h-10 w-28 rounded-md" />
          <Skeleton variant="rectangular" className="h-10 w-32 rounded-md" />
        </div>
      </section>

      <Divider />

      {/* Top Themes */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <Skeleton variant="text" className="h-5 w-24" />
          <Skeleton variant="text" className="h-4 w-16" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700"
            >
              <Skeleton variant="text" className="mb-2 w-32" />
              <Skeleton variant="text" className="mb-4 w-full" />
              <div className="flex gap-2">
                <Skeleton variant="rectangular" className="h-5 w-16 rounded" />
                <Skeleton variant="rectangular" className="h-5 w-12 rounded" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* Recent Activity */}
      <section>
        <Skeleton variant="text" className="mb-4 h-5 w-32" />
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 py-2">
              <Skeleton variant="circular" className="size-8" />
              <div className="flex-1">
                <Skeleton variant="text" className="mb-1 w-64" />
                <Skeleton variant="text" className="w-24" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
