'use client'

import * as React from 'react'
import clsx from 'clsx'
import { PlusIcon } from '@heroicons/react/20/solid'
import { Button } from '@/src/components/atoms/button'
import { Heading } from '@/src/components/atoms/heading'
import { Skeleton } from '@/src/components/atoms/skeleton'

// =============================================================================
// Types
// =============================================================================

export interface RoadmapPageLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Page title */
  title?: string
  /** Subtitle or description */
  description?: string
  /** Whether to show the "New Goal" button */
  showNewGoalButton?: boolean
  /** New goal button click handler */
  onNewGoal?: () => void
  /** Custom action buttons to render in the header */
  actions?: React.ReactNode
  /** Whether the page is loading */
  loading?: boolean
  /** Main content (typically RoadmapPage) */
  children: React.ReactNode
  /** Maximum content width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | 'full'
  /** Content padding variant */
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

// =============================================================================
// Helper Functions
// =============================================================================

const maxWidthClasses: Record<string, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '4xl': 'max-w-4xl',
  '6xl': 'max-w-6xl',
  full: 'max-w-full',
}

const paddingClasses: Record<string, string> = {
  none: 'p-0',
  sm: 'px-4 py-4 sm:px-6',
  md: 'px-4 py-6 sm:px-6 lg:px-8',
  lg: 'px-6 py-8 sm:px-8 lg:px-10',
}

// =============================================================================
// RoadmapPageLayout Component
// =============================================================================

/**
 * RoadmapPageLayout - A page layout component for the Roadmap view
 *
 * Provides consistent page structure per wireframes WF-6 and screen-mockups §4:
 * - Page header with title, description, and "New Goal" action button
 * - Responsive padding (16px mobile, 24px tablet/desktop)
 * - Maximum content width constraint (6xl by default)
 * - Tab navigation + kanban/list layout support
 *
 * @example
 * ```tsx
 * <RoadmapPageLayout
 *   title="Roadmap"
 *   description="Track progress toward your project goals"
 *   onNewGoal={() => setShowModal(true)}
 * >
 *   <RoadmapPage goals={goals} ... />
 * </RoadmapPageLayout>
 * ```
 */
