'use client'

import * as React from 'react'
import clsx from 'clsx'
import {
  ArrowTopRightOnSquareIcon,
  DocumentArrowDownIcon,
  ArchiveBoxIcon,
  FlagIcon,
  ChevronRightIcon,
  QuestionMarkCircleIcon,
  RectangleStackIcon,
  BuildingOffice2Icon,
  ChatBubbleLeftIcon,
  HandThumbUpIcon,
  UserGroupIcon,
  LinkIcon,
  SparklesIcon,
} from '@heroicons/react/20/solid'
import { Button } from '@/src/components/atoms/button'
import { Badge } from '@/src/components/atoms/badge'
import { Heading } from '@/src/components/atoms/heading'
import { Text } from '@/src/components/atoms/text'
import { Divider } from '@/src/components/atoms/divider'
import { TrendBadge, type TrendDirection } from '@/src/components/atoms/trend-badge'
import { Skeleton } from '@/src/components/atoms/skeleton'
import { Breadcrumb, type BreadcrumbItem } from '@/src/components/molecules/breadcrumb'
import { TabBar, type TabItem } from '@/src/components/molecules/tab-bar'
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
} from '@/src/components/atoms/dropdown'

// =============================================================================
// Types
// =============================================================================

/**
 * Issue data for top issues display
 */
export interface ThemeIssue {
  /** Issue number */
  number: number
  /** Issue title */
  title: string
  /** Demand/reactions count */
  demand: number
  /** Issue status */
  status?: 'open' | 'closed'
}

/**
 * Enterprise user data
 */
export interface EnterpriseUser {
  /** User or organization name */
  name: string
  /** Display label (e.g., "reporter", "engineer") */
  type: string
  /** Number of issues from this user */
  issueCount: number
}

/**
 * Related theme data
 */
export interface RelatedTheme {
  /** Theme ID */
  id: string
  /** Theme name */
  name: string
  /** Number of shared issues */
  sharedIssueCount: number
}

/**
 * Goal data for linking
 */
export interface Goal {
  /** Goal ID */
  id: string
  /** Goal name */
  name: string
  /** Target release or milestone */
  targetRelease?: string
}

/**
 * Trend data point for sparkline
 */
export interface TrendDataPoint {
  /** Label (e.g., "Jan", "Week 1") */
  label?: string
  /** Value */
  value: number
}

export interface ThemeDetailPageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Theme ID */
  id: string
  /** Theme name */
  name: string
  /** Theme description */
  description: string
  /** Number of issues in this theme */
  issueCount: number
  /** Total demand (sum of reactions across issues) */
  totalDemand: number
  /** AI confidence score (0-100) */
  confidence: number
  /** Trend direction */
  trend: TrendDirection
  /** Trend percentage change (e.g., +34%) */
  trendPercentage?: number
  /** Keywords associated with this theme */
  keywords?: string[]
  /** Trend data for sparkline (30 days) */
  trendData?: TrendDataPoint[]
  /** Top issues by demand */
  topIssues?: ThemeIssue[]
  /** Maximum issues to show */
  maxTopIssues?: number
  /** Enterprise users associated with this theme */
  enterpriseUsers?: EnterpriseUser[]
  /** Related themes with shared issues */
  relatedThemes?: RelatedTheme[]
  /** Unique commenters count */
  uniqueCommenters?: number
  /** Enterprise indicator count */
  enterpriseIndicatorCount?: number
  /** Total reactions count */
  totalReactions?: number
  /** Available goals for linking */
  availableGoals?: Goal[]
  /** Currently linked goal */
  linkedGoal?: Goal
  /** Loading state */
  loading?: boolean
  /** Active tab */
  activeTab?: 'overview' | 'issues' | 'demand' | 'related'
  /** Callback when tab changes */
  onTabChange?: (tab: 'overview' | 'issues' | 'demand' | 'related') => void
  /** Callback when issue is clicked */
  onIssueClick?: (issueNumber: number) => void
  /** Callback when "View all issues" is clicked */
  onViewAllIssues?: () => void
  /** Callback when related theme is clicked */
  onRelatedThemeClick?: (themeId: string) => void
  /** Callback when Link to Goal is clicked */
  onLinkToGoal?: (goalId: string) => void
  /** Callback when Export Theme is clicked */
  onExportTheme?: () => void
  /** Callback when Archive Theme is clicked */
  onArchiveTheme?: () => void
  /** Callback when confidence "?" is clicked */
  onExplainConfidence?: () => void
  /** Breadcrumb navigation items */
  breadcrumbItems?: BreadcrumbItem[]
}

