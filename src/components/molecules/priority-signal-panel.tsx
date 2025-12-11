'use client'

import * as React from 'react'
import {
  ChevronDownIcon,
  QuestionMarkCircleIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { Badge } from '@/src/components/atoms/badge'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '@/src/components/atoms/dropdown'

// =============================================================================
// Types
// =============================================================================

export type PriorityLevel = 'high' | 'medium' | 'low'

export interface PrioritySignal {
  /** Signal category name */
  label: string
  /** Score value (0-10) */
  score: number
  /** Maximum score (default: 10) */
  maxScore?: number
  /** Optional tooltip description */
  description?: string
}

export interface PrioritySignalPanelProps {
  /** Recommended priority level */
  priority: PriorityLevel
  /** Overall priority score (0-100) */
  score: number
  /** Breakdown of individual signals */
  signals: PrioritySignal[]
  /** AI confidence percentage (0-100) */
  confidence?: number
  /** Callback when "Why?" is clicked */
  onExplainClick?: () => void
  /** Callback when priority is overridden */
  onOverride?: (newPriority: PriorityLevel) => void
  /** Additional class names */
  className?: string
}

// =============================================================================
// Signal Bar Component
// =============================================================================

interface SignalBarProps {
  signal: PrioritySignal
  showLabel?: boolean
}

function SignalBar({ signal, showLabel = true }: SignalBarProps) {
  const maxScore = signal.maxScore ?? 10
  const percentage = (signal.score / maxScore) * 100

  // Determine bar color based on score
  const getBarColor = (): string => {
    const ratio = signal.score / maxScore
    if (ratio >= 0.7) return 'bg-green-500 dark:bg-green-400'
    if (ratio >= 0.4) return 'bg-yellow-500 dark:bg-yellow-400'
    return 'bg-red-500 dark:bg-red-400'
  }

  return (
    <div className="flex items-center gap-3">
      {showLabel && (
        <span className="w-28 shrink-0 text-sm text-zinc-600 dark:text-zinc-400">
          {signal.label}
        </span>
      )}
      <div className="flex flex-1 items-center gap-2">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
          <div
            className={clsx('h-full rounded-full transition-all', getBarColor())}
            style={{ width: `${percentage}%` }}
            role="progressbar"
            aria-valuenow={signal.score}
            aria-valuemin={0}
            aria-valuemax={maxScore}
            aria-label={`${signal.label}: ${signal.score} out of ${maxScore}`}
          />
        </div>
        <span className="w-10 shrink-0 text-right text-sm tabular-nums text-zinc-700 dark:text-zinc-300">
          {signal.score}/{maxScore}
        </span>
      </div>
    </div>
  )
}

// =============================================================================
// Priority Badge Component
// =============================================================================

interface PriorityBadgeProps {
  priority: PriorityLevel
  size?: 'sm' | 'md' | 'lg'
}

function PriorityBadge({ priority, size = 'md' }: PriorityBadgeProps) {
  const config = {
    high: {
      color: 'red' as const,
      label: 'High Priority',
    },
    medium: {
      color: 'yellow' as const,
      label: 'Medium Priority',
    },
    low: {
      color: 'green' as const,
      label: 'Low Priority',
    },
  }

  const { color, label } = config[priority]

  return (
    <Badge color={color} className={clsx(size === 'lg' && 'px-3 py-1 text-sm')}>
      {label}
    </Badge>
  )
}

// =============================================================================
// Priority Signal Panel Component
// =============================================================================

/**
 * Priority Signal Panel molecule component for displaying AI-recommended priority
 *
 * Per wireframes WF-3 (Issue Detail Page):
 * - Shows recommended priority level with score
 * - Breakdown bars: Freshness, Engagement, Reporter, Theme Impact
 * - AI confidence percentage
 * - Override priority action
 *
 * @example
 * ```tsx
 * <PrioritySignalPanel
 *   priority="high"
 *   score={78}
 *   signals={[
 *     { label: 'Freshness', score: 8 },
 *     { label: 'Engagement', score: 7 },
 *     { label: 'Reporter', score: 6 },
 *     { label: 'Theme Impact', score: 9 },
 *   ]}
 *   confidence={92}
 *   onExplainClick={() => console.log('Explain clicked')}
 *   onOverride={(newPriority) => console.log('Override:', newPriority)}
 * />
 * ```
 */
export function PrioritySignalPanel({
  priority,
  score,
  signals,
  confidence,
  onExplainClick,
  onOverride,
  className,
}: PrioritySignalPanelProps) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800',
        className
      )}
    >
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Priority Signal
          </h3>
          <div className="flex items-center gap-3">
            <span className="text-sm text-zinc-600 dark:text-zinc-300">
              Recommended:
            </span>
            <PriorityBadge priority={priority} />
          </div>
        </div>
      </div>

      {/* Score Display */}
      <div className="mb-4 flex items-baseline gap-2">
        <span className="text-3xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
          {score}
        </span>
        <span className="text-lg text-zinc-500 dark:text-zinc-400">/100</span>
        {onExplainClick && (
          <button
            type="button"
            onClick={onExplainClick}
            className="ml-2 inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
          >
            <QuestionMarkCircleIcon className="size-4" aria-hidden="true" />
            Why is this {priority.charAt(0).toUpperCase() + priority.slice(1)}?
          </button>
        )}
      </div>

      {/* Signal Breakdown */}
      <div className="mb-4 space-y-3 rounded-md border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-700 dark:bg-zinc-900/50">
        {signals.map((signal) => (
          <SignalBar key={signal.label} signal={signal} />
        ))}
      </div>

      {/* Footer: Confidence & Override */}
      <div className="flex items-center justify-between">
        {confidence !== undefined && (
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            AI Confidence:{' '}
            <span className="font-medium tabular-nums text-zinc-700 dark:text-zinc-300">
              {confidence}%
            </span>
          </span>
        )}

        {onOverride && (
          <Dropdown>
            <DropdownButton
              plain
              className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              Override Priority
              <ChevronDownIcon className="ml-1 size-4" />
            </DropdownButton>
            <DropdownMenu anchor="bottom end">
              <DropdownItem onClick={() => onOverride('high')}>
                <Badge color="red" className="mr-2">
                  High
                </Badge>
                Set as High Priority
              </DropdownItem>
              <DropdownItem onClick={() => onOverride('medium')}>
                <Badge color="yellow" className="mr-2">
                  Medium
                </Badge>
                Set as Medium Priority
              </DropdownItem>
              <DropdownItem onClick={() => onOverride('low')}>
                <Badge color="green" className="mr-2">
                  Low
                </Badge>
                Set as Low Priority
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        )}
      </div>
    </div>
  )
}

