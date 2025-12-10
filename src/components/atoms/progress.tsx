import * as React from 'react'
import clsx from 'clsx'

export type ProgressVariant = 'default' | 'success' | 'warning' | 'error'
export type ProgressSize = 'sm' | 'md' | 'lg'

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current progress value (0-100) */
  value: number
  /** Maximum value (default 100) */
  max?: number
  /** Visual variant */
  variant?: ProgressVariant
  /** Size of the progress bar */
  size?: ProgressSize
  /** Show percentage label */
  showLabel?: boolean
  /** Indeterminate (loading) state */
  indeterminate?: boolean
  /** Accessible label */
  'aria-label'?: string
}

const variantStyles: Record<ProgressVariant, string> = {
  default: 'bg-blue-500',
  success: 'bg-green-500',
  warning: 'bg-amber-500',
  error: 'bg-red-500',
}

const sizeStyles: Record<ProgressSize, string> = {
  sm: 'h-1',
  md: 'h-2',
  lg: 'h-3',
}

/**
 * Progress bar component for sxtnt
 *
 * Features:
 * - Determinate and indeterminate states
 * - Four variants with semantic colors
 * - Three sizes
 * - Optional percentage label
 * - Smooth animations (respects reduced motion)
 *
 * @example
 * ```tsx
 * <Progress value={75} showLabel />
 * <Progress value={100} variant="success" />
 * <Progress indeterminate aria-label="Loading..." />
 * ```
 */
export function Progress({
  className,
  value,
  max = 100,
  variant = 'default',
  size = 'md',
  showLabel = false,
  indeterminate = false,
  'aria-label': ariaLabel,
  ...props
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)
  const effectiveVariant = variant === 'default' && percentage >= 100 ? 'success' : variant

  return (
    <div className={clsx('w-full', className)} {...props}>
      {showLabel && (
        <div className="mb-1 flex items-center justify-between">
          <span className="sr-only">Progress</span>
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {Math.round(percentage)}%
          </span>
        </div>
      )}

      <div
        className={clsx(
          'w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700',
          sizeStyles[size]
        )}
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : Math.round(percentage)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel ?? 'Progress'}
      >
        <div
          className={clsx(
            'h-full rounded-full transition-all duration-300 ease-out',
            'motion-reduce:transition-none',
            variantStyles[effectiveVariant],
            sizeStyles[size],
            indeterminate && 'animate-[progress-indeterminate_1.5s_ease-in-out_infinite]'
          )}
          style={{
            width: indeterminate ? '30%' : `${percentage}%`,
          }}
        />
      </div>
    </div>
  )
}

/**
 * Goal Progress component for roadmap goals
 * Auto-colors based on completion percentage
 */
export interface GoalProgressProps extends Omit<ProgressProps, 'variant' | 'value'> {
  /** Number of completed items */
  completed?: number
  /** Total number of items */
  total?: number
  /** Direct value (0-100), used when completed/total not provided */
  value?: number
}

function getAutoVariant(percentage: number): ProgressVariant {
  if (percentage >= 100) return 'success'
  if (percentage >= 75) return 'default'
  if (percentage >= 50) return 'warning'
  return 'default'
}

export function GoalProgress({
  completed,
  total,
  value,
  showLabel = true,
  className,
  ...props
}: GoalProgressProps) {
  const effectiveValue =
    completed !== undefined && total !== undefined && total > 0
      ? (completed / total) * 100
      : (value ?? 0)

  const variant = getAutoVariant(effectiveValue)

  return (
    <div className={clsx('space-y-1', className)}>
      {completed !== undefined && total !== undefined && (
        <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <span>
            {completed} of {total} completed
          </span>
        </div>
      )}
      <Progress value={effectiveValue} variant={variant} showLabel={showLabel} {...props} />
    </div>
  )
}
