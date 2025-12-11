'use client'

import * as React from 'react'
import {
  LinkIcon,
  ArrowTopRightOnSquareIcon,
  DocumentDuplicateIcon,
  EyeIcon,
  ChevronRightIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { Badge } from '@/src/components/atoms/badge'

// =============================================================================
// Types
// =============================================================================

export type IssueStatus = 'open' | 'closed'

export interface RelatedIssue {
  /** Issue number (e.g., 1234) */
  number: number
  /** Issue title (may be truncated for display) */
  title: string
  /** Match percentage (0-100) */
  matchPercentage: number
  /** Issue status */
  status: IssueStatus
  /** Number of days old (for context) */
  daysOld?: number
  /** Reaction count (thumbs up, etc.) */
  reactions?: number
}

export interface RelatedIssuesPanelProps {
  /** List of related issues */
  issues: RelatedIssue[]
  /** Maximum number of issues to display before "See all" */
  maxDisplay?: number
  /** Callback when Compare is clicked */
  onCompare?: (issueNumber: number) => void
  /** Callback when Merge as Duplicate is clicked */
  onMergeDuplicate?: (issueNumber: number) => void
  /** Callback when View Resolution is clicked */
  onViewResolution?: (issueNumber: number) => void
  /** Callback when issue is clicked to navigate */
  onIssueClick?: (issueNumber: number) => void
  /** Callback when "See all related" is clicked */
  onSeeAllClick?: () => void
  /** Additional class names */
  className?: string
}

// =============================================================================
// Match Percentage Badge Component
// =============================================================================

interface MatchBadgeProps {
  percentage: number
}

function MatchBadge({ percentage }: MatchBadgeProps) {
  // Color coding based on match strength
  const color =
    percentage >= 80 ? 'green' : percentage >= 60 ? 'yellow' : percentage >= 40 ? 'zinc' : 'zinc'

  return (
    <Badge color={color} className="shrink-0 tabular-nums">
      {percentage}%
    </Badge>
  )
}

// =============================================================================
// Status Badge Component
// =============================================================================

interface StatusBadgeProps {
  status: IssueStatus
}

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge color={status === 'open' ? 'blue' : 'purple'} className="text-xs">
      {status === 'open' ? 'OPEN' : 'CLOSED'}
    </Badge>
  )
}

// =============================================================================
// Related Issue Row Component
// =============================================================================

interface RelatedIssueRowProps {
  issue: RelatedIssue
  onCompare?: (issueNumber: number) => void
  onMergeDuplicate?: (issueNumber: number) => void
  onViewResolution?: (issueNumber: number) => void
  onIssueClick?: (issueNumber: number) => void
}

function RelatedIssueRow({
  issue,
  onCompare,
  onMergeDuplicate,
  onViewResolution,
  onIssueClick,
}: RelatedIssueRowProps) {
  const { number, title, matchPercentage, status, daysOld, reactions } = issue

  return (
    <div className="border-b border-zinc-100 py-3 last:border-b-0 dark:border-zinc-700">
      {/* Header: Issue number, match %, and status */}
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onIssueClick?.(number)}
            className="font-mono text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
          >
            #{number}
          </button>
          <MatchBadge percentage={matchPercentage} />
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Title */}
      <p className="mb-2 line-clamp-2 text-sm text-zinc-700 dark:text-zinc-300">{title}</p>

      {/* Metadata */}
      {(daysOld !== undefined || reactions !== undefined) && (
        <div className="mb-2 flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          {daysOld !== undefined && (
            <span>
              {daysOld === 0 ? 'Today' : daysOld === 1 ? '1 day ago' : `${daysOld} days ago`}
            </span>
          )}
          {reactions !== undefined && reactions > 0 && (
            <span className="inline-flex items-center gap-1">
              {reactions} <span aria-label="reactions">👍</span>
            </span>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2">
        {onCompare && (
          <button
            type="button"
            onClick={() => onCompare(number)}
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
          >
            <EyeIcon className="size-3.5" aria-hidden="true" />
            Compare
          </button>
        )}
        {status === 'open' && onMergeDuplicate && (
          <button
            type="button"
            onClick={() => onMergeDuplicate(number)}
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
          >
            <DocumentDuplicateIcon className="size-3.5" aria-hidden="true" />
            Merge as Duplicate
          </button>
        )}
        {status === 'closed' && onViewResolution && (
          <button
            type="button"
            onClick={() => onViewResolution(number)}
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-green-600 hover:bg-green-50 hover:text-green-700 dark:text-green-400 dark:hover:bg-green-900/20 dark:hover:text-green-300"
          >
            <ArrowTopRightOnSquareIcon className="size-3.5" aria-hidden="true" />
            View Resolution
          </button>
        )}
      </div>
    </div>
  )
}

