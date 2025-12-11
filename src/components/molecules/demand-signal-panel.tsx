'use client'

import * as React from 'react'
import {
  HandThumbUpIcon,
  ChatBubbleLeftIcon,
  BuildingOffice2Icon,
  AtSymbolIcon,
  QuestionMarkCircleIcon,
  FireIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { Badge } from '@/src/components/atoms/badge'

// =============================================================================
// Types
// =============================================================================

export type DemandLevel = 'high' | 'medium' | 'low'

export interface DemandSignalPanelProps {
  /** Overall demand level */
  level: DemandLevel
  /** Number of reactions (thumbs up, etc.) */
  reactions: number
  /** Number of comments */
  comments: number
  /** Whether the issue is from an enterprise customer */
  isEnterprise: boolean
  /** Number of issue mentions/cross-references */
  mentions: number
  /** Callback when "Why?" is clicked to explain the demand level */
  onExplainClick?: () => void
  /** Additional class names */
  className?: string
}

// =============================================================================
// Demand Level Badge Component
// =============================================================================

interface DemandLevelBadgeProps {
  level: DemandLevel
  showIcon?: boolean
}

function DemandLevelBadge({ level, showIcon = true }: DemandLevelBadgeProps) {
  const config = {
    high: {
      color: 'red' as const,
      label: 'HIGH',
    },
    medium: {
      color: 'yellow' as const,
      label: 'MEDIUM',
    },
    low: {
      color: 'green' as const,
      label: 'LOW',
    },
  }

  const { color, label } = config[level]

  return (
    <Badge color={color} className="inline-flex items-center gap-1">
      {label}
      {showIcon && level === 'high' && (
        <FireIcon className="size-3.5" aria-hidden="true" />
      )}
    </Badge>
  )
}

// =============================================================================
// Signal Row Component
// =============================================================================

interface SignalRowProps {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  label: string
  value: string | React.ReactNode
  highlight?: boolean
}

function SignalRow({ icon: Icon, label, value, highlight = false }: SignalRowProps) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        <span>{label}:</span>
      </div>
      <span
        className={clsx(
          'text-sm tabular-nums',
          highlight
            ? 'font-medium text-zinc-900 dark:text-zinc-100'
            : 'text-zinc-700 dark:text-zinc-300'
        )}
      >
        {value}
      </span>
    </div>
  )
}

// =============================================================================
// Demand Signal Panel Component
// =============================================================================

/**
 * Demand Signal Panel molecule component for displaying engagement metrics
 *
 * Per screen-mockups-sxtnt.md §3.1 (Issue Detail Page):
 * - Shows overall demand level (HIGH/MEDIUM/LOW)
 * - Displays engagement breakdown: reactions, comments, enterprise status, mentions
 * - "Why HIGH?" explanation trigger
 *
 * The demand signal aggregates user engagement indicators to help prioritize
 * issues based on community interest and business importance.
 *
 * @example
 * ```tsx
 * <DemandSignalPanel
 *   level="high"
 *   reactions={47}
 *   comments={12}
 *   isEnterprise={true}
 *   mentions={3}
 *   onExplainClick={() => console.log('Explain clicked')}
 * />
 * ```
 */
export function DemandSignalPanel({
  level,
  reactions,
  comments,
  isEnterprise,
  mentions,
  onExplainClick,
  className,
}: DemandSignalPanelProps) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800',
        className
      )}
    >
      {/* Header */}
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        Demand Signal
      </h3>

      {/* Overall Level */}
      <div className="mb-4 flex items-center gap-2">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Overall:</span>
        <DemandLevelBadge level={level} />
      </div>

      {/* Signal Breakdown */}
      <div className="space-y-0.5 border-t border-zinc-200 pt-3 dark:border-zinc-700">
        <SignalRow
          icon={HandThumbUpIcon}
          label="Reactions"
          value={
            <span className="inline-flex items-center gap-1">
              {reactions.toLocaleString()}
              <span className="text-zinc-400 dark:text-zinc-500" aria-label="thumbs up">
                👍
              </span>
            </span>
          }
          highlight={reactions >= 20}
        />
        <SignalRow
          icon={ChatBubbleLeftIcon}
          label="Comments"
          value={
            <span className="inline-flex items-center gap-1">
              {comments.toLocaleString()}
              <span className="text-zinc-400 dark:text-zinc-500" aria-label="comments">
                💬
              </span>
            </span>
          }
          highlight={comments >= 10}
        />
        <SignalRow
          icon={BuildingOffice2Icon}
          label="Enterprise"
          value={
            isEnterprise ? (
              <span className="inline-flex items-center gap-1 text-green-600 dark:text-green-400">
                Yes <span aria-label="verified">✓</span>
              </span>
            ) : (
              <span className="text-zinc-500 dark:text-zinc-400">No</span>
            )
          }
          highlight={isEnterprise}
        />
        <SignalRow
          icon={AtSymbolIcon}
          label="Mentions"
          value={`${mentions} issue${mentions !== 1 ? 's' : ''}`}
          highlight={mentions >= 3}
        />
      </div>

      {/* Why Link */}
      {onExplainClick && (
        <div className="mt-4 border-t border-zinc-200 pt-3 dark:border-zinc-700">
          <button
            type="button"
            onClick={onExplainClick}
            className="inline-flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
          >
            <QuestionMarkCircleIcon className="size-4" aria-hidden="true" />
            Why {level.charAt(0).toUpperCase() + level.slice(1)}?
          </button>
        </div>
      )}
    </div>
  )
}

