'use client'

import * as React from 'react'
import {
  FolderIcon,
  FlagIcon,
  PlusIcon,
  ChevronRightIcon,
  ArrowTrendingUpIcon,
  ArrowRightIcon,
  MinusIcon,
  ArrowTrendingDownIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { Badge } from '@/src/components/atoms/badge'

// =============================================================================
// Types
// =============================================================================

export type TrendDirection = 'up' | 'stable' | 'down'

export interface ThemeMembership {
  /** Theme identifier */
  id: string
  /** Theme name */
  name: string
  /** Number of issues in this theme */
  issueCount: number
  /** Trend direction (growing, stable, declining) */
  trend?: TrendDirection
}

export interface GoalLink {
  /** Goal identifier */
  id: string
  /** Goal name/title (truncated if too long) */
  name: string
  /** Optional target release/milestone */
  target?: string
  /** Progress percentage (0-100) */
  progress?: number
}

export interface BelongsToPanelProps {
  /** Themes this issue belongs to */
  themes?: ThemeMembership[]
  /** Goals this issue is linked to */
  goals?: GoalLink[]
  /** Callback when a theme is clicked */
  onThemeClick?: (themeId: string) => void
  /** Callback when a goal is clicked */
  onGoalClick?: (goalId: string) => void
  /** Callback when "Link to Goal" is clicked */
  onLinkToGoal?: () => void
  /** Callback when "Add to Theme" is clicked (for unthemed issues) */
  onAddToTheme?: () => void
  /** Additional class names */
  className?: string
}

// =============================================================================
// Trend Icon Component
// =============================================================================

interface TrendIconProps {
  trend: TrendDirection
  className?: string
}

function TrendIcon({ trend, className }: TrendIconProps) {
  const baseClasses = clsx('size-3.5 shrink-0', className)

  switch (trend) {
    case 'up':
      return <ArrowTrendingUpIcon className={clsx(baseClasses, 'text-emerald-500')} aria-label="Growing" />
    case 'down':
      return <ArrowTrendingDownIcon className={clsx(baseClasses, 'text-red-500')} aria-label="Declining" />
    case 'stable':
    default:
      return <MinusIcon className={clsx(baseClasses, 'text-zinc-400')} aria-label="Stable" />
  }
}

// =============================================================================
// Theme Item Component
// =============================================================================

interface ThemeItemProps {
  theme: ThemeMembership
  onClick?: (themeId: string) => void
}

function ThemeItem({ theme, onClick }: ThemeItemProps) {
  const content = (
    <div className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-700/50">
      <div className="flex min-w-0 items-center gap-2">
        <FolderIcon className="size-4 shrink-0 text-violet-500 dark:text-violet-400" aria-hidden="true" />
        <span className="truncate text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {theme.name}
        </span>
        {theme.trend && <TrendIcon trend={theme.trend} />}
      </div>
      <Badge color="zinc" className="shrink-0 tabular-nums text-xs">
        {theme.issueCount}
      </Badge>
    </div>
  )

  if (onClick) {
    return (
      <button
        type="button"
        onClick={() => onClick(theme.id)}
        className="w-full text-left"
        aria-label={`Theme: ${theme.name}, ${theme.issueCount} issues${theme.trend ? `, ${theme.trend}` : ''}`}
      >
        {content}
      </button>
    )
  }

  return content
}

// =============================================================================
// Goal Item Component
// =============================================================================

interface GoalItemProps {
  goal: GoalLink
  onClick?: (goalId: string) => void
}

function GoalItem({ goal, onClick }: GoalItemProps) {
  const content = (
    <div className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-700/50">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <FlagIcon className="size-4 shrink-0 text-blue-500 dark:text-blue-400" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {goal.name}
          </span>
          {goal.target && (
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Target: {goal.target}
            </span>
          )}
        </div>
      </div>
      {goal.progress !== undefined && (
        <div className="flex shrink-0 items-center gap-2">
          <div className="h-1.5 w-12 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-600">
            <div
              className="h-full rounded-full bg-blue-500 transition-all"
              style={{ width: `${Math.min(100, Math.max(0, goal.progress))}%` }}
              role="progressbar"
              aria-valuenow={goal.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${goal.progress}% complete`}
            />
          </div>
          <span className="min-w-[2.5rem] text-right text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
            {goal.progress}%
          </span>
        </div>
      )}
    </div>
  )

  if (onClick) {
    return (
      <button
        type="button"
        onClick={() => onClick(goal.id)}
        className="w-full text-left"
        aria-label={`Goal: ${goal.name}${goal.target ? `, Target: ${goal.target}` : ''}${goal.progress !== undefined ? `, ${goal.progress}% complete` : ''}`}
      >
        {content}
      </button>
    )
  }

  return content
}

// =============================================================================
// Empty State Components
// =============================================================================

interface EmptyThemesProps {
  onAddToTheme?: () => void
}

function EmptyThemes({ onAddToTheme }: EmptyThemesProps) {
  return (
    <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-zinc-500 dark:text-zinc-400">
      <FolderIcon className="size-4 shrink-0 text-zinc-400" aria-hidden="true" />
      <span className="italic">No theme assigned</span>
      {onAddToTheme && (
        <button
          type="button"
          onClick={onAddToTheme}
          className="ml-auto inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
        >
          <PlusIcon className="size-3.5" aria-hidden="true" />
          Add
        </button>
      )}
    </div>
  )
}

interface EmptyGoalsProps {
  onLinkToGoal?: () => void
}

function EmptyGoals({ onLinkToGoal }: EmptyGoalsProps) {
  return (
    <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-zinc-500 dark:text-zinc-400">
      <FlagIcon className="size-4 shrink-0 text-zinc-400" aria-hidden="true" />
      <span className="italic">Not linked to any goal</span>
      {onLinkToGoal && (
        <button
          type="button"
          onClick={onLinkToGoal}
          className="ml-auto inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
        >
          <PlusIcon className="size-3.5" aria-hidden="true" />
          Link
        </button>
      )}
    </div>
  )
}

// =============================================================================
// Belongs To Panel Component
// =============================================================================

/**
 * Belongs To Panel molecule component for displaying issue context
 *
 * Per screen-mockups-sxtnt.md §3.1 (Issue Detail Page - BELONGS TO section)
 * and wireframes WF-3 (CONTEXT panel with Theme Membership and Roadmap Goals):
 * - Shows theme(s) the issue belongs to with issue count and trend
 * - Shows linked goal(s) with progress and target release
 * - Provides actions to add to theme or link to goal when empty
 *
 * The Belongs To Panel shows the organizational context for an issue,
 * connecting it to themes (emergent patterns) and goals (roadmap items).
 *
 * @example
 * ```tsx
 * <BelongsToPanel
 *   themes={[
 *     { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
 *     { id: 'auth', name: 'Authentication', issueCount: 12, trend: 'stable' },
 *   ]}
 *   goals={[
 *     { id: 'v21', name: 'v2.1 Performance', target: 'Q1 2025', progress: 40 },
 *   ]}
 *   onThemeClick={(id) => console.log('Theme clicked:', id)}
 *   onGoalClick={(id) => console.log('Goal clicked:', id)}
 *   onLinkToGoal={() => console.log('Link to goal')}
 * />
 * ```
 */
export function BelongsToPanel({
  themes = [],
  goals = [],
  onThemeClick,
  onGoalClick,
  onLinkToGoal,
  onAddToTheme,
  className,
}: BelongsToPanelProps) {
  const hasThemes = themes.length > 0
  const hasGoals = goals.length > 0

  return (
    <div
      className={clsx(
        'rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800',
        className
      )}
    >
      {/* Header */}
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        Belongs To
      </h3>

      {/* Theme Membership Section */}
      <div className="mb-4">
        <h4 className="mb-2 flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">
          <span>Theme Membership</span>
        </h4>
        <div className="-mx-2 space-y-0.5">
          {hasThemes ? (
            themes.map((theme) => (
              <ThemeItem key={theme.id} theme={theme} onClick={onThemeClick} />
            ))
          ) : (
            <EmptyThemes onAddToTheme={onAddToTheme} />
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="mb-4 border-t border-zinc-100 dark:border-zinc-700" />

      {/* Roadmap Goals Section */}
      <div>
        <h4 className="mb-2 flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">
          <span>Roadmap Goals</span>
        </h4>
        <div className="-mx-2 space-y-0.5">
          {hasGoals ? (
            goals.map((goal) => (
              <GoalItem key={goal.id} goal={goal} onClick={onGoalClick} />
            ))
          ) : (
            <EmptyGoals onLinkToGoal={onLinkToGoal} />
          )}
        </div>
      </div>
    </div>
  )
}

// =============================================================================
// Compact Variant (for Triage View sidebar)
// =============================================================================

export interface BelongsToCompactProps {
  /** Primary theme name (if any) */
  themeName?: string
  /** Number of themes (if more than one) */
  themeCount?: number
  /** Primary goal name (if any) */
  goalName?: string
  /** Number of goals (if more than one) */
  goalCount?: number
  /** Callback when clicked */
  onClick?: () => void
  /** Additional class names */
  className?: string
}

/**
 * Compact version of Belongs To Panel for triage view
 *
 * Shows: Theme: Performance (+1) • Goal: v2.1 Performance
 */
export function BelongsToCompact({
  themeName,
  themeCount = 1,
  goalName,
  goalCount = 1,
  onClick,
  className,
}: BelongsToCompactProps) {
  const hasTheme = !!themeName
  const hasGoal = !!goalName
  const isEmpty = !hasTheme && !hasGoal

  const content = (
    <div className={clsx('flex flex-wrap items-center gap-x-3 gap-y-1', className)}>
      {/* Theme */}
      <div className="flex items-center gap-1.5">
        <FolderIcon
          className={clsx(
            'size-4',
            hasTheme ? 'text-violet-500 dark:text-violet-400' : 'text-zinc-400 dark:text-zinc-500'
          )}
          aria-hidden="true"
        />
        {hasTheme ? (
          <span className="text-sm text-zinc-700 dark:text-zinc-300">
            <span className="font-medium">{themeName}</span>
            {themeCount > 1 && (
              <span className="text-zinc-500 dark:text-zinc-400"> (+{themeCount - 1})</span>
            )}
          </span>
        ) : (
          <span className="text-sm italic text-zinc-500 dark:text-zinc-400">No theme</span>
        )}
      </div>

      {/* Separator */}
      <span className="text-zinc-300 dark:text-zinc-600" aria-hidden="true">•</span>

      {/* Goal */}
      <div className="flex items-center gap-1.5">
        <FlagIcon
          className={clsx(
            'size-4',
            hasGoal ? 'text-blue-500 dark:text-blue-400' : 'text-zinc-400 dark:text-zinc-500'
          )}
          aria-hidden="true"
        />
        {hasGoal ? (
          <span className="text-sm text-zinc-700 dark:text-zinc-300">
            <span className="font-medium">{goalName}</span>
            {goalCount > 1 && (
              <span className="text-zinc-500 dark:text-zinc-400"> (+{goalCount - 1})</span>
            )}
          </span>
        ) : (
          <span className="text-sm italic text-zinc-500 dark:text-zinc-400">No goal</span>
        )}
      </div>
    </div>
  )

  if (onClick) {
    const label = [
      hasTheme ? `Theme: ${themeName}${themeCount > 1 ? ` and ${themeCount - 1} more` : ''}` : 'No theme',
      hasGoal ? `Goal: ${goalName}${goalCount > 1 ? ` and ${goalCount - 1} more` : ''}` : 'No goal',
    ].join(', ')

    return (
      <button
        type="button"
        onClick={onClick}
        className="w-full text-left hover:opacity-80"
        aria-label={label}
      >
        {content}
      </button>
    )
  }

  return content
}

// =============================================================================
// Belongs To Panel Skeleton (Loading State)
// =============================================================================

export interface BelongsToPanelSkeletonProps {
  /** Whether to show compact variant */
  compact?: boolean
  /** Number of skeleton theme rows */
  themeRows?: number
  /** Number of skeleton goal rows */
  goalRows?: number
}

/**
 * Skeleton loading state for Belongs To Panel
 */
export function BelongsToPanelSkeleton({
  compact = false,
  themeRows = 1,
  goalRows = 1,
}: BelongsToPanelSkeletonProps) {
  if (compact) {
    return (
      <div
        className="flex animate-pulse items-center gap-3"
        aria-busy="true"
        aria-label="Loading belongs to information"
      >
        {/* Theme skeleton */}
        <div className="flex items-center gap-1.5">
          <div className="size-4 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-4 w-20 rounded bg-zinc-200 dark:bg-zinc-700" />
        </div>
        <div className="size-1 rounded-full bg-zinc-200 dark:bg-zinc-700" />
        {/* Goal skeleton */}
        <div className="flex items-center gap-1.5">
          <div className="size-4 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
        </div>
      </div>
    )
  }

  return (
    <div
      className="animate-pulse rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
      aria-busy="true"
      aria-label="Loading belongs to panel"
    >
      {/* Header skeleton */}
      <div className="mb-3 h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />

      {/* Theme Membership section */}
      <div className="mb-4">
        <div className="mb-2 h-3 w-28 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="space-y-2">
          {Array.from({ length: themeRows }).map((_, index) => (
            <div key={`theme-${index}`} className="flex items-center justify-between px-2 py-1.5">
              <div className="flex items-center gap-2">
                <div className="size-4 rounded bg-zinc-200 dark:bg-zinc-700" />
                <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
              </div>
              <div className="h-5 w-8 rounded-full bg-zinc-200 dark:bg-zinc-700" />
            </div>
          ))}
        </div>
      </div>

      {/* Divider skeleton */}
      <div className="mb-4 h-px bg-zinc-100 dark:bg-zinc-700" />

      {/* Roadmap Goals section */}
      <div>
        <div className="mb-2 h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="space-y-2">
          {Array.from({ length: goalRows }).map((_, index) => (
            <div key={`goal-${index}`} className="flex items-center justify-between px-2 py-1.5">
              <div className="flex items-center gap-2">
                <div className="size-4 rounded bg-zinc-200 dark:bg-zinc-700" />
                <div className="h-4 w-32 rounded bg-zinc-200 dark:bg-zinc-700" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-12 rounded-full bg-zinc-200 dark:bg-zinc-700" />
                <div className="h-4 w-8 rounded bg-zinc-200 dark:bg-zinc-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
