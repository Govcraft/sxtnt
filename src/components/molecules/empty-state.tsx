'use client'

import * as React from 'react'
import {
  InboxIcon,
  MagnifyingGlassIcon,
  FolderPlusIcon,
  DocumentPlusIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  CloudArrowUpIcon,
  LinkIcon,
  FlagIcon,
  FolderIcon,
  PlusIcon,
} from '@heroicons/react/24/outline'
import clsx from 'clsx'
import { Button } from '@/src/components/atoms/button'

// =============================================================================
// Types
// =============================================================================

/**
 * Predefined empty state variants for common sxtnt scenarios
 */
export type EmptyStateVariant =
  | 'no-data'
  | 'no-results'
  | 'no-issues'
  | 'no-themes'
  | 'no-goals'
  | 'no-activity'
  | 'error'
  | 'offline'
  | 'first-sync'
  | 'custom'

/**
 * Size variants for the empty state component
 */
export type EmptyStateSize = 'sm' | 'md' | 'lg'

export interface EmptyStateAction {
  /** Button label */
  label: string
  /** Click handler */
  onClick: () => void
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'ghost'
  /** Leading icon */
  icon?: React.ComponentType<{ className?: string }>
}

export interface EmptyStateProps {
  /** Predefined variant or 'custom' for full control */
  variant?: EmptyStateVariant
  /** Size of the empty state */
  size?: EmptyStateSize
  /** Custom title (overrides variant default) */
  title?: string
  /** Custom description (overrides variant default) */
  description?: string
  /** Custom icon (overrides variant default) */
  icon?: React.ComponentType<{ className?: string }>
  /** Primary action button */
  primaryAction?: EmptyStateAction
  /** Secondary action button */
  secondaryAction?: EmptyStateAction
  /** Whether to show the icon */
  showIcon?: boolean
  /** Additional class names */
  className?: string
  /** Children for custom content below description */
  children?: React.ReactNode
}

// =============================================================================
// Variant Defaults
// =============================================================================

interface VariantConfig {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}

const variantDefaults: Record<Exclude<EmptyStateVariant, 'custom'>, VariantConfig> = {
  'no-data': {
    title: 'No data yet',
    description: 'Get started by connecting a repository or adding some data.',
    icon: InboxIcon,
  },
  'no-results': {
    title: 'No results found',
    description: 'Try adjusting your search or filter criteria.',
    icon: MagnifyingGlassIcon,
  },
  'no-issues': {
    title: 'No issues to triage',
    description: 'Great work! Your queue is empty. Check back later for new issues.',
    icon: InboxIcon,
  },
  'no-themes': {
    title: 'No themes detected',
    description: 'Themes emerge automatically as patterns are detected in your issues.',
    icon: FolderIcon,
  },
  'no-goals': {
    title: 'No goals created',
    description: 'Create goals to track progress toward milestones and releases.',
    icon: FlagIcon,
  },
  'no-activity': {
    title: 'No recent activity',
    description: 'Activity will appear here as issues are opened, commented on, and resolved.',
    icon: ArrowPathIcon,
  },
  error: {
    title: 'Something went wrong',
    description: 'We encountered an error loading this content. Please try again.',
    icon: ExclamationTriangleIcon,
  },
  offline: {
    title: 'You are offline',
    description: 'Check your internet connection and try again.',
    icon: CloudArrowUpIcon,
  },
  'first-sync': {
    title: 'Syncing your repository',
    description: 'We are importing your issues and analyzing patterns. This may take a few minutes.',
    icon: ArrowPathIcon,
  },
}

// =============================================================================
// Size Configuration
// =============================================================================

interface SizeConfig {
  iconSize: string
  iconContainerSize: string
  titleSize: string
  descriptionSize: string
  gap: string
  padding: string
}

const sizeConfig: Record<EmptyStateSize, SizeConfig> = {
  sm: {
    iconSize: 'size-6',
    iconContainerSize: 'size-10',
    titleSize: 'text-sm font-medium',
    descriptionSize: 'text-xs',
    gap: 'gap-2',
    padding: 'py-6 px-4',
  },
  md: {
    iconSize: 'size-8',
    iconContainerSize: 'size-14',
    titleSize: 'text-base font-semibold',
    descriptionSize: 'text-sm',
    gap: 'gap-3',
    padding: 'py-10 px-6',
  },
  lg: {
    iconSize: 'size-10',
    iconContainerSize: 'size-16',
    titleSize: 'text-lg font-semibold',
    descriptionSize: 'text-sm',
    gap: 'gap-4',
    padding: 'py-16 px-8',
  },
}

// =============================================================================
// Action Button Components (Handle Button type unions)
// =============================================================================

