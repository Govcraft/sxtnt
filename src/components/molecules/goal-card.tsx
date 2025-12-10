'use client'

import * as React from 'react'
import { FlagIcon, ArrowsRightLeftIcon, ExclamationTriangleIcon, ChevronRightIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { Badge } from '@/src/components/atoms/badge'
import { GoalProgress } from '@/src/components/atoms/progress'

export type GoalStatus = 'planned' | 'in_progress' | 'completed' | 'deferred'

export interface GoalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Goal title */
  title: string
  /** Goal description */
  description?: string
  /** Current status */
  status: GoalStatus
  /** Number of linked issues */
  linkedIssueCount?: number
  /** Number of linked PRs */
  linkedPRCount?: number
  /** Progress percentage (0-100) */
  progress?: number
  /** Target release version */
  targetRelease?: string
  /** Blocker description (if any) */
  blockerMessage?: string
  /** Whether the card is selected */
  selected?: boolean
  /** Click handler */
  onClick?: () => void
}

const statusConfig: Record<
  GoalStatus,
  {
    label: string
    color: 'blue' | 'green' | 'amber' | 'zinc'
  }
> = {
  planned: { label: 'Planned', color: 'zinc' },
  in_progress: { label: 'In Progress', color: 'blue' },
  completed: { label: 'Completed', color: 'green' },
  deferred: { label: 'Deferred', color: 'amber' },
}

/**
 * Goal Card component using Catalyst primitives
 *
 * Displays roadmap goals with progress and linked items.
 * Composes Catalyst Badge and sxtnt GoalProgress.
 *
 * @example
 * ```tsx
 * <GoalCard
 *   title="Improve Windows Support"
 *   description="Better support for Windows-specific features"
 *   status="in_progress"
 *   linkedIssueCount={8}
 *   linkedPRCount={3}
 *   progress={40}
 *   targetRelease="v2.0"
 *   blockerMessage="Waiting on upstream dependency update"
 * />
 * ```
 */
export function GoalCard({
  className,
  title,
  description,
  status,
  linkedIssueCount = 0,
  linkedPRCount = 0,
  progress = 0,
  targetRelease,
  blockerMessage,
  selected = false,
  onClick,
  ...props
}: GoalCardProps) {
  const isClickable = !!onClick
  const statusInfo = statusConfig[status]

  return (
    <div
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onClick?.()
        }
      }}
      className={clsx(
        // Base styles
        'relative rounded-lg p-4',
        'bg-white ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10',
        'shadow-sm',
        'transition-all duration-150 ease-out',
        // Hover state
        isClickable && 'cursor-pointer hover:-translate-y-0.5 hover:bg-zinc-50 hover:shadow dark:hover:bg-zinc-800/50',
        // Selected state
        selected && 'border-l-4 border-l-blue-500 bg-blue-50 dark:bg-blue-950/20',
        // Reduced motion
        'motion-reduce:transform-none motion-reduce:transition-none',
        className
      )}
      aria-selected={selected}
      {...props}
    >
      {/* Header: Title and status */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-2">
          <FlagIcon className="mt-0.5 size-5 shrink-0 text-blue-500" />
          <h3 className="text-base font-semibold leading-tight text-zinc-900 dark:text-white">
            {title}
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Badge color={statusInfo.color}>{statusInfo.label}</Badge>
          {isClickable && <ChevronRightIcon className="size-4 text-zinc-400" />}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3">
        <GoalProgress value={progress} size="md" showLabel />
      </div>

      {/* Metadata row: linked items, target release */}
      <div className="mt-3 flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
        {linkedIssueCount > 0 && (
          <span>
            {linkedIssueCount} linked {linkedIssueCount === 1 ? 'issue' : 'issues'}
          </span>
        )}
        {linkedPRCount > 0 && (
          <span className="flex items-center gap-1">
            <ArrowsRightLeftIcon className="size-4" />
            {linkedPRCount} {linkedPRCount === 1 ? 'PR' : 'PRs'}
          </span>
        )}
        {targetRelease && (
          <>
            <span className="text-zinc-300 dark:text-zinc-600" aria-hidden="true">
              •
            </span>
            <span className="font-medium text-zinc-600 dark:text-zinc-300">
              Target: {targetRelease}
            </span>
          </>
        )}
      </div>

      {/* Description */}
      {description && (
        <p className="mt-2 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}

      {/* Blocker warning */}
      {blockerMessage && (
        <div className="mt-3 flex items-start gap-2 rounded border border-amber-200 bg-amber-50 p-2 dark:border-amber-500/20 dark:bg-amber-500/10">
          <ExclamationTriangleIcon className="mt-0.5 size-4 shrink-0 text-amber-500" />
          <span className="text-xs text-amber-700 dark:text-amber-400">
            <strong>Blocker:</strong> {blockerMessage}
          </span>
        </div>
      )}
    </div>
  )
}