// =============================================================================
// Related Issues Panel Component
// =============================================================================

/**
 * Related Issues Panel molecule component for displaying similar issues
 *
 * Per screen-mockups-sxtnt.md §3.1 (Issue Detail Page - Related Issues section)
 * and wireframes WF-3:
 * - Shows similar issues with match percentages
 * - Displays issue number, title, status (OPEN/CLOSED)
 * - Actions: Compare, Merge as Duplicate (open), View Resolution (closed)
 * - "See all related" link for full list
 *
 * The Related Issues Panel helps identify duplicate issues, find existing
 * solutions, and understand patterns across the issue backlog.
 *
 * @example
 * ```tsx
 * <RelatedIssuesPanel
 *   issues={[
 *     { number: 189, title: "Timeout on import...", matchPercentage: 87, status: "open", daysOld: 12, reactions: 34 },
 *     { number: 203, title: "Memory spike when...", matchPercentage: 72, status: "open", daysOld: 45, reactions: 23 },
 *     { number: 156, title: "Slow startup time", matchPercentage: 65, status: "closed", daysOld: 90, reactions: 12 },
 *   ]}
 *   onCompare={(num) => console.log('Compare', num)}
 *   onMergeDuplicate={(num) => console.log('Merge', num)}
 *   onViewResolution={(num) => console.log('View Resolution', num)}
 *   onSeeAllClick={() => console.log('See all')}
 * />
 * ```
 */