// =============================================================================
// Compact Variant (for Triage View sidebar)
// =============================================================================

export interface DemandSignalCompactProps {
  /** Overall demand level */
  level: DemandLevel
  /** Number of reactions */
  reactions: number
  /** Number of comments */
  comments: number
  /** Whether the issue is from an enterprise customer */
  isEnterprise?: boolean
  /** Callback when clicked to show details */
  onClick?: () => void
  /** Additional class names */
  className?: string
}

/**
 * Compact version of Demand Signal for triage view
 *
 * Shows: Demand: HIGH 🔥 (47 👍 12 💬)
 */
export function DemandSignalCompact({
  level,
  reactions,
  comments,
  isEnterprise = false,
  onClick,
  className,
}: DemandSignalCompactProps) {
  const content = (
    <div className={clsx('flex flex-wrap items-center gap-2', className)}>
      <span className="text-sm text-zinc-500 dark:text-zinc-400">Demand:</span>
      <DemandLevelBadge level={level} />
      <span className="text-sm tabular-nums text-zinc-600 dark:text-zinc-300">
        ({reactions} 👍 {comments} 💬)
      </span>
      {isEnterprise && (
        <Badge color="purple" className="text-xs">
          Enterprise
        </Badge>
      )}
    </div>
  )

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-left hover:opacity-80"
        aria-label={`Demand signal: ${level}, ${reactions} reactions, ${comments} comments${isEnterprise ? ', enterprise customer' : ''}`}
      >
        {content}
      </button>
    )
  }

  return content
}

// =============================================================================
// Demand Signal Panel Skeleton (Loading State)
// =============================================================================

export interface DemandSignalPanelSkeletonProps {
  /** Whether to show compact variant */
  compact?: boolean
}

/**
 * Skeleton loading state for Demand Signal Panel
 */
export function DemandSignalPanelSkeleton({
  compact = false,
}: DemandSignalPanelSkeletonProps) {
  if (compact) {
    return (
      <div
        className="flex animate-pulse items-center gap-2"
        aria-busy="true"
        aria-label="Loading demand signal"
      >
        <div className="h-4 w-14 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-5 w-16 rounded-full bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-4 w-20 rounded bg-zinc-200 dark:bg-zinc-700" />
      </div>
    )
  }

  return (
    <div
      className="animate-pulse rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
      aria-busy="true"
      aria-label="Loading demand signal panel"
    >
      {/* Header skeleton */}
      <div className="mb-3 h-4 w-28 rounded bg-zinc-200 dark:bg-zinc-700" />

      {/* Overall level skeleton */}
      <div className="mb-4 flex items-center gap-2">
        <div className="h-4 w-14 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-5 w-16 rounded-full bg-zinc-200 dark:bg-zinc-700" />
      </div>

      {/* Signal rows skeleton */}
      <div className="space-y-2 border-t border-zinc-200 pt-3 dark:border-zinc-700">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex items-center justify-between py-1.5">
            <div className="flex items-center gap-2">
              <div className="size-4 rounded bg-zinc-200 dark:bg-zinc-700" />
              <div className="h-4 w-20 rounded bg-zinc-200 dark:bg-zinc-700" />
            </div>
            <div className="h-4 w-12 rounded bg-zinc-200 dark:bg-zinc-700" />
          </div>
        ))}
      </div>

      {/* Why link skeleton */}
      <div className="mt-4 border-t border-zinc-200 pt-3 dark:border-zinc-700">
        <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
      </div>
    </div>
  )
}

// =============================================================================
// Utility: Calculate Demand Level
// =============================================================================

export interface DemandSignals {
  reactions: number
  comments: number
  isEnterprise: boolean
  mentions: number
}

/**
 * Calculate demand level based on engagement signals
 *
 * Thresholds (can be adjusted based on repository norms):
 * - HIGH: Enterprise OR (reactions >= 30 AND comments >= 10) OR mentions >= 5
 * - MEDIUM: reactions >= 10 OR comments >= 5 OR mentions >= 2
 * - LOW: Default
 */
export function calculateDemandLevel(signals: DemandSignals): DemandLevel {
  const { reactions, comments, isEnterprise, mentions } = signals

  // Enterprise issues are always high priority
  if (isEnterprise) {
    return 'high'
  }

  // High engagement thresholds
  if ((reactions >= 30 && comments >= 10) || mentions >= 5) {
    return 'high'
  }

  // Medium engagement thresholds
  if (reactions >= 10 || comments >= 5 || mentions >= 2) {
    return 'medium'
  }

  return 'low'
}
