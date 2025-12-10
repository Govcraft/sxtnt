'use client'

import * as React from 'react'
import {
  ChatBubbleLeftIcon,
  HandThumbUpIcon,
  ArrowTopRightOnSquareIcon,
  ExclamationCircleIcon,
  LightBulbIcon,
  QuestionMarkCircleIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { Avatar } from '@/src/components/atoms/avatar'
import { DemandBadge, type DemandLevel } from '@/src/components/atoms/demand-badge'

export type IssueType = 'bug' | 'feature' | 'question' | 'other'

export interface IssueCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** GitHub issue number */
  issueNumber: number
  /** Issue title */
  title: string
  /** Living summary snippet */
  summary?: string
  /** Demand signal level */
  demandSignal?: DemandLevel
  /** Issue type */
  issueType?: IssueType
  /** Theme this issue belongs to */
  themeName?: string
  /** Number of related issues */
  relatedCount?: number
  /** Time since issue was created/updated */
  timeAgo?: string
  /** Number of reactions (thumbs up, etc.) */
  reactionCount?: number
  /** Number of comments */
  commentCount?: number
  /** Reporter's GitHub username */
  reporterUsername?: string
  /** Reporter's display name */
  reporterName?: string
  /** Whether the card is selected */
  selected?: boolean
  /** Click handler */
  onClick?: () => void
  /** External link to GitHub */
  githubUrl?: string
}

const issueTypeIcons: Record<IssueType, React.ReactNode> = {
  bug: <ExclamationCircleIcon className="size-4 text-red-500" />,
  feature: <LightBulbIcon className="size-4 text-amber-500" />,
  question: <QuestionMarkCircleIcon className="size-4 text-blue-500" />,
  other: null,
}

/**
 * Issue Card component using Catalyst primitives
 *
 * Displays issue information for triage queue and issue lists.
 * Composes Catalyst Avatar and sxtnt DemandBadge.
 *
 * @example
 * ```tsx
 * <IssueCard
 *   issueNumber={234}
 *   title="Application becomes slow with large datasets"
 *   summary="Users report timeout when dataset exceeds 10k rows..."
 *   demandSignal="high"
 *   issueType="bug"
 *   themeName="Performance"
 *   relatedCount={3}
 *   timeAgo="2d ago"
 *   reactionCount={47}
 *   commentCount={12}
 *   reporterUsername="johndoe"
 * />
 * ```
 */
export function IssueCard({
  className,
  issueNumber,
  title,
  summary,
  demandSignal,
  issueType = 'other',
  themeName,
  relatedCount,
  timeAgo,
  reactionCount,
  commentCount,
  reporterUsername,
  reporterName,
  selected = false,
  onClick,
  githubUrl,
  ...props
}: IssueCardProps) {
  const isClickable = !!onClick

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
      {/* Header: Issue number, title, demand signal */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-2">
          {issueTypeIcons[issueType]}
          <h3 className="text-sm font-medium leading-tight text-zinc-900 dark:text-white">
            <span className="font-normal text-zinc-500 dark:text-zinc-400">#{issueNumber}</span>{' '}
            {title}
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {demandSignal && <DemandBadge level={demandSignal} />}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-1 text-zinc-400 transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
              aria-label="View on GitHub"
            >
              <ArrowTopRightOnSquareIcon className="size-4" />
            </a>
          )}
        </div>
      </div>

      {/* Metadata row: theme, related count, time */}
      <div className="mt-2 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        {themeName && (
          <>
            <span className="font-medium text-zinc-600 dark:text-zinc-300">{themeName}</span>
            <span aria-hidden="true">•</span>
          </>
        )}
        {relatedCount !== undefined && relatedCount > 0 && (
          <>
            <span>{relatedCount} related issues</span>
            <span aria-hidden="true">•</span>
          </>
        )}
        {timeAgo && <span>{timeAgo}</span>}
      </div>

      {/* Summary snippet */}
      {summary && (
        <p className="mt-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
          &ldquo;{summary}&rdquo;
        </p>
      )}

      {/* Footer: engagement metrics and reporter */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
          {reactionCount !== undefined && (
            <span className="flex items-center gap-1">
              <HandThumbUpIcon className="size-4" />
              {reactionCount}
            </span>
          )}
          {commentCount !== undefined && (
            <span className="flex items-center gap-1">
              <ChatBubbleLeftIcon className="size-4" />
              {commentCount}
            </span>
          )}
        </div>

        {(reporterUsername || reporterName) && (
          <div className="flex items-center gap-2">
            <Avatar
              className="size-5"
              src={reporterUsername ? `https://github.com/${reporterUsername}.png` : null}
              initials={(reporterName ?? reporterUsername ?? '?').slice(0, 2).toUpperCase()}
              alt={`${reporterName ?? reporterUsername}'s avatar`}
            />
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              @{reporterUsername ?? reporterName}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