// =============================================================================
// Compact Variant (for Triage View sidebar)
// =============================================================================

export interface PrioritySignalCompactProps {
  /** Recommended priority level */
  priority: PriorityLevel
  /** Overall priority score (0-100) */
  score: number
  /** Callback when "Why?" is clicked */
  onExplainClick?: () => void
  /** Callback when priority is overridden */
  onOverride?: (newPriority: PriorityLevel) => void
  /** Additional class names */
  className?: string
}

/**
 * Compact version of Priority Signal for triage view
 *
 * Per wireframes WF-2:
 * - Priority: HIGH (78) [Why?] [Override ▾]
 */
export function PrioritySignalCompact({
  priority,
  score,
  onExplainClick,
  onOverride,
  className,
}: PrioritySignalCompactProps) {
  return (
    <div className={clsx('flex items-center gap-3', className)}>
      <span className="text-sm text-zinc-500 dark:text-zinc-400">Priority:</span>
      <PriorityBadge priority={priority} size="sm" />
      <span className="text-sm font-medium tabular-nums text-zinc-700 dark:text-zinc-300">
        ({score})
      </span>

      {onExplainClick && (
        <button
          type="button"
          onClick={onExplainClick}
          className="text-sm text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
        >
          [Why?]
        </button>
      )}

      {onOverride && (
        <Dropdown>
          <DropdownButton
            plain
            className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            [Override ▾]
          </DropdownButton>
          <DropdownMenu anchor="bottom end">
            <DropdownItem onClick={() => onOverride('high')}>
              <Badge color="red" className="mr-2">
                High
              </Badge>
              Set as High Priority
            </DropdownItem>
            <DropdownItem onClick={() => onOverride('medium')}>
              <Badge color="yellow" className="mr-2">
                Medium
              </Badge>
              Set as Medium Priority
            </DropdownItem>
            <DropdownItem onClick={() => onOverride('low')}>
              <Badge color="green" className="mr-2">
                Low
              </Badge>
              Set as Low Priority
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      )}
    </div>
  )
}

// =============================================================================
// Priority Signal Panel Skeleton (Loading State)
// =============================================================================

export interface PrioritySignalPanelSkeletonProps {
  /** Number of signal bars to show */
  signalCount?: number
  /** Whether to show compact variant */
  compact?: boolean
}

/**
 * Skeleton loading state for Priority Signal Panel
 */
export function PrioritySignalPanelSkeleton({
  signalCount = 4,
  compact = false,
}: PrioritySignalPanelSkeletonProps) {
  if (compact) {
    return (
      <div
        className="flex animate-pulse items-center gap-3"
        aria-busy="true"
        aria-label="Loading priority signal"
      >
        <div className="h-4 w-14 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-5 w-20 rounded-full bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-4 w-8 rounded bg-zinc-200 dark:bg-zinc-700" />
      </div>
    )
  }

  return (
    <div
      className="animate-pulse rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
      aria-busy="true"
      aria-label="Loading priority signal panel"
    >
      {/* Header skeleton */}
      <div className="mb-4 space-y-2">
        <div className="h-4 w-28 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="flex items-center gap-3">
          <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-5 w-24 rounded-full bg-zinc-200 dark:bg-zinc-700" />
        </div>
      </div>

      {/* Score skeleton */}
      <div className="mb-4 flex items-baseline gap-2">
        <div className="h-9 w-14 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-5 w-10 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="ml-2 h-4 w-32 rounded bg-zinc-200 dark:bg-zinc-700" />
      </div>

      {/* Signal bars skeleton */}
      <div className="mb-4 space-y-3 rounded-md border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-700 dark:bg-zinc-900/50">
        {Array.from({ length: signalCount }).map((_, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="h-4 w-28 shrink-0 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-2 flex-1 rounded-full bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-4 w-10 shrink-0 rounded bg-zinc-200 dark:bg-zinc-700" />
          </div>
        ))}
      </div>

      {/* Footer skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-4 w-28 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
      </div>
    </div>
  )
}
