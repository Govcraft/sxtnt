'use client'

import * as React from 'react'
import {
  SparklesIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  LinkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'

export interface KeyDecision {
  /** Decision text */
  text: string
  /** Comment number where decision was made */
  commentNumber?: number
  /** Link to the comment */
  commentUrl?: string
}

export interface LivingSummaryProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current state summary */
  currentState: string
  /** List of blockers */
  blockers?: string[]
  /** Key decisions made in the issue thread */
  keyDecisions?: KeyDecision[]
  /** Related issue numbers */
  relatedIssues?: number[]
  /** Last updated timestamp */
  lastUpdated?: string
  /** What triggered the last update */
  updateTrigger?: 'new_comment' | 'pr_linked' | 'manual'
  /** AI confidence in the summary (0-100) */
  confidence?: number
  /** Whether the summary is initially expanded */
  defaultExpanded?: boolean
  /** Show edit button */
  showEdit?: boolean
  /** Edit callback */
  onEdit?: () => void
  /** Related issue click handler */
  onRelatedIssueClick?: (issueNumber: number) => void
}

const updateTriggerLabels: Record<string, string> = {
  new_comment: 'New comment',
  pr_linked: 'PR linked',
  manual: 'Manual update',
}

/**
 * Living Summary component using Catalyst patterns
 *
 * Displays AI-generated, auto-updating issue summaries.
 * Per IA validation: includes source links, timestamp, and override capability.
 *
 * @example
 * ```tsx
 * <LivingSummary
 *   currentState="Users report timeout when dataset exceeds 10k rows..."
 *   blockers={["Waiting on #189 fix"]}
 *   keyDecisions={[
 *     { text: "Agreed to batch processing approach", commentNumber: 12 }
 *   ]}
 *   relatedIssues={[189, 203, 156]}
 *   lastUpdated="2h ago"
 *   confidence={87}
 * />
 * ```
 */
export function LivingSummary({
  className,
  currentState,
  blockers = [],
  keyDecisions = [],
  relatedIssues = [],
  lastUpdated,
  updateTrigger,
  confidence,
  defaultExpanded = true,
  showEdit = true,
  onEdit,
  onRelatedIssueClick,
  ...props
}: LivingSummaryProps) {
  const [expanded, setExpanded] = React.useState(defaultExpanded)

  return (
    <div
      className={clsx(
        'rounded-lg border border-violet-200 bg-violet-50/50 dark:border-violet-500/20 dark:bg-violet-500/5',
        className
      )}
      {...props}
    >
      {/* Header */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className={clsx(
          'flex w-full items-center justify-between',
          'p-3 text-left',
          'transition-colors duration-150',
          'hover:bg-violet-100/50 dark:hover:bg-violet-500/10',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500'
        )}
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-2">
          <SparklesIcon className="size-4 text-violet-500" />
          <span className="text-sm font-medium text-violet-700 dark:text-violet-300">
            Living Summary
          </span>
          {confidence !== undefined && (
            <span className="text-xs text-violet-500 dark:text-violet-400">
              ({confidence}% confidence)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {lastUpdated && (
            <span className="flex items-center gap-1 text-xs text-violet-500 dark:text-violet-400">
              <ClockIcon className="size-3" />
              {lastUpdated}
              {updateTrigger && ` (${updateTriggerLabels[updateTrigger]})`}
            </span>
          )}
          {expanded ? (
            <ChevronUpIcon className="size-4 text-violet-400" />
          ) : (
            <ChevronDownIcon className="size-4 text-violet-400" />
          )}
        </div>
      </button>

      {/* Expandable content */}
      {expanded && (
        <div className="space-y-3 px-3 pb-3">
          {/* Current state */}
          <div>
            <h4 className="mb-1 text-xs font-medium uppercase tracking-wide text-violet-600 dark:text-violet-400">
              Current State
            </h4>
            <p className="text-sm text-zinc-700 dark:text-zinc-300">{currentState}</p>
          </div>

          {/* Blockers */}
          {blockers.length > 0 && (
            <div>
              <h4 className="mb-1 flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-red-600 dark:text-red-400">
                <ExclamationTriangleIcon className="size-3" />
                Blockers
              </h4>
              <ul className="space-y-1">
                {blockers.map((blocker, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="mt-1 text-red-400">•</span>
                    {blocker}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Key decisions */}
          {keyDecisions.length > 0 && (
            <div>
              <h4 className="mb-1 flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-green-600 dark:text-green-400">
                <CheckCircleIcon className="size-3" />
                Key Decisions
              </h4>
              <ul className="space-y-1">
                {keyDecisions.map((decision, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="mt-1 text-green-400">•</span>
                    <span>
                      {decision.text}
                      {decision.commentNumber && (
                        <span className="ml-1 text-zinc-400 dark:text-zinc-500">
                          (comment #{decision.commentNumber})
                          {decision.commentUrl && (
                            <a
                              href={decision.commentUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ml-1 inline-flex items-center text-violet-500 hover:text-violet-700 dark:hover:text-violet-300"
                              aria-label="View comment"
                            >
                              <ArrowTopRightOnSquareIcon className="size-3" />
                            </a>
                          )}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Related issues */}
          {relatedIssues.length > 0 && (
            <div>
              <h4 className="mb-1 flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-blue-600 dark:text-blue-400">
                <LinkIcon className="size-3" />
                Related Issues
              </h4>
              <div className="flex flex-wrap gap-1">
                {relatedIssues.map((issueNumber) => (
                  <button
                    key={issueNumber}
                    type="button"
                    onClick={() => onRelatedIssueClick?.(issueNumber)}
                    className={clsx(
                      'inline-flex items-center',
                      'rounded px-2 py-0.5',
                      'text-xs font-medium text-blue-600 dark:text-blue-400',
                      'bg-blue-100 dark:bg-blue-500/20',
                      'transition-colors hover:bg-blue-200 dark:hover:bg-blue-500/30',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
                    )}
                  >
                    #{issueNumber}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Edit button */}
          {showEdit && onEdit && (
            <div className="border-t border-violet-200 pt-2 dark:border-violet-500/20">
              <button
                type="button"
                onClick={onEdit}
                className={clsx(
                  'text-xs font-medium text-violet-600 dark:text-violet-400',
                  'transition-colors hover:text-violet-800 dark:hover:text-violet-300',
                  'focus-visible:underline focus-visible:outline-none'
                )}
              >
                Edit summary
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
