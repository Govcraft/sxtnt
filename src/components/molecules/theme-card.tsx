'use client'

import * as React from 'react'
import { RectangleStackIcon, SparklesIcon, ChevronRightIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { TrendBadge, type TrendDirection } from '@/src/components/atoms/trend-badge'

export interface ThemeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Theme name */
  name: string
  /** Theme description */
  description?: string
  /** Number of issues in this theme */
  issueCount: number
  /** Trend direction */
  trend?: TrendDirection
  /** AI confidence score (0-100) */
  confidence?: number
  /** Keywords associated with this theme */
  keywords?: string[]
  /** Maximum keywords to show */
  maxKeywords?: number
  /** Whether the card is selected */
  selected?: boolean
  /** Click handler */
  onClick?: () => void
}

function getConfidenceStyle(confidence: number): { color: string; label: string } {
  if (confidence >= 80) return { color: 'text-green-600 dark:text-green-400', label: 'High' }
  if (confidence >= 50) return { color: 'text-amber-600 dark:text-amber-400', label: 'Medium' }
  return { color: 'text-zinc-500 dark:text-zinc-400', label: 'Low' }
}

/**
 * Theme Card component using Catalyst patterns
 *
 * Displays AI-identified theme clusters with trend and confidence.
 *
 * @example
 * ```tsx
 * <ThemeCard
 *   name="Performance Issues"
 *   description="Issues related to speed, memory usage, and resource consumption"
 *   issueCount={12}
 *   trend="growing"
 *   confidence={85}
 *   keywords={['slow', 'timeout', 'memory', 'CPU', 'benchmark']}
 * />
 * ```
 */
export function ThemeCard({
  className,
  name,
  description,
  issueCount,
  trend,
  confidence,
  keywords = [],
  maxKeywords = 5,
  selected = false,
  onClick,
  ...props
}: ThemeCardProps) {
  const isClickable = !!onClick
  const confidenceStyle = confidence !== undefined ? getConfidenceStyle(confidence) : null
  const displayKeywords = keywords.slice(0, maxKeywords)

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
      {/* Header: Theme name and trend */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-2">
          <RectangleStackIcon className="mt-0.5 size-5 shrink-0 text-violet-500" />
          <h3 className="text-base font-semibold leading-tight text-zinc-900 dark:text-white">
            {name}
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {trend && <TrendBadge trend={trend} />}
          {isClickable && <ChevronRightIcon className="size-4 text-zinc-400" />}
        </div>
      </div>

      {/* Metadata row: issue count, confidence */}
      <div className="mt-2 flex items-center gap-3 text-sm">
        <span className="font-medium text-zinc-600 dark:text-zinc-300">
          {issueCount} {issueCount === 1 ? 'issue' : 'issues'}
        </span>

        {confidenceStyle && (
          <>
            <span className="text-zinc-300 dark:text-zinc-600" aria-hidden="true">
              •
            </span>
            <span
              className={clsx('flex items-center gap-1', confidenceStyle.color)}
              title={`AI confidence: ${confidence}%`}
            >
              <SparklesIcon className="size-3.5" />
              <span className="text-xs">{confidence}% match</span>
            </span>
          </>
        )}
      </div>

      {/* Description */}
      {description && (
        <p className="mt-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}

      {/* Keywords */}
      {displayKeywords.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {displayKeywords.map((keyword) => (
            <span
              key={keyword}
              className={clsx(
                'inline-flex items-center',
                'rounded px-2 py-0.5',
                'text-xs text-zinc-600 dark:text-zinc-400',
                'bg-zinc-100 dark:bg-zinc-800'
              )}
            >
              {keyword}
            </span>
          ))}
          {keywords.length > maxKeywords && (
            <span className="py-0.5 text-xs text-zinc-400 dark:text-zinc-500">
              +{keywords.length - maxKeywords} more
            </span>
          )}
        </div>
      )}
    </div>
  )
}
