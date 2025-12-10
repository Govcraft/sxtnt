'use client'

import * as React from 'react'
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ArrowRightIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'

// =============================================================================
// Types
// =============================================================================

export type HealthTrend = 'up' | 'down' | 'stable'

/**
 * Determines the visual treatment of the trend indicator
 * - positive: Green (up = good, down = bad)
 * - negative: Red (up = bad, down = good)
 * - neutral: Gray for all trends
 */
export type TrendSentiment = 'positive' | 'negative' | 'neutral'

export interface HealthIndicatorProps {
  /** Label for the metric */
  label: string
  /** Primary value to display */
  value: string | number
  /** Optional unit suffix (e.g., "hrs", "issues") */
  unit?: string
  /** Trend direction */
  trend: HealthTrend
  /** How to interpret the trend (default: neutral) */
  trendSentiment?: TrendSentiment
  /** Optional trend label (e.g., "+2 this week", "good") */
  trendLabel?: string
  /** Optional sparkline data points (0-1 normalized values) */
  sparklineData?: number[]
  /** Size variant */
  size?: 'sm' | 'md' | 'lg'
}

// =============================================================================
// Sparkline Component
// =============================================================================

interface SparklineProps {
  data: number[]
  className?: string
  height?: number
  trend?: HealthTrend
  trendSentiment?: TrendSentiment
}

