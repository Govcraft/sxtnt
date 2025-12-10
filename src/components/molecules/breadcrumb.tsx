'use client'

import * as React from 'react'
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { Link } from '@/src/components/atoms/link'

export interface BreadcrumbItem {
  /** Display label for the breadcrumb */
  label: string
  /** URL to navigate to (omit for current page) */
  href?: string
  /** Icon to show before the label */
  icon?: React.ComponentType<{ className?: string }>
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  /** Array of breadcrumb items from root to current */
  items: BreadcrumbItem[]
  /** Show home icon for the first item */
  showHomeIcon?: boolean
  /** Separator style between items */
  separator?: 'chevron' | 'slash'
  /** Size variant */
  size?: 'sm' | 'md'
  /** Maximum items to show before collapsing */
  maxItems?: number
}

/**
 * Breadcrumb navigation component
 *
 * Provides hierarchical navigation context for users to understand
 * their location within the application and navigate back to parent pages.
 *
 * @example
 * ```tsx
 * <Breadcrumb
 *   items={[
 *     { label: 'Dashboard', href: '/' },
 *     { label: 'Issues', href: '/issues' },
 *     { label: '#234' },
 *   ]}
 * />
 * ```
 *
 * @example With home icon
 * ```tsx
 * <Breadcrumb
 *   showHomeIcon
 *   items={[
 *     { label: 'Dashboard', href: '/' },
 *     { label: 'Themes', href: '/themes' },
 *     { label: 'Performance' },
 *   ]}
 * />
 * ```
 */
export function Breadcrumb({
  items,
  showHomeIcon = false,
  separator = 'chevron',
  size = 'sm',
  maxItems,
  className,
  ...props
}: BreadcrumbProps) {
  // Handle collapsed items when maxItems is set
  const displayItems = React.useMemo(() => {
    if (!maxItems || items.length <= maxItems) {
      return items
    }

    // Show first item, ellipsis, and last (maxItems - 2) items
    const firstItem = items[0]
    const lastItems = items.slice(-(maxItems - 2))

    return [
      firstItem,
      { label: '…', href: undefined } as BreadcrumbItem,
      ...lastItems,
    ]
  }, [items, maxItems])

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
  }

  const SeparatorIcon = separator === 'chevron' ? ChevronRightIcon : null

  return (
    <nav
      aria-label="Breadcrumb"
      className={clsx(sizeClasses[size], className)}
      {...props}
    >
      <ol className="flex flex-wrap items-center gap-1.5" role="list">
        {displayItems.map((item, index) => {
          const isFirst = index === 0
          const isLast = index === displayItems.length - 1
          const isEllipsis = item.label === '…'
          const ItemIcon = item.icon

          return (
            <li key={index} className="flex items-center gap-1.5">
              {/* Separator (not shown before first item) */}
              {!isFirst && (
                <span
                  className="text-zinc-400 dark:text-zinc-500"
                  aria-hidden="true"
                >
                  {SeparatorIcon ? (
                    <SeparatorIcon className={clsx(
                      size === 'sm' ? 'size-4' : 'size-5'
                    )} />
                  ) : (
                    '/'
                  )}
                </span>
              )}

              {/* Breadcrumb item */}
              {isLast || isEllipsis ? (
                // Current page or ellipsis (not a link)
                <span
                  className={clsx(
                    'flex items-center gap-1.5',
                    isEllipsis
                      ? 'text-zinc-400 dark:text-zinc-500'
                      : 'font-medium text-zinc-900 dark:text-zinc-100'
                  )}
                  aria-current={isLast && !isEllipsis ? 'page' : undefined}
                >
                  {isFirst && showHomeIcon && !ItemIcon && (
                    <HomeIcon
                      className={clsx(
                        size === 'sm' ? 'size-4' : 'size-5',
                        'text-zinc-500 dark:text-zinc-400'
                      )}
                      aria-hidden="true"
                    />
                  )}
                  {ItemIcon && (
                    <ItemIcon
                      className={clsx(
                        size === 'sm' ? 'size-4' : 'size-5',
                        'text-zinc-500 dark:text-zinc-400'
                      )}
                    />
                  )}
                  {item.label}
                </span>
              ) : (
                // Link to parent page
                <Link
                  href={item.href!}
                  className={clsx(
                    'flex items-center gap-1.5',
                    'text-zinc-500 dark:text-zinc-400',
                    'transition-colors duration-150',
                    'hover:text-blue-600 hover:underline dark:hover:text-blue-400',
                    'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                    'rounded-sm',
                    // Reduced motion
                    'motion-reduce:transition-none'
                  )}
                >
                  {isFirst && showHomeIcon && !ItemIcon && (
                    <HomeIcon
                      className={clsx(
                        size === 'sm' ? 'size-4' : 'size-5'
                      )}
                      aria-hidden="true"
                    />
                  )}
                  {ItemIcon && (
                    <ItemIcon
                      className={clsx(
                        size === 'sm' ? 'size-4' : 'size-5'
                      )}
                    />
                  )}
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