interface ActionButtonProps {
  action: EmptyStateAction
  isError: boolean
}

function ActionButton({ action, isError }: ActionButtonProps) {
  const iconElement = action.icon ? (
    <action.icon className="size-4" aria-hidden="true" />
  ) : null

  if (action.variant === 'ghost') {
    return (
      <Button plain onClick={action.onClick}>
        {iconElement}
        {action.label}
      </Button>
    )
  }

  if (action.variant === 'secondary') {
    return (
      <Button outline onClick={action.onClick}>
        {iconElement}
        {action.label}
      </Button>
    )
  }

  return (
    <Button color={isError ? 'red' : 'blue'} onClick={action.onClick}>
      {iconElement}
      {action.label}
    </Button>
  )
}

interface SecondaryActionButtonProps {
  action: EmptyStateAction
}

function SecondaryActionButton({ action }: SecondaryActionButtonProps) {
  const iconElement = action.icon ? (
    <action.icon className="size-4" aria-hidden="true" />
  ) : null

  if (action.variant === 'ghost') {
    return (
      <Button plain onClick={action.onClick}>
        {iconElement}
        {action.label}
      </Button>
    )
  }

  return (
    <Button outline onClick={action.onClick}>
      {iconElement}
      {action.label}
    </Button>
  )
}

// =============================================================================
// Empty State Component
// =============================================================================

/**
 * Empty State molecule component for displaying empty/no-data scenarios
 *
 * Per design-system-impl Appendix D:
 * - New install scenarios
 * - No data states
 * - Action-oriented messaging
 *
 * The Empty State component provides consistent, helpful messaging
 * when there's no content to display. It supports predefined variants
 * for common sxtnt scenarios and customization for specific needs.
 *
 * @example
 * ```tsx
 * // Predefined variant
 * <EmptyState
 *   variant="no-issues"
 *   primaryAction={{
 *     label: 'Connect Repository',
 *     onClick: () => openConnectModal(),
 *     icon: PlusIcon,
 *   }}
 * />
 *
 * // Custom content
 * <EmptyState
 *   variant="custom"
 *   icon={FolderIcon}
 *   title="No themes assigned"
 *   description="This issue hasn't been assigned to any themes yet."
 *   primaryAction={{
 *     label: 'Add to Theme',
 *     onClick: () => openThemeSelector(),
 *   }}
 * />
 * ```
 */