function Sparkline({
  data,
  className,
  height = 24,
  trend = 'stable',
  trendSentiment = 'neutral',
}: SparklineProps) {
  if (data.length < 2) return null

  // Determine stroke color based on trend and sentiment
  const getStrokeColor = (): string => {
    if (trendSentiment === 'neutral') {
      return 'stroke-zinc-400 dark:stroke-zinc-500'
    }
    if (trendSentiment === 'positive') {
      return trend === 'down'
        ? 'stroke-green-500 dark:stroke-green-400'
        : trend === 'up'
          ? 'stroke-green-500 dark:stroke-green-400'
          : 'stroke-zinc-400 dark:stroke-zinc-500'
    }
    // negative sentiment
    return trend === 'up'
      ? 'stroke-red-500 dark:stroke-red-400'
      : trend === 'down'
        ? 'stroke-red-500 dark:stroke-red-400'
        : 'stroke-zinc-400 dark:stroke-zinc-500'
  }

  const width = data.length * 6
  const padding = 2
  const effectiveHeight = height - padding * 2

  // Normalize data and create path
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * (width - padding * 2) + padding
    const y = effectiveHeight - ((value - min) / range) * effectiveHeight + padding
    return { x, y }
  })

  const pathData = points
    .map((point, i) => `${i === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ')

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={clsx('shrink-0', className)}
      role="img"
      aria-label="Trend sparkline"
    >
      <path
        d={pathData}
        fill="none"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={getStrokeColor()}
      />
    </svg>
  )
}

// =============================================================================
// Trend Icon Component
// =============================================================================

interface TrendIconProps {
  trend: HealthTrend
  trendSentiment: TrendSentiment
  className?: string
}

function TrendIcon({ trend, trendSentiment, className }: TrendIconProps) {
  const getTrendColorClass = (): string => {
    if (trendSentiment === 'neutral') {
      return 'text-zinc-400 dark:text-zinc-500'
    }

    if (trendSentiment === 'positive') {
      // For positive sentiment: down is good (green), up is also good if explicitly positive
      if (trend === 'down') {
        return 'text-green-500 dark:text-green-400'
      }
      if (trend === 'up') {
        return 'text-green-500 dark:text-green-400'
      }
      return 'text-zinc-400 dark:text-zinc-500'
    }

    // negative sentiment: up is bad (red), down is also bad
    if (trend === 'up') {
      return 'text-red-500 dark:text-red-400'
    }
    if (trend === 'down') {
      return 'text-red-500 dark:text-red-400'
    }
    return 'text-zinc-400 dark:text-zinc-500'
  }

  const iconClass = clsx('size-4', getTrendColorClass(), className)

  if (trend === 'up') {
    return <ArrowTrendingUpIcon className={iconClass} aria-hidden="true" />
  }
  if (trend === 'down') {
    return <ArrowTrendingDownIcon className={iconClass} aria-hidden="true" />
  }
  return <ArrowRightIcon className={iconClass} aria-hidden="true" />
}

// =============================================================================
// Health Indicator Component
// =============================================================================

const sizeConfig = {
  sm: {
    container: 'gap-2',
    label: 'text-xs',
    value: 'text-lg',
    unit: 'text-sm',
    trend: 'text-xs',
  },
  md: {
    container: 'gap-2',
    label: 'text-sm',
    value: 'text-xl',
    unit: 'text-base',
    trend: 'text-sm',
  },
  lg: {
    container: 'gap-3',
    label: 'text-base',
    value: 'text-2xl',
    unit: 'text-lg',
    trend: 'text-base',
  },
}

/**
 * Health Indicator molecule component for displaying metrics with trends
 *
 * Per wireframes WF-1:
 * - Response Time: 4.2 hrs avg (↓ good)
 * - Open Issues: 47 total (→ stable)
 * - Stale Issues: 8 issues (↑ concern)
 *
 * @example
 * ```tsx
 * <HealthIndicator
 *   label="Response Time"
 *   value="4.2"
 *   unit="hrs avg"
 *   trend="down"
 *   trendSentiment="positive"
 *   trendLabel="good"
 * />
 * ```
 */
export function HealthIndicator({
  label,
  value,
  unit,
  trend,
  trendSentiment = 'neutral',
  trendLabel,
  sparklineData,
  size = 'md',
}: HealthIndicatorProps) {
  const config = sizeConfig[size]

  // Get trend color for the label
  const getTrendLabelColor = (): string => {
    if (trendSentiment === 'neutral') {
      return 'text-zinc-500 dark:text-zinc-400'
    }
    if (trendSentiment === 'positive') {
      return 'text-green-600 dark:text-green-400'
    }
    return 'text-red-600 dark:text-red-400'
  }

  return (
    <div className={clsx('flex flex-col', config.container)}>
      {/* Label */}
      <span
        className={clsx(
          config.label,
          'font-medium text-zinc-500 dark:text-zinc-400'
        )}
      >
        {label}
      </span>

      {/* Sparkline (if provided) */}
      {sparklineData && sparklineData.length > 1 && (
        <Sparkline
          data={sparklineData}
          trend={trend}
          trendSentiment={trendSentiment}
          height={size === 'sm' ? 20 : size === 'md' ? 24 : 28}
        />
      )}

      {/* Value and Trend */}
      <div className="flex items-baseline gap-2">
        {/* Value */}
        <span
          className={clsx(
            config.value,
            'font-semibold tabular-nums text-zinc-900 dark:text-zinc-100'
          )}
        >
          {value}
        </span>

        {/* Unit */}
        {unit && (
          <span
            className={clsx(
              config.unit,
              'text-zinc-500 dark:text-zinc-400'
            )}
          >
            {unit}
          </span>
        )}

        {/* Trend indicator */}
        <span className="flex items-center gap-1">
          <TrendIcon
            trend={trend}
            trendSentiment={trendSentiment}
          />
          {trendLabel && (
            <span className={clsx(config.trend, getTrendLabelColor())}>
              ({trendLabel})
            </span>
          )}
        </span>
      </div>
    </div>
  )
}

// =============================================================================
// Health Indicator Panel Component (for dashboard layout)
// =============================================================================

export interface HealthIndicatorPanelProps {
  /** Panel title */
  title?: string
  /** Health indicators to display */
  indicators: HealthIndicatorProps[]
  /** Layout direction */
  direction?: 'horizontal' | 'vertical'
  /** Additional class names */
  className?: string
}

/**
 * Health Indicator Panel for grouping multiple health metrics
 *
 * Per wireframes WF-1 (Dashboard Health Indicators section):
 * - Response Time
 * - Open Issues
 * - Stale Issues
 *
 * @example
 * ```tsx
 * <HealthIndicatorPanel
 *   title="Health Indicators"
 *   indicators={[
 *     { label: 'Response Time', value: '4.2', unit: 'hrs avg', trend: 'down', trendSentiment: 'positive', trendLabel: 'good' },
 *     { label: 'Open Issues', value: 47, trend: 'stable', trendLabel: 'stable' },
 *     { label: 'Stale Issues', value: 8, unit: 'issues', trend: 'up', trendSentiment: 'negative', trendLabel: '+2 this week' },
 *   ]}
 * />
 * ```
 */
export function HealthIndicatorPanel({
  title,
  indicators,
  direction = 'vertical',
  className,
}: HealthIndicatorPanelProps) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800',
        className
      )}
    >
      {title && (
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {title}
        </h3>
      )}
      <div
        className={clsx(
          'flex',
          direction === 'horizontal'
            ? 'flex-row flex-wrap gap-6'
            : 'flex-col gap-4'
        )}
      >
        {indicators.map((indicator, index) => (
          <React.Fragment key={indicator.label}>
            {index > 0 && direction === 'vertical' && (
              <div className="border-t border-zinc-200 dark:border-zinc-700" />
            )}
            <HealthIndicator {...indicator} />
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

// =============================================================================
// Health Indicator Skeleton (Loading State)
// =============================================================================

export interface HealthIndicatorSkeletonProps {
  /** Whether to show sparkline placeholder */
  showSparkline?: boolean
  /** Size variant */
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Skeleton loading state for Health Indicator
 */
export function HealthIndicatorSkeleton({
  showSparkline = false,
  size = 'md',
}: HealthIndicatorSkeletonProps) {
  const config = sizeConfig[size]

  return (
    <div
      className={clsx('flex animate-pulse flex-col', config.container)}
      aria-busy="true"
      aria-label="Loading health indicator"
    >
      {/* Label skeleton */}
      <div
        className={clsx(
          'h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-700',
          size === 'lg' && 'h-4 w-28'
        )}
      />

      {/* Sparkline skeleton */}
      {showSparkline && (
        <div className="h-6 w-full max-w-32 rounded bg-zinc-200 dark:bg-zinc-700" />
      )}

      {/* Value skeleton */}
      <div className="flex items-center gap-2">
        <div
          className={clsx(
            'rounded bg-zinc-200 dark:bg-zinc-700',
            size === 'sm' && 'h-5 w-12',
            size === 'md' && 'h-6 w-16',
            size === 'lg' && 'h-7 w-20'
          )}
        />
        <div className="h-4 w-8 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-4 w-4 rounded-full bg-zinc-200 dark:bg-zinc-700" />
      </div>
    </div>
  )
}

/**
 * Skeleton loading state for Health Indicator Panel
 */
export function HealthIndicatorPanelSkeleton({
  count = 3,
  showSparkline = false,
}: {
  count?: number
  showSparkline?: boolean
}) {
  return (
    <div
      className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
      aria-busy="true"
      aria-label="Loading health indicators"
    >
      {/* Title skeleton */}
      <div className="mb-4 h-4 w-32 rounded bg-zinc-200 dark:bg-zinc-700" />

      {/* Indicators */}
      <div className="flex flex-col gap-4">
        {Array.from({ length: count }).map((_, index) => (
          <React.Fragment key={index}>
            {index > 0 && (
              <div className="border-t border-zinc-200 dark:border-zinc-700" />
            )}
            <HealthIndicatorSkeleton showSparkline={showSparkline} />
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