export function RelatedIssuesPanel({
  issues,
  maxDisplay = 3,
  onCompare,
  onMergeDuplicate,
  onViewResolution,
  onIssueClick,
  onSeeAllClick,
  className,
}: RelatedIssuesPanelProps) {
  const displayedIssues = issues.slice(0, maxDisplay)
  const hasMore = issues.length > maxDisplay
  const remainingCount = issues.length - maxDisplay

  if (issues.length === 0) {
    return (
      <div
        className={clsx(
          'rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800',
          className
        )}
      >
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Related Issues
        </h3>
        <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <LinkIcon className="size-4" aria-hidden="true" />
          <span>No related issues found</span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={clsx(
        'rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800',
        className
      )}
    >
      {/* Header */}
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        Related Issues ({issues.length})
      </h3>

      {/* Issue List */}
      <div className="divide-y divide-zinc-100 dark:divide-zinc-700">
        {displayedIssues.map((issue) => (
          <RelatedIssueRow
            key={issue.number}
            issue={issue}
            onCompare={onCompare}
            onMergeDuplicate={onMergeDuplicate}
            onViewResolution={onViewResolution}
            onIssueClick={onIssueClick}
          />
        ))}
      </div>

      {/* See All Link */}
      {(hasMore || onSeeAllClick) && (
        <div className="mt-3 border-t border-zinc-200 pt-3 dark:border-zinc-700">
          <button
            type="button"
            onClick={onSeeAllClick}
            className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
          >
            See all related
            {hasMore && ` (${remainingCount} more)`}
            <ChevronRightIcon className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}

// =============================================================================
// Compact Variant (for Triage View sidebar)
// =============================================================================

export interface RelatedIssuesCompactProps {
  /** Total count of related issues */
  count: number
  /** Top match percentage */
  topMatchPercentage?: number
  /** Callback when clicked to show details */
  onClick?: () => void
  /** Additional class names */
  className?: string
}

/**
 * Compact version of Related Issues for triage view
 *
 * Shows: Related: 3 issues (87% top match)
 */
export function RelatedIssuesCompact({
  count,
  topMatchPercentage,
  onClick,
  className,
}: RelatedIssuesCompactProps) {
  const content = (
    <div className={clsx('flex flex-wrap items-center gap-2', className)}>
      <LinkIcon className="size-4 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
      <span className="text-sm text-zinc-500 dark:text-zinc-400">Related:</span>
      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {count} issue{count !== 1 ? 's' : ''}
      </span>
      {topMatchPercentage !== undefined && (
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          ({topMatchPercentage}% top match)
        </span>
      )}
    </div>
  )

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-left hover:opacity-80"
        aria-label={`${count} related issues${topMatchPercentage ? `, top match ${topMatchPercentage}%` : ''}`}
      >
        {content}
      </button>
    )
  }

  return content
}

// =============================================================================
// Related Issues Panel Skeleton (Loading State)
// =============================================================================

export interface RelatedIssuesPanelSkeletonProps {
  /** Whether to show compact variant */
  compact?: boolean
  /** Number of skeleton rows to show */
  rows?: number
}

/**
 * Skeleton loading state for Related Issues Panel
 */
export function RelatedIssuesPanelSkeleton({
  compact = false,
  rows = 3,
}: RelatedIssuesPanelSkeletonProps) {
  if (compact) {
    return (
      <div
        className="flex animate-pulse items-center gap-2"
        aria-busy="true"
        aria-label="Loading related issues"
      >
        <div className="size-4 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-4 w-14 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-4 w-16 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
      </div>
    )
  }

  return (
    <div
      className="animate-pulse rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
      aria-busy="true"
      aria-label="Loading related issues panel"
    >
      {/* Header skeleton */}
      <div className="mb-3 h-4 w-32 rounded bg-zinc-200 dark:bg-zinc-700" />

      {/* Issue rows skeleton */}
      <div className="space-y-4">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="border-b border-zinc-100 pb-3 last:border-b-0 dark:border-zinc-700"
          >
            {/* Header row */}
            <div className="mb-1.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-4 w-12 rounded bg-zinc-200 dark:bg-zinc-700" />
                <div className="h-5 w-10 rounded-full bg-zinc-200 dark:bg-zinc-700" />
              </div>
              <div className="h-5 w-12 rounded-full bg-zinc-200 dark:bg-zinc-700" />
            </div>
            {/* Title */}
            <div className="mb-2 h-4 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="mb-2 h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-700" />
            {/* Actions */}
            <div className="flex gap-2">
              <div className="h-6 w-16 rounded bg-zinc-200 dark:bg-zinc-700" />
              <div className="h-6 w-28 rounded bg-zinc-200 dark:bg-zinc-700" />
            </div>
          </div>
        ))}
      </div>

      {/* See all link skeleton */}
      <div className="mt-3 border-t border-zinc-200 pt-3 dark:border-zinc-700">
        <div className="h-4 w-28 rounded bg-zinc-200 dark:bg-zinc-700" />
      </div>
    </div>
  )
}

// =============================================================================
// Utility: Sort by Match Percentage
// =============================================================================

/**
 * Sort related issues by match percentage (descending)
 */
export function sortByMatchPercentage(issues: RelatedIssue[]): RelatedIssue[] {
  return [...issues].sort((a, b) => b.matchPercentage - a.matchPercentage)
}

/**
 * Filter issues by minimum match percentage
 */
export function filterByMinMatch(issues: RelatedIssue[], minPercentage: number): RelatedIssue[] {
  return issues.filter((issue) => issue.matchPercentage >= minPercentage)
}
