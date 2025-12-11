'use client'

import * as React from 'react'
import clsx from 'clsx'
import { Heading } from '@/src/components/atoms/heading'
import { Skeleton } from '@/src/components/atoms/skeleton'

// =============================================================================
// Types
// =============================================================================

export interface SettingsPageLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Page title */
  title?: string
  /** Subtitle or description */
  description?: string
  /** Custom action buttons to render in the header */
  actions?: React.ReactNode
  /** Whether the page is loading */
  loading?: boolean
  /** Main content (typically SettingsPage) */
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
// SettingsPageLayout Component
// =============================================================================

/**
 * SettingsPageLayout - A page layout component for the Settings view
 *
 * Provides consistent page structure per wireframes WF-9:
 * - Page header with title, description, and optional actions
 * - Responsive padding (16px mobile, 24px tablet/desktop)
 * - Maximum content width constraint (6xl by default)
 * - Sidebar navigation + content area support
 *
 * The SettingsPage organism handles its own internal sidebar navigation.
 * This layout provides the outer page structure and header.
 *
 * @example
 * ```tsx
 * <SettingsPageLayout
 *   title="Settings"
 *   description="Configure your preferences and account settings"
 * >
 *   <SettingsPage
 *     activeSection="ai-configuration"
 *     apiKey={apiKey}
 *     ...
 *   />
 * </SettingsPageLayout>
 * ```
 */
export function SettingsPageLayout({
  className,
  title = 'Settings',
  description,
  actions,
  loading = false,
  children,
  maxWidth = '6xl',
  padding = 'md',
  ...props
}: SettingsPageLayoutProps) {
  const hasHeader = title || description || actions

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
                    <Skeleton variant="text" width={120} height={32} />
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
              {actions && (
                <div className="flex shrink-0 items-center gap-3">
                  {loading ? (
                    <Skeleton variant="rounded" width={100} height={40} />
                  ) : (
                    actions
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

export interface SettingsPageLayoutSkeletonProps {
  /** Whether to show the header skeleton */
  showHeader?: boolean
  /** Whether to show the description skeleton */
  showDescription?: boolean
  /** Maximum content width */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | 'full'
  /** Content padding variant */
  padding?: 'none' | 'sm' | 'md' | 'lg'
  /** Number of navigation items in the sidebar */
  navItemCount?: number
  /** Content skeleton (sidebar, settings panels, etc.) */
  children?: React.ReactNode
}

/**
 * Skeleton loading state for SettingsPageLayout
 */
export function SettingsPageLayoutSkeleton({
  showHeader = true,
  showDescription = true,
  maxWidth = '6xl',
  padding = 'md',
  navItemCount = 5,
  children,
}: SettingsPageLayoutSkeletonProps) {
  return (
    <div
      className="flex min-h-full flex-col"
      aria-busy="true"
      aria-label="Loading settings page"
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
                <Skeleton variant="text" width={120} height={32} />
                {showDescription && (
                  <Skeleton variant="text" width={280} height={20} className="mt-2" />
                )}
              </div>
            </div>
          </header>
        )}

        {/* Content skeleton */}
        <main className="flex-1">
          {children || (
            <div className="grid gap-6 lg:grid-cols-4">
              {/* Sidebar skeleton */}
              <nav className="space-y-1 lg:col-span-1">
                {Array.from({ length: navItemCount }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg px-3 py-2">
                    <Skeleton variant="circular" width={20} height={20} />
                    <Skeleton variant="text" width={100 + Math.random() * 40} height={16} />
                  </div>
                ))}
              </nav>

              {/* Main content area skeleton */}
              <div className="space-y-6 lg:col-span-3">
                {/* Section title skeleton */}
                <Skeleton variant="text" width={140} height={24} />

                {/* API Key section skeleton */}
                <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                  <Skeleton variant="text" width={120} height={16} className="mb-3" />
                  <Skeleton variant="rounded" width="100%" height={40} />
                  <Skeleton variant="text" width={180} height={14} className="mt-3" />
                </div>

                <div className="h-px w-full bg-zinc-200 dark:bg-zinc-700" />

                {/* Settings cards skeleton */}
                <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                  <Skeleton variant="text" width={100} height={16} className="mb-4" />
                  <div className="space-y-6">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex-1">
                          <Skeleton variant="text" width={140} height={16} />
                          <Skeleton
                            variant="text"
                            width={200}
                            height={14}
                            className="mt-1"
                          />
                        </div>
                        <Skeleton variant="rounded" width={40} height={24} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="h-px w-full bg-zinc-200 dark:bg-zinc-700" />

                {/* Usage stats skeleton */}
                <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                  <Skeleton variant="text" width={140} height={16} className="mb-4" />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Skeleton variant="text" width={80} height={14} />
                      <Skeleton variant="text" width={100} height={14} />
                    </div>
                    <div className="flex items-center justify-between">
                      <Skeleton variant="text" width={100} height={14} />
                      <Skeleton variant="text" width={60} height={14} />
                    </div>
                  </div>
                </div>

                <div className="h-px w-full bg-zinc-200 dark:bg-zinc-700" />

                {/* Save button skeleton */}
                <div className="flex justify-end">
                  <Skeleton variant="rounded" width={120} height={40} />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
