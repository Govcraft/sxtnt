'use client'

import * as React from 'react'
import {
  ChatBubbleLeftIcon,
  CodeBracketIcon,
  ExclamationCircleIcon,
  LightBulbIcon,
  DocumentPlusIcon,
  ArrowPathIcon,
  SparklesIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { Avatar } from '@/src/components/atoms/avatar'
import { Link } from '@/src/components/atoms/link'

/**
 * Activity types that can occur in the system.
 * Based on wireframes WF-1 (Dashboard) Recent Activity section.
 */
export type ActivityType =
  | 'issue_opened'
  | 'issue_closed'
  | 'comment'
  | 'pr_merged'
  | 'theme_emerged'
  | 'theme_updated'
  | 'sync_completed'
  | 'label_added'

export interface ActivityItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Type of activity */
  type: ActivityType
  /** Username of the actor (optional for system activities) */
  username?: string
  /** Display name of the actor */
  displayName?: string
  /** Primary description text (e.g., "opened #1234") */
  description: string | React.ReactNode
  /** Secondary detail (e.g., issue title, theme name) */
  detail?: string
  /** Relative timestamp (e.g., "10 min ago") */
  timestamp: string
  /** Link to navigate to when clicked */
  href?: string
  /** External link indicator */
  external?: boolean
}

const activityTypeConfig: Record<
  ActivityType,
  {
    icon: React.ComponentType<{ className?: string }>
    iconColor: string
    bgColor: string
  }
> = {
  issue_opened: {
    icon: DocumentPlusIcon,
    iconColor: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
  },
  issue_closed: {
    icon: ExclamationCircleIcon,
    iconColor: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
  },
  comment: {
    icon: ChatBubbleLeftIcon,
    iconColor: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
  },
  pr_merged: {
    icon: CodeBracketIcon,
    iconColor: 'text-violet-600 dark:text-violet-400',
    bgColor: 'bg-violet-100 dark:bg-violet-900/30',
  },
  theme_emerged: {
    icon: SparklesIcon,
    iconColor: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
  },
  theme_updated: {
    icon: LightBulbIcon,
    iconColor: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
  },
  sync_completed: {
    icon: ArrowPathIcon,
    iconColor: 'text-zinc-600 dark:text-zinc-400',
    bgColor: 'bg-zinc-100 dark:bg-zinc-800',
  },
  label_added: {
    icon: LightBulbIcon,
    iconColor: 'text-teal-600 dark:text-teal-400',
    bgColor: 'bg-teal-100 dark:bg-teal-900/30',
  },
}

/**
 * Activity Item component for activity feeds
 *
 * Displays individual activity entries with avatars, descriptions,
 * and timestamps. Used in the Dashboard Recent Activity section.
 *
 * @example
 * ```tsx
 * <ActivityItem
 *   type="issue_opened"
 *   username="user1"
 *   description='opened #1239 "Feature: export to CSV"'
 *   timestamp="10 min ago"
 *   href="/issues/1239"
 * />
 * ```
 *
 * @example System activity (no user)
 * ```tsx
 * <ActivityItem
 *   type="theme_emerged"
 *   description='New theme emerged: "ESM Compatibility"'
 *   detail="8 issues"
 *   timestamp="3 hr ago"
 *   href="/themes/esm-compatibility"
 * />
 * ```
 */
