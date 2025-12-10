import * as React from 'react'
import clsx from 'clsx'

export type SkeletonVariant = 'text' | 'circular' | 'rectangular' | 'rounded'
export type SkeletonAnimation = 'pulse' | 'wave' | 'none'

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Shape variant of the skeleton */
  variant?: SkeletonVariant
  /** Animation type */
  animation?: SkeletonAnimation
  /** Width of the skeleton (CSS value) */
  width?: string | number
  /** Height of the skeleton (CSS value) */
  height?: string | number
  /** Number of text lines to render (only for text variant) */
  lines?: number
  /** Accessible label for screen readers */
  'aria-label'?: string
}

/**
 * Skeleton loading component for sxtnt
 *
 * Displays placeholder loading states following motion specs:
 * - Gradient pulse animation: 1500ms duration
 * - Reduced motion: static gray background
 *
 * @example
 * ```tsx
 * <Skeleton variant="text" width="100%" />
 * <Skeleton variant="circular" width={40} height={40} />
 * <Skeleton variant="rectangular" width="100%" height={200} />
 * <Skeleton variant="text" lines={3} />
 * ```
 */
export function Skeleton({
  className,
  variant = 'text',
  animation = 'pulse',
  width,
  height,
  lines = 1,
  'aria-label': ariaLabel = 'Loading...',
  ...props
}: SkeletonProps) {
  // Convert number values to pixels
  const widthStyle = typeof width === 'number' ? `${width}px` : width
  const heightStyle = typeof height === 'number' ? `${height}px` : height

  // Base skeleton classes
  const baseClasses = clsx(
    // Base gradient background for pulse animation
    animation === 'pulse' && [
      'bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200',
      'dark:from-zinc-700 dark:via-zinc-600 dark:to-zinc-700',
      'bg-[length:200%_100%]',
      'animate-skeleton-pulse',
      'motion-reduce:animate-none motion-reduce:bg-slate-200 motion-reduce:dark:bg-zinc-700',
    ],
    // Wave animation (alternative style)
    animation === 'wave' && [
      'relative overflow-hidden bg-slate-200 dark:bg-zinc-700',
      'after:absolute after:inset-0',
      'after:translate-x-[-100%]',
      'after:bg-gradient-to-r after:from-transparent after:via-white/40 after:to-transparent',
      'after:animate-skeleton-wave',
      'motion-reduce:after:animate-none',
    ],
    // No animation (static)
    animation === 'none' && 'bg-slate-200 dark:bg-zinc-700'
  )

  // Variant-specific classes
  const variantClasses: Record<SkeletonVariant, string> = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-none',
    rounded: 'rounded-lg',
  }

  // Default dimensions based on variant
  const getDefaultDimensions = () => {
    switch (variant) {
      case 'text':
        return { width: widthStyle ?? '100%', height: heightStyle ?? '1rem' }
      case 'circular':
        return { width: widthStyle ?? '40px', height: heightStyle ?? '40px' }
      case 'rectangular':
        return { width: widthStyle ?? '100%', height: heightStyle ?? '100px' }
      case 'rounded':
        return { width: widthStyle ?? '100%', height: heightStyle ?? '100px' }
      default:
        return { width: widthStyle, height: heightStyle }
    }
  }

  const dimensions = getDefaultDimensions()

  // Render multiple lines for text variant
  if (variant === 'text' && lines > 1) {
    return (
      <div
        className={clsx('space-y-2', className)}
        role="status"
        aria-label={ariaLabel}
        aria-busy="true"
        {...props}
      >
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={clsx(baseClasses, variantClasses.text)}
            style={{
              width: index === lines - 1 ? '75%' : dimensions.width,
              height: dimensions.height,
            }}
          />
        ))}
        <span className="sr-only">{ariaLabel}</span>
      </div>
    )
  }

  return (
    <div
      className={clsx(baseClasses, variantClasses[variant], className)}
      style={{ width: dimensions.width, height: dimensions.height }}
      role="status"
      aria-label={ariaLabel}
      aria-busy="true"
      {...props}
    >
      <span className="sr-only">{ariaLabel}</span>
    </div>
  )
}

/**
 * Pre-composed skeleton for card content loading
 */
export interface SkeletonCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Show avatar placeholder */
  showAvatar?: boolean
  /** Number of text lines */
  lines?: number
  /** Animation type */
  animation?: SkeletonAnimation
}

export function SkeletonCard({
  className,
  showAvatar = true,
  lines = 3,
  animation = 'pulse',
  ...props
}: SkeletonCardProps) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800',
        className
      )}
      role="status"
      aria-label="Loading card..."
      aria-busy="true"
      {...props}
    >
      <div className="flex items-start gap-3">
        {showAvatar && (
          <Skeleton variant="circular" width={40} height={40} animation={animation} />
        )}
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" width="60%" animation={animation} />
          <Skeleton variant="text" lines={lines} animation={animation} />
        </div>
      </div>
    </div>
  )
}

/**
 * Pre-composed skeleton for table row loading
 */
export interface SkeletonTableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /** Number of columns */
  columns?: number
  /** Animation type */
  animation?: SkeletonAnimation
}

export function SkeletonTableRow({
  className,
  columns = 4,
  animation = 'pulse',
  ...props
}: SkeletonTableRowProps) {
  return (
    <tr className={className} {...props}>
      {Array.from({ length: columns }).map((_, index) => (
        <td key={index} className="px-4 py-3">
          <Skeleton
            variant="text"
            width={index === 0 ? '80%' : '60%'}
            animation={animation}
          />
        </td>
      ))}
    </tr>
  )
}

/**
 * Pre-composed skeleton for list item loading
 */
export interface SkeletonListItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Show leading icon/avatar placeholder */
  showLeading?: boolean
  /** Show trailing element placeholder */
  showTrailing?: boolean
  /** Animation type */
  animation?: SkeletonAnimation
}

export function SkeletonListItem({
  className,
  showLeading = true,
  showTrailing = false,
  animation = 'pulse',
  ...props
}: SkeletonListItemProps) {
  return (
    <div
      className={clsx('flex items-center gap-3 px-4 py-3', className)}
      role="status"
      aria-label="Loading item..."
      aria-busy="true"
      {...props}
    >
      {showLeading && (
        <Skeleton variant="circular" width={32} height={32} animation={animation} />
      )}
      <div className="flex-1 space-y-1">
        <Skeleton variant="text" width="40%" animation={animation} />
        <Skeleton variant="text" width="70%" height={12} animation={animation} />
      </div>
      {showTrailing && (
        <Skeleton variant="rounded" width={60} height={24} animation={animation} />
      )}
    </div>
  )
}
