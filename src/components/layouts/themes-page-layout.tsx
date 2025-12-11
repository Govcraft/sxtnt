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

export interface ThemesPageLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Page title */
  title?: string
  /** Subtitle or description */
  description?: string
  /** Whether to show the "New Theme" button */
  showNewThemeButton?: boolean
  /** New theme button click handler */
  onNewTheme?: () => void
  /** Custom action buttons to render in the header */
  actions?: React.ReactNode
  /** Whether the page is loading */
  loading?: boolean
  /** Main content (typically ThemeListPage) */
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
// ThemesPageLayout Component
// =============================================================================

/**
 * ThemesPageLayout - A page layout component for the Themes list view
 *
 * Provides consistent page structure per screen-mockups §2:
 * - Page header with title, description, and actions
 * - Responsive padding (16px mobile, 24px tablet/desktop)
 * - Maximum content width constraint (6xl by default)
 * - Tab navigation + responsive grid layout support
 *
 * @example
 * ```tsx
 * <ThemesPageLayout
 *   title="Themes"
 *   description="Patterns automatically discovered across your issues"
 *   onNewTheme={() => setShowModal(true)}
 * >
 *   <ThemeListPage themes={themes} ... />
 * </ThemesPageLayout>
 * ```
 */
export function ThemesPageLayout({
  className,
  title = 'Themes',
  description,
  showNewThemeButton = true,
  onNewTheme,
  actions,
  loading = false,
  children,
  maxWidth = '6xl',
  padding = 'md',
  ...props
}: ThemesPageLayoutProps) {
  const hasHeader = title || description || showNewThemeButton || actions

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
                    <Skeleton variant="text" width={180} height={32} />
                    {description && (
                      <Skeleton variant="text" width={320} height={20} className="mt-2" />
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
              {(showNewThemeButton || actions) && (
                <div className="flex shrink-0 items-center gap-3">
                  {loading ? (
                    <Skeleton variant="rounded" width={120} height={40} />
                  ) : (
                    <>
                      {actions}
                      {showNewThemeButton && onNewTheme && (
                        <Button color="blue" onClick={onNewTheme}>
                          <PlusIcon className="size-5" data-slot="icon" />
                          New Theme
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

export interface ThemesPageLayoutSkeletonProps {
  /** Whether to show the header skeleton */
  showHeader?: boolean
  /** Whether to show the description skeleton */
  showDescription?: boolean
  /** Maximum content width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | 'full'
  /** Content padding variant */
  padding?: 'none' | 'sm' | 'md' | 'lg'
  /** Content skeleton (tabs, grid, etc.) */
  children?: React.ReactNode
}

/**
 * Skeleton loading state for ThemesPageLayout
 */
export function ThemesPageLayoutSkeleton({
  showHeader = true,
  showDescription = true,
  maxWidth = '6xl',
  padding = 'md',
  children,
}: ThemesPageLayoutSkeletonProps) {
  return (
    <div
      className="flex min-h-full flex-col"
      aria-busy="true"
      aria-label="Loading themes page"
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
                <Skeleton variant="text" width={180} height={32} />
                {showDescription && (
                  <Skeleton variant="text" width={320} height={20} className="mt-2" />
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
                <Skeleton variant="rounded" width={100} height={36} />
                <Skeleton variant="rounded" width={100} height={36} />
                <Skeleton variant="rounded" width={100} height={36} />
              </div>

              {/* Controls skeleton */}
              <div className="flex items-center justify-between">
                <Skeleton variant="rounded" width={240} height={40} />
                <div className="flex items-center gap-2">
                  <Skeleton variant="text" width={50} height={16} />
                  <Skeleton variant="rounded" width={180} height={40} />
                </div>
              </div>

              {/* Grid skeleton */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <Skeleton variant="text" width="60%" height={20} />
                      <Skeleton variant="rounded" width={70} height={20} />
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <Skeleton variant="text" width={60} height={16} />
                      <Skeleton variant="text" width={80} height={16} />
                    </div>
                    <div className="mt-3">
                      <Skeleton variant="text" lines={2} />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <Skeleton variant="rounded" width={50} height={20} />
                      <Skeleton variant="rounded" width={60} height={20} />
                      <Skeleton variant="rounded" width={45} height={20} />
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