// =============================================================================
// Sparkline Component (inline for Theme Detail)
// =============================================================================

interface SparklineProps {
  data: number[]
  width?: number
  height?: number
  className?: string
}

function Sparkline({ data, width = 200, height = 60, className }: SparklineProps) {
  if (data.length === 0) return null

  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1

  // Generate SVG path
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width
    const y = height - ((value - min) / range) * height * 0.8 - height * 0.1
    return `${x},${y}`
  })

  const pathD = `M ${points.join(' L ')}`

  // Area path (fill below line)
  const areaPathD = `M 0,${height} L ${points.join(' L ')} L ${width},${height} Z`

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={clsx('overflow-visible', className)}
      aria-label="Trend sparkline"
      role="img"
    >
      {/* Area fill */}
      <path
        d={areaPathD}
        fill="url(#sparklineGradient)"
        className="opacity-30"
      />
      {/* Line */}
      <path
        d={pathD}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-blue-500"
      />
      {/* Gradient definition */}
      <defs>
        <linearGradient id="sparklineGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" className="text-blue-500" />
          <stop offset="100%" stopColor="currentColor" stopOpacity={0} className="text-blue-500" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// =============================================================================
// Theme Detail Page Component
// =============================================================================

/**
 * Theme Detail Page organism component
 *
 * Per wireframes WF-5:
 * - Breadcrumb navigation
 * - Theme header with name, trend, issue count, demand, confidence
 * - Tab navigation: Overview, Issues, Demand Analysis, Related Themes
 * - Demand breakdown section with enterprise users
 * - 30-day trend sparkline
 * - Top issues by demand
 * - Related themes panel
 * - Actions: Link to Goal, Export Theme, Archive Theme
 *
 * @example
 * ```tsx
 * <ThemeDetailPage
 *   id="perf-1"
 *   name="Performance Issues"
 *   description="Issues related to speed, memory usage, and resource consumption"
 *   issueCount={28}
 *   totalDemand={231}
 *   confidence={85}
 *   trend="growing"
 *   trendPercentage={34}
 *   topIssues={[
 *     { number: 1234, title: "Auth fails on Safari", demand: 47 },
 *     { number: 1235, title: "Memory leak on v2.8", demand: 23 },
 *   ]}
 *   onIssueClick={(num) => navigate(`/issues/${num}`)}
 * />
 * ```
 */