export function ActivityItem({
  type,
  username,
  displayName,
  description,
  detail,
  timestamp,
  href,
  external = false,
  className,
  ...props
}: ActivityItemProps) {
  const config = activityTypeConfig[type]
  const Icon = config.icon

  const content = (
    <div
      className={clsx(
        'group flex items-start gap-3 py-3',
        'transition-colors duration-150',
        href && 'cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/50',
        // Reduced motion
        'motion-reduce:transition-none',
        className
      )}
      {...props}
    >
      {/* Icon or Avatar */}
      <div className="flex shrink-0 items-center">
        {username ? (
          <Avatar
            className="size-8"
            src={`https://github.com/${username}.png`}
            initials={(displayName ?? username).slice(0, 2).toUpperCase()}
            alt={`${displayName ?? username}'s avatar`}
          />
        ) : (
          <div
            className={clsx(
              'flex size-8 items-center justify-center rounded-full',
              config.bgColor
            )}
          >
            <Icon className={clsx('size-4', config.iconColor)} />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          {username && (
            <span className="font-medium text-zinc-900 dark:text-white">
              @{username}
            </span>
          )}{' '}
          {description}
        </p>
        {detail && (
          <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
            {detail}
          </p>
        )}
      </div>

      {/* Timestamp and external link indicator */}
      <div className="flex shrink-0 items-center gap-2">
        <time
          className="text-xs text-zinc-500 dark:text-zinc-400"
          dateTime={timestamp}
        >
          {timestamp}
        </time>
        {external && href && (
          <ArrowTopRightOnSquareIcon
            className="size-3.5 text-zinc-400 dark:text-zinc-500"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  )

  if (href) {
    return external ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded"
      >
        {content}
      </a>
    ) : (
      <Link
        href={href}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded"
      >
        {content}
      </Link>
    )
  }

  return content
}

/**
 * Activity Feed wrapper component
 *
 * Provides consistent layout and styling for a list of ActivityItems.
 *
 * @example
 * ```tsx
 * <ActivityFeed>
 *   <ActivityItem ... />
 *   <ActivityItem ... />
 *   <ActivityItem ... />
 * </ActivityFeed>
 * ```
 */
export interface ActivityFeedProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Activity items to render */
  children: React.ReactNode
  /** Show dividers between items */
  showDividers?: boolean
  /** Maximum number of items to show */
  maxItems?: number
  /** "View all" link href */
  viewAllHref?: string
  /** "View all" link text */
  viewAllText?: string
}

export function ActivityFeed({
  children,
  showDividers = true,
  maxItems,
  viewAllHref,
  viewAllText = 'View full activity →',
  className,
  ...props
}: ActivityFeedProps) {
  const items = React.Children.toArray(children)
  const displayItems = maxItems ? items.slice(0, maxItems) : items
  const hasMore = maxItems && items.length > maxItems

  return (
    <div className={clsx('', className)} {...props}>
      <div
        className={clsx(
          showDividers && 'divide-y divide-zinc-100 dark:divide-zinc-800'
        )}
        role="feed"
        aria-label="Recent activity"
      >
        {displayItems}
      </div>

      {(hasMore || viewAllHref) && (
        <div className="mt-4">
          <Link
            href={viewAllHref ?? '#'}
            className={clsx(
              'text-sm font-medium',
              'text-blue-600 dark:text-blue-400',
              'hover:text-blue-700 hover:underline dark:hover:text-blue-300',
              'transition-colors duration-150',
              'motion-reduce:transition-none'
            )}
          >
            {viewAllText}
          </Link>
        </div>
      )}
    </div>
  )
}

/**
 * Skeleton loader for ActivityItem
 *
 * Displays a loading placeholder while activity data is being fetched.
 */
export function ActivityItemSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'flex items-start gap-3 py-3',
        'animate-pulse',
        className
      )}
      aria-busy="true"
      aria-label="Loading activity"
    >
      {/* Avatar skeleton */}
      <div className="size-8 shrink-0 rounded-full bg-zinc-200 dark:bg-zinc-700" />

      {/* Content skeleton */}
      <div className="min-w-0 flex-1 space-y-2">
        <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-3 w-1/2 rounded bg-zinc-100 dark:bg-zinc-800" />
      </div>

      {/* Timestamp skeleton */}
      <div className="h-3 w-16 shrink-0 rounded bg-zinc-100 dark:bg-zinc-800" />
    </div>
  )
}

/**
 * Skeleton loader for ActivityFeed
 *
 * Displays multiple loading placeholders.
 */
export function ActivityFeedSkeleton({
  count = 5,
  className,
}: {
  count?: number
  className?: string
}) {
  return (
    <div
      className={clsx(
        'divide-y divide-zinc-100 dark:divide-zinc-800',
        className
      )}
      role="feed"
      aria-busy="true"
      aria-label="Loading activity"
    >
      {Array.from({ length: count }).map((_, i) => (
        <ActivityItemSkeleton key={i} />
      ))}
    </div>
  )
}