export function EmptyState({
  variant = 'no-data',
  size = 'md',
  title: customTitle,
  description: customDescription,
  icon: CustomIcon,
  primaryAction,
  secondaryAction,
  showIcon = true,
  className,
  children,
}: EmptyStateProps) {
  const config = variant !== 'custom' ? variantDefaults[variant] : null
  const sizes = sizeConfig[size]

  const title = customTitle ?? config?.title ?? 'No content'
  const description = customDescription ?? config?.description ?? ''
  const Icon = CustomIcon ?? config?.icon ?? InboxIcon

  const isError = variant === 'error' || variant === 'offline'
  const isSyncing = variant === 'first-sync'

  return (
    <div
      className={clsx(
        'flex flex-col items-center justify-center text-center',
        sizes.padding,
        className
      )}
      role="status"
      aria-label={title}
    >
      {/* Icon */}
      {showIcon && (
        <div
          className={clsx(
            'mb-4 flex items-center justify-center rounded-full',
            sizes.iconContainerSize,
            isError
              ? 'bg-red-100 dark:bg-red-900/20'
              : 'bg-zinc-100 dark:bg-zinc-800'
          )}
        >
          <Icon
            className={clsx(
              sizes.iconSize,
              isError
                ? 'text-red-500 dark:text-red-400'
                : 'text-zinc-400 dark:text-zinc-500',
              isSyncing && 'animate-spin'
            )}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Content */}
      <div className={clsx('flex flex-col items-center', sizes.gap)}>
        <h3
          className={clsx(
            sizes.titleSize,
            isError
              ? 'text-red-900 dark:text-red-100'
              : 'text-zinc-900 dark:text-zinc-100'
          )}
        >
          {title}
        </h3>

        {description && (
          <p
            className={clsx(
              sizes.descriptionSize,
              'max-w-sm',
              'text-zinc-500 dark:text-zinc-400'
            )}
          >
            {description}
          </p>
        )}

        {/* Custom children */}
        {children}

        {/* Actions */}
        {(primaryAction || secondaryAction) && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {primaryAction && (
              <ActionButton action={primaryAction} isError={isError} />
            )}
            {secondaryAction && (
              <SecondaryActionButton action={secondaryAction} />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// =============================================================================
// Specialized Empty State Components for sxtnt
// =============================================================================

export interface TriageEmptyProps {
  /** Whether syncing is in progress */
  isSyncing?: boolean
  /** Callback to start a manual sync */
  onSync?: () => void
  /** Callback to view all issues */
  onViewAllIssues?: () => void
}

/**
 * Empty state for the triage queue when all issues have been processed
 */
export function TriageEmpty({ isSyncing, onSync, onViewAllIssues }: TriageEmptyProps) {
  if (isSyncing) {
    return (
      <EmptyState
        variant="first-sync"
        size="lg"
        primaryAction={
          onViewAllIssues
            ? {
                label: 'View All Issues',
                onClick: onViewAllIssues,
                variant: 'secondary',
              }
            : undefined
        }
      />
    )
  }

  return (
    <EmptyState
      variant="no-issues"
      size="lg"
      primaryAction={
        onSync
          ? {
              label: 'Sync Now',
              onClick: onSync,
              icon: ArrowPathIcon,
            }
          : undefined
      }
      secondaryAction={
        onViewAllIssues
          ? {
              label: 'View All Issues',
              onClick: onViewAllIssues,
              variant: 'ghost',
            }
          : undefined
      }
    />
  )
}

export interface SearchEmptyProps {
  /** The search query that returned no results */
  query?: string
  /** Callback to clear the search */
  onClearSearch?: () => void
  /** Callback to try a different search */
  onNewSearch?: () => void
}

/**
 * Empty state for search results
 */
export function SearchEmpty({ query, onClearSearch, onNewSearch }: SearchEmptyProps) {
  return (
    <EmptyState
      variant="no-results"
      size="md"
      description={
        query
          ? `No results found for "${query}". Try a different search term.`
          : 'No results found. Try adjusting your search criteria.'
      }
      primaryAction={
        onClearSearch
          ? {
              label: 'Clear Search',
              onClick: onClearSearch,
              variant: 'secondary',
            }
          : undefined
      }
      secondaryAction={
        onNewSearch
          ? {
              label: 'Try Different Search',
              onClick: onNewSearch,
              variant: 'ghost',
            }
          : undefined
      }
    />
  )
}

export interface ThemesEmptyProps {
  /** Whether this is a first-time user (no repo connected) */
  isFirstTime?: boolean
  /** Whether the repo has no open issues */
  hasNoOpenIssues?: boolean
  /** Callback to connect a repository */
  onConnectRepo?: () => void
  /** Callback to learn more about themes */
  onLearnMore?: () => void
  /** Callback to view closed issues */
  onViewClosedIssues?: () => void
}

/**
 * Empty state for themes list
 */
export function ThemesEmpty({
  isFirstTime,
  hasNoOpenIssues,
  onConnectRepo,
  onLearnMore,
  onViewClosedIssues,
}: ThemesEmptyProps) {
  // All caught up - no open issues to analyze
  if (hasNoOpenIssues) {
    return (
      <EmptyState
        variant="custom"
        size="lg"
        icon={InboxIcon}
        title="All caught up!"
        description="There are no open issues in this repository. Themes are detected from open issues that need attention."
        secondaryAction={
          onViewClosedIssues
            ? {
                label: 'View Closed Issues',
                onClick: onViewClosedIssues,
                variant: 'secondary',
              }
            : undefined
        }
      />
    )
  }

  return (
    <EmptyState
      variant="no-themes"
      size="lg"
      description={
        isFirstTime
          ? 'Connect a repository to start detecting themes in your issues.'
          : 'Themes will emerge automatically as patterns are detected across your issues.'
      }
      primaryAction={
        isFirstTime && onConnectRepo
          ? {
              label: 'Connect Repository',
              onClick: onConnectRepo,
              icon: LinkIcon,
            }
          : undefined
      }
      secondaryAction={
        onLearnMore
          ? {
              label: 'Learn About Themes',
              onClick: onLearnMore,
              variant: 'ghost',
            }
          : undefined
      }
    />
  )
}

export interface GoalsEmptyProps {
  /** Callback to create a new goal */
  onCreateGoal?: () => void
  /** Callback to learn more about goals */
  onLearnMore?: () => void
}

/**
 * Empty state for roadmap/goals list
 */
export function GoalsEmpty({ onCreateGoal, onLearnMore }: GoalsEmptyProps) {
  return (
    <EmptyState
      variant="no-goals"
      size="lg"
      primaryAction={
        onCreateGoal
          ? {
              label: 'Create Goal',
              onClick: onCreateGoal,
              icon: PlusIcon,
            }
          : undefined
      }
      secondaryAction={
        onLearnMore
          ? {
              label: 'Learn About Goals',
              onClick: onLearnMore,
              variant: 'ghost',
            }
          : undefined
      }
    />
  )
}

export interface DashboardEmptyProps {
  /** Callback to connect a repository */
  onConnectRepo?: () => void
  /** Callback to view demo */
  onViewDemo?: () => void
}

/**
 * Empty state for dashboard when no repositories are connected
 */
export function DashboardEmpty({ onConnectRepo, onViewDemo }: DashboardEmptyProps) {
  return (
    <EmptyState
      variant="custom"
      size="lg"
      icon={FolderPlusIcon}
      title="Welcome to sxtnt"
      description="Connect your GitHub repository to start seeing patterns in your issues."
      primaryAction={
        onConnectRepo
          ? {
              label: 'Connect Repository',
              onClick: onConnectRepo,
              icon: LinkIcon,
            }
          : undefined
      }
      secondaryAction={
        onViewDemo
          ? {
              label: 'View Demo',
              onClick: onViewDemo,
              variant: 'ghost',
            }
          : undefined
      }
    />
  )
}

export interface ActivityEmptyProps {
  /** Time range for which there's no activity */
  timeRange?: string
  /** Callback to adjust time range */
  onAdjustRange?: () => void
}

/**
 * Empty state for activity feed
 */
export function ActivityEmpty({ timeRange, onAdjustRange }: ActivityEmptyProps) {
  return (
    <EmptyState
      variant="no-activity"
      size="sm"
      description={
        timeRange
          ? `No activity in the ${timeRange}. Adjust the time range to see more.`
          : 'Activity will appear here as issues are opened, commented on, and resolved.'
      }
      primaryAction={
        onAdjustRange
          ? {
              label: 'Adjust Time Range',
              onClick: onAdjustRange,
              variant: 'ghost',
            }
          : undefined
      }
    />
  )
}

export interface ErrorEmptyProps {
  /** Error message to display */
  message?: string
  /** Callback to retry the failed action */
  onRetry?: () => void
  /** Callback to go back */
  onGoBack?: () => void
}

/**
 * Empty state for error scenarios
 */
export function ErrorEmpty({ message, onRetry, onGoBack }: ErrorEmptyProps) {
  return (
    <EmptyState
      variant="error"
      size="md"
      description={message ?? 'We encountered an error loading this content. Please try again.'}
      primaryAction={
        onRetry
          ? {
              label: 'Try Again',
              onClick: onRetry,
              icon: ArrowPathIcon,
            }
          : undefined
      }
      secondaryAction={
        onGoBack
          ? {
              label: 'Go Back',
              onClick: onGoBack,
              variant: 'ghost',
            }
          : undefined
      }
    />
  )
}

// =============================================================================
// Empty State Skeleton (Loading Placeholder)
// =============================================================================

export interface EmptyStateSkeletonProps {
  /** Size of the skeleton */
  size?: EmptyStateSize
  /** Whether to show action button skeletons */
  showActions?: boolean
}

/**
 * Skeleton loading state for Empty State
 */
export function EmptyStateSkeleton({ size = 'md', showActions = true }: EmptyStateSkeletonProps) {
  const sizes = sizeConfig[size]

  return (
    <div
      className={clsx(
        'flex animate-pulse flex-col items-center justify-center text-center',
        sizes.padding
      )}
      aria-busy="true"
      aria-label="Loading empty state"
    >
      {/* Icon skeleton */}
      <div
        className={clsx(
          'mb-4 rounded-full bg-zinc-200 dark:bg-zinc-700',
          sizes.iconContainerSize
        )}
      />

      {/* Content skeleton */}
      <div className={clsx('flex flex-col items-center', sizes.gap)}>
        {/* Title skeleton */}
        <div
          className={clsx(
            'rounded bg-zinc-200 dark:bg-zinc-700',
            size === 'sm' ? 'h-4 w-32' : size === 'md' ? 'h-5 w-40' : 'h-6 w-48'
          )}
        />

        {/* Description skeleton */}
        <div className="flex flex-col items-center gap-1.5">
          <div
            className={clsx(
              'rounded bg-zinc-200 dark:bg-zinc-700',
              size === 'sm' ? 'h-3 w-48' : 'h-4 w-64'
            )}
          />
          <div
            className={clsx(
              'rounded bg-zinc-200 dark:bg-zinc-700',
              size === 'sm' ? 'h-3 w-32' : 'h-4 w-40'
            )}
          />
        </div>

        {/* Action skeleton */}
        {showActions && (
          <div className="mt-4 flex items-center gap-3">
            <div className="h-9 w-32 rounded-md bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-9 w-24 rounded-md bg-zinc-200 dark:bg-zinc-700" />
          </div>
        )}
      </div>
    </div>
  )
}