export function ThemeDetailPage({
  className,
  id,
  name,
  description,
  issueCount,
  totalDemand,
  confidence,
  trend,
  trendPercentage,
  keywords = [],
  trendData = [],
  topIssues = [],
  maxTopIssues = 5,
  enterpriseUsers = [],
  relatedThemes = [],
  uniqueCommenters,
  enterpriseIndicatorCount,
  totalReactions,
  availableGoals = [],
  linkedGoal,
  loading = false,
  activeTab,
  onTabChange,
  onIssueClick,
  onViewAllIssues,
  onRelatedThemeClick,
  onLinkToGoal,
  onExportTheme,
  onArchiveTheme,
  onExplainConfidence,
  breadcrumbItems,
  ...props
}: ThemeDetailPageProps) {
  // Internal state for uncontrolled mode
  const [internalTab, setInternalTab] = React.useState<'overview' | 'issues' | 'demand' | 'related'>('overview')
  const currentTab = activeTab ?? internalTab

  const handleTabChange = React.useCallback(
    (tabId: string) => {
      const tab = tabId as 'overview' | 'issues' | 'demand' | 'related'
      if (onTabChange) {
        onTabChange(tab)
      } else {
        setInternalTab(tab)
      }
    },
    [onTabChange]
  )

  // Tab configuration
  const tabs: TabItem[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'issues', label: `Issues (${issueCount})` },
    { id: 'demand', label: 'Demand Analysis' },
    { id: 'related', label: 'Related Themes' },
  ]

  // Default breadcrumb items
  const defaultBreadcrumbs: BreadcrumbItem[] = [
    { label: 'Themes', href: '/themes' },
    { label: name },
  ]

  // Get confidence style
  const confidenceStyle = React.useMemo(() => {
    if (confidence >= 80) return { color: 'text-green-600 dark:text-green-400', label: 'High' }
    if (confidence >= 50) return { color: 'text-amber-600 dark:text-amber-400', label: 'Medium' }
    return { color: 'text-zinc-500 dark:text-zinc-400', label: 'Low' }
  }, [confidence])

  // Extract sparkline values
  const sparklineValues = trendData.map((d) => d.value)

  // Display top issues
  const displayedIssues = topIssues.slice(0, maxTopIssues)

  if (loading) {
    return <ThemeDetailPageSkeleton />
  }

  return (
    <div className={clsx('space-y-6', className)} {...props}>
      {/* Breadcrumb */}
      <Breadcrumb
        items={breadcrumbItems ?? defaultBreadcrumbs}
        showHomeIcon
      />

      {/* Header */}
      <div className="space-y-4">
        {/* Title row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <RectangleStackIcon className="mt-1 size-7 shrink-0 text-violet-500" />
            <div>
              <Heading level={1}>{name}</Heading>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <TrendBadge trend={trend} />
                {trendPercentage !== undefined && (
                  <span className={clsx(
                    'text-sm font-medium',
                    trend === 'growing' ? 'text-green-600 dark:text-green-400' :
                    trend === 'declining' ? 'text-red-600 dark:text-red-400' :
                    'text-zinc-500 dark:text-zinc-400'
                  )}>
                    {trendPercentage > 0 ? '+' : ''}{trendPercentage}%
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {issueCount} issues
          </span>
          <span className="text-zinc-400" aria-hidden="true">•</span>
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {totalDemand.toLocaleString()} total demand
          </span>
          <span className="text-zinc-400" aria-hidden="true">•</span>
          <span className={clsx('flex items-center gap-1', confidenceStyle.color)}>
            <SparklesIcon className="size-4" />
            {confidence}% confidence
            {onExplainConfidence && (
              <button
                type="button"
                onClick={onExplainConfidence}
                className="ml-0.5 rounded hover:text-blue-600 dark:hover:text-blue-400"
                aria-label="Explain confidence score"
              >
                <QuestionMarkCircleIcon className="size-4" />
              </button>
            )}
          </span>
        </div>

        {/* Description */}
        <Text className="max-w-3xl">{description}</Text>

        {/* Keywords */}
        {keywords.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {keywords.map((keyword) => (
              <span
                key={keyword}
                className="inline-flex items-center rounded px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800"
              >
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>

      <Divider />

      {/* Tabs */}
      <TabBar
        tabs={tabs}
        selectedId={currentTab}
        onChange={handleTabChange}
        standalone
        aria-label="Theme detail sections"
      />

      {/* Tab Content */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Main Content Area (3/5 width on desktop) */}
        <div className="lg:col-span-3 space-y-6">
          {currentTab === 'overview' && (
            <>
              {/* Demand Breakdown */}
              <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Demand Breakdown
                </h2>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="flex items-start gap-3">
                    <HandThumbUpIcon className="mt-0.5 size-5 text-zinc-400" />
                    <div>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">Total Reactions</p>
                      <p className="text-xl font-bold text-zinc-900 dark:text-white">
                        {(totalReactions ?? totalDemand).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <UserGroupIcon className="mt-0.5 size-5 text-zinc-400" />
                    <div>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">Unique Commenters</p>
                      <p className="text-xl font-bold text-zinc-900 dark:text-white">
                        {uniqueCommenters ?? '—'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <BuildingOffice2Icon className="mt-0.5 size-5 text-zinc-400" />
                    <div>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">Enterprise Indicators</p>
                      <p className="text-xl font-bold text-zinc-900 dark:text-white">
                        {enterpriseIndicatorCount ?? enterpriseUsers.length}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Enterprise Users List */}
                {enterpriseUsers.length > 0 && (
                  <div className="mt-6 rounded-lg border border-zinc-100 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800">
                    <h3 className="mb-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Enterprise Users ({enterpriseUsers.length})
                    </h3>
                    <ul className="space-y-2">
                      {enterpriseUsers.map((user, index) => (
                        <li key={index} className="flex items-center justify-between text-sm">
                          <span className="text-zinc-600 dark:text-zinc-400">
                            <span className="font-medium text-zinc-900 dark:text-white">@{user.name}</span>
                            {' '}{user.type}
                          </span>
                          <span className="text-zinc-500 dark:text-zinc-400">
                            ({user.issueCount} issue{user.issueCount !== 1 ? 's' : ''})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Top Issues by Demand */}
              <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Top Issues by Demand
                </h2>

                {displayedIssues.length > 0 ? (
                  <div className="space-y-3">
                    {displayedIssues.map((issue, index) => (
                      <button
                        key={issue.number}
                        type="button"
                        onClick={() => onIssueClick?.(issue.number)}
                        className="flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex size-6 items-center justify-center rounded-full bg-zinc-100 text-xs font-medium text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
                            {index + 1}
                          </span>
                          <div>
                            <span className="font-mono text-sm text-blue-600 dark:text-blue-400">
                              #{issue.number}
                            </span>
                            <p className="line-clamp-1 text-sm text-zinc-700 dark:text-zinc-300">
                              {issue.title}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-sm tabular-nums text-zinc-600 dark:text-zinc-400">
                            {issue.demand} <span aria-label="reactions">👍</span>
                          </span>
                          <ChevronRightIcon className="size-4 text-zinc-400" />
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <Text className="text-zinc-500">No issues in this theme yet.</Text>
                )}

                {topIssues.length > maxTopIssues && onViewAllIssues && (
                  <div className="mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-700">
                    <button
                      type="button"
                      onClick={onViewAllIssues}
                      className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      View all {issueCount} issues
                      <ChevronRightIcon className="size-4" />
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {currentTab === 'issues' && (
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Issues in this Theme
              </h2>
              <Text className="text-zinc-500">
                Issues tab content would display a full list of all {issueCount} issues
                associated with this theme, with filtering and sorting options.
              </Text>
            </div>
          )}

          {currentTab === 'demand' && (
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Demand Analysis
              </h2>
              <Text className="text-zinc-500">
                Demand analysis tab would display detailed breakdown of engagement signals,
                reaction trends, commenter analysis, and enterprise impact metrics.
              </Text>
            </div>
          )}

          {currentTab === 'related' && (
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Related Themes
              </h2>
              {relatedThemes.length > 0 ? (
                <div className="space-y-3">
                  {relatedThemes.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onRelatedThemeClick?.(theme.id)}
                      className="flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
                    >
                      <div className="flex items-center gap-3">
                        <RectangleStackIcon className="size-5 text-violet-500" />
                        <span className="font-medium text-zinc-900 dark:text-white">
                          {theme.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-zinc-500 dark:text-zinc-400">
                          {theme.sharedIssueCount} shared issue{theme.sharedIssueCount !== 1 ? 's' : ''}
                        </span>
                        <ChevronRightIcon className="size-4 text-zinc-400" />
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <Text className="text-zinc-500">No related themes found.</Text>
              )}
            </div>
          )}
        </div>

        {/* Sidebar (2/5 width on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Trend Chart */}
          {sparklineValues.length > 0 && (
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Trend (30 days)
              </h2>
              <div className="flex justify-center">
                <Sparkline data={sparklineValues} width={240} height={80} />
              </div>
              {trendPercentage !== undefined && (
                <p className={clsx(
                  'mt-4 text-center text-sm font-medium',
                  trend === 'growing' ? 'text-green-600 dark:text-green-400' :
                  trend === 'declining' ? 'text-red-600 dark:text-red-400' :
                  'text-zinc-500 dark:text-zinc-400'
                )}>
                  {trendPercentage > 0 ? '+' : ''}{trendPercentage}% from last period
                </p>
              )}
            </div>
          )}

          {/* Related Themes (sidebar preview) */}
          {relatedThemes.length > 0 && currentTab !== 'related' && (
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Related Themes
              </h2>
              <div className="space-y-3">
                {relatedThemes.slice(0, 3).map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onRelatedThemeClick?.(theme.id)}
                    className="flex w-full items-center justify-between text-left transition-colors hover:opacity-80"
                  >
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      {theme.name}
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {theme.sharedIssueCount} shared
                    </span>
                  </button>
                ))}
              </div>
              {relatedThemes.length > 3 && (
                <button
                  type="button"
                  onClick={() => handleTabChange('related')}
                  className="mt-3 inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
                >
                  View all related themes
                  <ChevronRightIcon className="size-4" />
                </button>
              )}
            </div>
          )}

          {/* Linked Goal */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Roadmap Goal
            </h2>
            {linkedGoal ? (
              <div className="flex items-center gap-3">
                <FlagIcon className="size-5 text-blue-500" />
                <div>
                  <p className="font-medium text-zinc-900 dark:text-white">{linkedGoal.name}</p>
                  {linkedGoal.targetRelease && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Target: {linkedGoal.targetRelease}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
                <LinkIcon className="size-5" />
                <span className="text-sm">Not linked to a goal</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <Divider />

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Link to Goal Dropdown */}
        {availableGoals.length > 0 && onLinkToGoal && (
          <Dropdown>
            <DropdownButton outline>
              <FlagIcon className="size-4" data-slot="icon" />
              Link to Goal
            </DropdownButton>
            <DropdownMenu anchor="bottom start">
              {availableGoals.map((goal) => (
                <DropdownItem key={goal.id} onClick={() => onLinkToGoal(goal.id)}>
                  {goal.name}
                  {goal.targetRelease && (
                    <span className="ml-2 text-xs text-zinc-500">({goal.targetRelease})</span>
                  )}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
        )}

        {onExportTheme && (
          <Button outline onClick={onExportTheme}>
            <DocumentArrowDownIcon className="size-4" data-slot="icon" />
            Export Theme
          </Button>
        )}

        {onArchiveTheme && (
          <Button outline onClick={onArchiveTheme}>
            <ArchiveBoxIcon className="size-4" data-slot="icon" />
            Archive Theme
          </Button>
        )}
      </div>
    </div>
  )
}

// =============================================================================
// Skeleton Loading Component
// =============================================================================

export interface ThemeDetailPageSkeletonProps {
  /** Whether to show tabs skeleton */
  showTabs?: boolean
}

/**
 * Skeleton loading state for Theme Detail Page
 */
export function ThemeDetailPageSkeleton({
  showTabs = true,
}: ThemeDetailPageSkeletonProps) {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading theme details">
      {/* Breadcrumb skeleton */}
      <div className="flex items-center gap-2">
        <Skeleton variant="text" width={60} height={16} />
        <Skeleton variant="text" width={16} height={16} />
        <Skeleton variant="text" width={120} height={16} />
      </div>

      {/* Header skeleton */}
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Skeleton variant="circular" width={28} height={28} />
          <div className="flex-1">
            <Skeleton variant="text" width="60%" height={32} />
            <div className="mt-2 flex items-center gap-2">
              <Skeleton variant="rounded" width={80} height={24} />
              <Skeleton variant="text" width={50} height={16} />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Skeleton variant="text" width={80} height={16} />
          <Skeleton variant="text" width={120} height={16} />
          <Skeleton variant="text" width={100} height={16} />
        </div>

        <Skeleton variant="text" width="80%" height={16} />
        <Skeleton variant="text" width="60%" height={16} />
      </div>

      <div className="h-px w-full bg-zinc-200 dark:bg-zinc-700" />

      {/* Tabs skeleton */}
      {showTabs && (
        <div className="flex gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} variant="text" width={80} height={32} />
          ))}
        </div>
      )}

      {/* Content skeleton */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-6">
          {/* Demand breakdown skeleton */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <Skeleton variant="text" width={140} height={16} className="mb-4" />
            <div className="grid gap-4 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Skeleton variant="circular" width={20} height={20} />
                  <div>
                    <Skeleton variant="text" width={80} height={14} />
                    <Skeleton variant="text" width={60} height={24} className="mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top issues skeleton */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <Skeleton variant="text" width={160} height={16} className="mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between p-3">
                  <div className="flex items-center gap-3">
                    <Skeleton variant="circular" width={24} height={24} />
                    <div>
                      <Skeleton variant="text" width={60} height={14} />
                      <Skeleton variant="text" width={200} height={16} className="mt-1" />
                    </div>
                  </div>
                  <Skeleton variant="text" width={50} height={16} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {/* Trend skeleton */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <Skeleton variant="text" width={100} height={16} className="mb-4" />
            <Skeleton variant="rectangular" width="100%" height={80} />
          </div>

          {/* Related themes skeleton */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <Skeleton variant="text" width={120} height={16} className="mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between">
                  <Skeleton variant="text" width={120} height={16} />
                  <Skeleton variant="text" width={60} height={14} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-zinc-200 dark:bg-zinc-700" />

      {/* Actions skeleton */}
      <div className="flex gap-3">
        <Skeleton variant="rounded" width={120} height={40} />
        <Skeleton variant="rounded" width={120} height={40} />
        <Skeleton variant="rounded" width={120} height={40} />
      </div>
    </div>
  )
}