export function RoadmapPageLayout({
  className,
  title = 'Roadmap',
  description,
  showNewGoalButton = true,
  onNewGoal,
  actions,
  loading = false,
  children,
  maxWidth = '6xl',
  padding = 'md',
  ...props
}: RoadmapPageLayoutProps) {
  const hasHeader = title || description || showNewGoalButton || actions

  return (
    <div
      className={clsx(
        'flex min-h-full flex-col',
        className
      )}
      {...props}
    >
      {/* Page content wrapper with responsive padding */}
      <div
        className={clsx(
          'mx-auto w-full',
          maxWidthClasses[maxWidth],
          paddingClasses[padding]
        )}
      >
        {/* Page Header */}
        {hasHeader && (
          <header className="mb-6 sm:mb-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              {/* Title and description */}
              <div className="min-w-0 flex-1">
                {loading ? (
                  <>
                    <Skeleton variant="text" width={160} height={32} />
                    {description && (
                      <Skeleton variant="text" width={280} height={20} className="mt-2" />
                    )}
                  </>
                ) : (
                  <>
                    {title && (
                      <Heading level={1} className="text-2xl font-bold sm:text-3xl">
                        {title}
                      </Heading>
                    )}
                    {description && (
                      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 sm:text-base">
                        {description}
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* Actions */}
              {(showNewGoalButton || actions) && (
                <div className="flex shrink-0 items-center gap-3">
                  {loading ? (
                    <Skeleton variant="rounded" width={120} height={40} />
                  ) : (
                    <>
                      {actions}
                      {showNewGoalButton && onNewGoal && (
                        <Button color="blue" onClick={onNewGoal}>
                          <PlusIcon className="size-5" data-slot="icon" />
                          New Goal
                        </Button>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </header>
        )}

        {/* Main content area */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}

// =============================================================================
// Skeleton Loading Component
// =============================================================================

export interface RoadmapPageLayoutSkeletonProps {
  /** Whether to show the header skeleton */
  showHeader?: boolean
  /** Whether to show the description skeleton */
  showDescription?: boolean
  /** Maximum content width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | 'full'
  /** Content padding variant */
  padding?: 'none' | 'sm' | 'md' | 'lg'
  /** Number of kanban columns to display */
  columnCount?: number
  /** Number of skeleton cards per column */
  cardsPerColumn?: number
  /** Content skeleton (tabs, kanban, etc.) */
  children?: React.ReactNode
}

/**
 * Skeleton loading state for RoadmapPageLayout
 */
export function RoadmapPageLayoutSkeleton({
  showHeader = true,
  showDescription = true,
  maxWidth = '6xl',
  padding = 'md',
  columnCount = 3,
  cardsPerColumn = 2,
  children,
}: RoadmapPageLayoutSkeletonProps) {
  return (
    <div
      className="flex min-h-full flex-col"
      aria-busy="true"
      aria-label="Loading roadmap page"
    >
      <div
        className={clsx(
          'mx-auto w-full',
          maxWidthClasses[maxWidth],
          paddingClasses[padding]
        )}
      >
        {/* Header skeleton */}
        {showHeader && (
          <header className="mb-6 sm:mb-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <Skeleton variant="text" width={160} height={32} />
                {showDescription && (
                  <Skeleton variant="text" width={280} height={20} className="mt-2" />
                )}
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <Skeleton variant="rounded" width={120} height={40} />
              </div>
            </div>
          </header>
        )}

        {/* Content skeleton */}
        <main className="flex-1">
          {children || (
            <div className="space-y-6">
              {/* Tab bar skeleton */}
              <div className="flex gap-4">
                <Skeleton variant="rounded" width={80} height={36} />
                <Skeleton variant="rounded" width={100} height={36} />
              </div>

              {/* Controls skeleton */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Skeleton variant="rounded" width={140} height={40} />
                  <Skeleton variant="rounded" width={140} height={40} />
                </div>
                <div className="flex items-center gap-2">
                  <Skeleton variant="text" width={50} height={16} />
                  <Skeleton variant="rounded" width={180} height={40} />
                </div>
              </div>

              {/* Kanban board skeleton */}
              <div
                className={clsx(
                  'grid gap-4',
                  columnCount === 4
                    ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4'
                    : 'grid-cols-1 md:grid-cols-3'
                )}
              >
                {Array.from({ length: columnCount }).map((_, colIndex) => (
                  <div key={colIndex} className="flex flex-col">
                    {/* Column header skeleton */}
                    <div className="mb-3 flex items-center gap-2">
                      <Skeleton variant="text" width={80} height={16} />
                      <Skeleton variant="rounded" width={24} height={18} />
                    </div>

                    {/* Column content skeleton */}
                    <div className="flex flex-1 flex-col gap-3 rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/50">
                      {Array.from({ length: cardsPerColumn }).map((_, cardIndex) => (
                        <GoalCardSkeleton key={cardIndex} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

/**
 * Skeleton for individual goal card within the layout skeleton
 */
function GoalCardSkeleton() {
  return (
    <div
      className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
      role="status"
      aria-label="Loading goal"
    >
      {/* Header: Title and status */}
      <div className="flex items-start justify-between gap-3">
        <Skeleton variant="text" width="60%" height={20} />
        <Skeleton variant="rounded" width={80} height={20} />
      </div>

      {/* Progress bar */}
      <div className="mt-3">
        <Skeleton variant="rounded" width="100%" height={8} />
      </div>

      {/* Metadata */}
      <div className="mt-3 flex items-center gap-4">
        <Skeleton variant="text" width={70} height={14} />
        <Skeleton variant="text" width={50} height={14} />
        <Skeleton variant="text" width={60} height={14} />
      </div>
    </div>
  )
}
