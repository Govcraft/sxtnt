'use client'

import * as React from 'react'
import clsx from 'clsx'
import {
  FlagIcon,
  PencilIcon,
  ArrowPathIcon,
  ShareIcon,
  ArchiveBoxIcon,
  ChevronRightIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  RectangleStackIcon,
  UserIcon,
  CalendarIcon,
  ExclamationTriangleIcon,
  SparklesIcon,
} from '@heroicons/react/20/solid'
import { Button } from '@/src/components/atoms/button'
import { Badge } from '@/src/components/atoms/badge'
import { Heading } from '@/src/components/atoms/heading'
import { Text } from '@/src/components/atoms/text'
import { Divider } from '@/src/components/atoms/divider'
import { Skeleton } from '@/src/components/atoms/skeleton'
import { GoalProgress } from '@/src/components/atoms/progress'
import { Breadcrumb, type BreadcrumbItem } from '@/src/components/molecules/breadcrumb'
import { TabBar, type TabItem } from '@/src/components/molecules/tab-bar'
import { type GoalStatus } from '@/src/components/molecules/goal-card'

// =============================================================================
// Types
// =============================================================================

/**
 * Linked issue data for the goal
 */
export interface LinkedIssue {
  /** Issue number */
  number: number
  /** Issue title */
  title: string
  /** Whether the issue is resolved */
  resolved: boolean
  /** Issue priority */
  priority?: 'high' | 'medium' | 'low'
  /** Demand/reactions count */
  demand?: number
}

/**
 * Linked pull request data
 */
export interface LinkedPullRequest {
  /** PR number */
  number: number
  /** PR title */
  title: string
  /** PR status */
  status: 'open' | 'merged' | 'closed'
  /** Author username */
  author: string
}

/**
 * Blocker information
 */
export interface Blocker {
  /** Blocker issue number */
  issueNumber: number
  /** Blocker title */
  title: string
  /** Brief description */
  reason?: string
}

/**
 * Suggested issue for linking
 */
export interface SuggestedIssue {
  /** Issue number */
  number: number
  /** Issue title */
  title: string
  /** Match confidence percentage (0-100) */
  matchPercentage: number
}

/**
 * Activity log entry
 */
export interface ActivityEntry {
  /** Unique ID */
  id: string
  /** Activity type */
  type: 'issue_linked' | 'issue_unlinked' | 'issue_resolved' | 'pr_merged' | 'status_changed' | 'goal_updated'
  /** Description */
  description: string
  /** Timestamp */
  timestamp: Date
  /** Associated user */
  user?: string
}

export interface GoalDetailPageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Goal ID */
  id: string
  /** Goal title */
  title: string
  /** Goal description */
  description: string
  /** Current status */
  status: GoalStatus
  /** Target release or milestone */
  targetRelease?: string
  /** Owner username */
  owner?: string
  /** Progress percentage (0-100) */
  progress: number
  /** Total linked issue count */
  linkedIssueCount: number
  /** Resolved issue count */
  resolvedIssueCount: number
  /** Linked issues array */
  linkedIssues?: LinkedIssue[]
  /** Linked pull requests */
  linkedPullRequests?: LinkedPullRequest[]
  /** Blockers preventing progress */
  blockers?: Blocker[]
  /** AI-suggested issues to link */
  suggestedIssues?: SuggestedIssue[]
  /** Recent activity */
  activity?: ActivityEntry[]
  /** Loading state */
  loading?: boolean
  /** Active tab */
  activeTab?: 'issues' | 'pull-requests' | 'blockers' | 'activity'
  /** Tab change handler */
  onTabChange?: (tab: 'issues' | 'pull-requests' | 'blockers' | 'activity') => void
  /** Issue click handler */
  onIssueClick?: (issueNumber: number) => void
  /** PR click handler */
  onPullRequestClick?: (prNumber: number) => void
  /** Add issue manually handler */
  onAddIssue?: () => void
  /** Search for issues handler */
  onSearchIssues?: () => void
  /** Link from theme handler */
  onLinkFromTheme?: () => void
  /** Link selected suggested issues handler */
  onLinkSuggested?: (issueNumbers: number[]) => void
  /** Edit goal handler */
  onEditGoal?: () => void
  /** Change status handler */
  onChangeStatus?: () => void
  /** Share/export handler */
  onShareExport?: () => void
  /** Archive goal handler */
  onArchiveGoal?: () => void
  /** Breadcrumb items */
  breadcrumbItems?: BreadcrumbItem[]
}

// =============================================================================
// Status Configuration
// =============================================================================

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

// =============================================================================
// Linked Issue Item Component
// =============================================================================

interface LinkedIssueItemProps {
  issue: LinkedIssue
  onClick?: () => void
}

function LinkedIssueItem({ issue, onClick }: LinkedIssueItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
    >
      <div className="flex items-center gap-3">
        <span
          className={clsx(
            'flex size-5 items-center justify-center rounded-full text-xs',
            issue.resolved
              ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
              : 'bg-zinc-100 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500'
          )}
        >
          {issue.resolved ? '✓' : '○'}
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm text-blue-600 dark:text-blue-400">
              #{issue.number}
            </span>
            {issue.priority && (
              <Badge
                color={
                  issue.priority === 'high'
                    ? 'red'
                    : issue.priority === 'medium'
                      ? 'amber'
                      : 'zinc'
                }
              >
                {issue.priority.toUpperCase()}
              </Badge>
            )}
          </div>
          <p className="line-clamp-1 text-sm text-zinc-700 dark:text-zinc-300">
            {issue.title}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {issue.demand !== undefined && issue.demand > 0 && (
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            {issue.demand} 👍
          </span>
        )}
        <ChevronRightIcon className="size-4 text-zinc-400" />
      </div>
    </button>
  )
}

// =============================================================================
// Suggested Issue Item Component
// =============================================================================

interface SuggestedIssueItemProps {
  issue: SuggestedIssue
  selected: boolean
  onToggle: () => void
}

function SuggestedIssueItem({ issue, selected, onToggle }: SuggestedIssueItemProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
    >
      <span
        className={clsx(
          'flex size-5 items-center justify-center rounded border text-xs',
          selected
            ? 'border-blue-500 bg-blue-500 text-white'
            : 'border-zinc-300 dark:border-zinc-600'
        )}
      >
        {selected ? '✓' : ''}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm text-blue-600 dark:text-blue-400">
            #{issue.number}
          </span>
        </div>
        <p className="line-clamp-1 text-sm text-zinc-700 dark:text-zinc-300">
          {issue.title}
        </p>
      </div>
      <Badge
        color={
          issue.matchPercentage >= 80
            ? 'green'
            : issue.matchPercentage >= 60
              ? 'amber'
              : 'zinc'
        }
      >
        {issue.matchPercentage}%
      </Badge>
    </button>
  )
}

// =============================================================================
// Pull Request Item Component
// =============================================================================

interface PullRequestItemProps {
  pr: LinkedPullRequest
  onClick?: () => void
}

function PullRequestItem({ pr, onClick }: PullRequestItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
    >
      <div className="flex items-center gap-3">
        <span
          className={clsx(
            'flex size-5 items-center justify-center rounded-full text-xs',
            pr.status === 'merged'
              ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
              : pr.status === 'open'
                ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
          )}
        >
          {pr.status === 'merged' ? '⇄' : pr.status === 'open' ? '○' : '×'}
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm text-blue-600 dark:text-blue-400">
              #{pr.number}
            </span>
            <Badge
              color={
                pr.status === 'merged'
                  ? 'purple'
                  : pr.status === 'open'
                    ? 'green'
                    : 'red'
              }
            >
              {pr.status.toUpperCase()}
            </Badge>
          </div>
          <p className="line-clamp-1 text-sm text-zinc-700 dark:text-zinc-300">
            {pr.title}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-zinc-500 dark:text-zinc-400">@{pr.author}</span>
        <ChevronRightIcon className="size-4 text-zinc-400" />
      </div>
    </button>
  )
}

// =============================================================================
// Blocker Item Component
// =============================================================================

interface BlockerItemProps {
  blocker: Blocker
  onClick?: () => void
}

function BlockerItem({ blocker, onClick }: BlockerItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-left transition-colors hover:bg-amber-100 dark:border-amber-500/20 dark:bg-amber-500/10 dark:hover:bg-amber-500/20"
    >
      <ExclamationTriangleIcon className="mt-0.5 size-5 shrink-0 text-amber-500" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm text-amber-700 dark:text-amber-400">
            #{blocker.issueNumber}
          </span>
        </div>
        <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
          {blocker.title}
        </p>
        {blocker.reason && (
          <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
            {blocker.reason}
          </p>
        )}
      </div>
      <ChevronRightIcon className="mt-0.5 size-4 text-amber-500" />
    </button>
  )
}

// =============================================================================
// Activity Item Component
// =============================================================================

interface ActivityItemDisplayProps {
  entry: ActivityEntry
}

function ActivityItemDisplay({ entry }: ActivityItemDisplayProps) {
  const icons: Record<ActivityEntry['type'], typeof CheckCircleIcon> = {
    issue_linked: PlusIcon,
    issue_unlinked: ArchiveBoxIcon,
    issue_resolved: CheckCircleIcon,
    pr_merged: ArrowPathIcon,
    status_changed: FlagIcon,
    goal_updated: PencilIcon,
  }
  const Icon = icons[entry.type]

  return (
    <div className="flex items-start gap-3 py-3">
      <span className="flex size-8 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
        <Icon className="size-4 text-zinc-500 dark:text-zinc-400" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-zinc-700 dark:text-zinc-300">{entry.description}</p>
        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
          {entry.user && <span>@{entry.user} • </span>}
          {entry.timestamp.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
          })}
        </p>
      </div>
    </div>
  )
}

// =============================================================================
// Goal Detail Page Component
// =============================================================================

/**
 * Goal Detail Page organism component
 *
 * Per wireframes WF-7:
 * - Breadcrumb: Roadmap › v2.1 Performance
 * - Goal header: title, status badge, target, owner
 * - Large progress bar with percentage and issue counts
 * - Description
 * - Tabs: Linked Issues, Pull Requests, Blockers, Activity
 * - Linked issues list (✓ resolved, ○ open)
 * - AI-suggested issues panel with checkboxes
 * - Actions: Edit Goal, Change Status, Share/Export, Archive Goal
 *
 * @example
 * ```tsx
 * <GoalDetailPage
 *   id="goal-1"
 *   title="v2.1 Performance Improvements"
 *   description="Improve application performance for users with large datasets."
 *   status="in_progress"
 *   targetRelease="January 2025"
 *   owner="priya"
 *   progress={67}
 *   linkedIssueCount={12}
 *   resolvedIssueCount={8}
 *   linkedIssues={[
 *     { number: 1098, title: "CPU spike during sync", resolved: true },
 *     { number: 1235, title: "Memory leak on v2.8", resolved: false },
 *   ]}
 *   onIssueClick={(num) => navigate(`/issues/${num}`)}
 * />
 * ```
 */
export function GoalDetailPage({
  className,
  id,
  title,
  description,
  status,
  targetRelease,
  owner,
  progress,
  linkedIssueCount,
  resolvedIssueCount,
  linkedIssues = [],
  linkedPullRequests = [],
  blockers = [],
  suggestedIssues = [],
  activity = [],
  loading = false,
  activeTab,
  onTabChange,
  onIssueClick,
  onPullRequestClick,
  onAddIssue,
  onSearchIssues,
  onLinkFromTheme,
  onLinkSuggested,
  onEditGoal,
  onChangeStatus,
  onShareExport,
  onArchiveGoal,
  breadcrumbItems,
  ...props
}: GoalDetailPageProps) {
  // Internal state for tab (uncontrolled mode)
  const [internalTab, setInternalTab] = React.useState<
    'issues' | 'pull-requests' | 'blockers' | 'activity'
  >('issues')
  const currentTab = activeTab ?? internalTab

  // Selected suggested issues state
  const [selectedSuggestions, setSelectedSuggestions] = React.useState<Set<number>>(new Set())

  const handleTabChange = React.useCallback(
    (tabId: string) => {
      const tab = tabId as 'issues' | 'pull-requests' | 'blockers' | 'activity'
      if (onTabChange) {
        onTabChange(tab)
      } else {
        setInternalTab(tab)
      }
    },
    [onTabChange]
  )

  const toggleSuggestion = React.useCallback((issueNumber: number) => {
    setSelectedSuggestions((prev) => {
      const next = new Set(prev)
      if (next.has(issueNumber)) {
        next.delete(issueNumber)
      } else {
        next.add(issueNumber)
      }
      return next
    })
  }, [])

  const handleLinkSelected = React.useCallback(() => {
    if (onLinkSuggested && selectedSuggestions.size > 0) {
      onLinkSuggested(Array.from(selectedSuggestions))
      setSelectedSuggestions(new Set())
    }
  }, [onLinkSuggested, selectedSuggestions])

  // Tab configuration
  const tabs: TabItem[] = [
    { id: 'issues', label: `Linked Issues (${linkedIssueCount})` },
    { id: 'pull-requests', label: `Pull Requests (${linkedPullRequests.length})` },
    { id: 'blockers', label: `Blockers (${blockers.length})`, badge: blockers.length > 0 ? blockers.length : undefined },
    { id: 'activity', label: 'Activity' },
  ]

  // Default breadcrumbs
  const defaultBreadcrumbs: BreadcrumbItem[] = [
    { label: 'Roadmap', href: '/roadmap' },
    { label: title },
  ]

  // Status info
  const statusInfo = statusConfig[status]

  if (loading) {
    return <GoalDetailPageSkeleton />
  }

  return (
    <div className={clsx('space-y-6', className)} {...props}>
      {/* Breadcrumb */}
      <Breadcrumb items={breadcrumbItems ?? defaultBreadcrumbs} showHomeIcon />

      {/* Header */}
      <div className="space-y-4">
        {/* Title row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <FlagIcon className="mt-1 size-7 shrink-0 text-blue-500" />
            <div>
              <Heading level={1}>{title}</Heading>
            </div>
          </div>
        </div>

        {/* Metadata row */}
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Badge color={statusInfo.color}>{statusInfo.label}</Badge>
          {targetRelease && (
            <>
              <span className="text-zinc-400" aria-hidden="true">•</span>
              <span className="flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
                <CalendarIcon className="size-4" />
                Target: {targetRelease}
              </span>
            </>
          )}
          {owner && (
            <>
              <span className="text-zinc-400" aria-hidden="true">•</span>
              <span className="flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
                <UserIcon className="size-4" />
                Owner: @{owner}
              </span>
            </>
          )}
        </div>

        {/* Progress bar */}
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <GoalProgress value={progress} size="lg" showLabel />
          <p className="mt-2 text-center text-sm text-zinc-500 dark:text-zinc-400">
            {resolvedIssueCount} of {linkedIssueCount} linked issues resolved
          </p>
        </div>

        {/* Description */}
        <Text className="max-w-3xl">{description}</Text>
      </div>

      <Divider />

      {/* Tabs */}
      <TabBar
        tabs={tabs}
        selectedId={currentTab}
        onChange={handleTabChange}
        standalone
        aria-label="Goal detail sections"
      />

      {/* Tab Content */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Main Content Area (3/5 width on desktop) */}
        <div className="lg:col-span-3 space-y-6">
          {currentTab === 'issues' && (
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Linked Issues
              </h2>

              {linkedIssues.length > 0 ? (
                <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {linkedIssues.map((issue) => (
                    <LinkedIssueItem
                      key={issue.number}
                      issue={issue}
                      onClick={() => onIssueClick?.(issue.number)}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <Text className="text-zinc-500">No linked issues yet.</Text>
                </div>
              )}

              {/* Add issue action */}
              {onAddIssue && (
                <div className="mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-700">
                  <Button outline onClick={onAddIssue} className="w-full justify-center">
                    <PlusIcon className="size-4" data-slot="icon" />
                    Add Issue Manually
                  </Button>
                </div>
              )}
            </div>
          )}

          {currentTab === 'pull-requests' && (
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Pull Requests
              </h2>

              {linkedPullRequests.length > 0 ? (
                <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {linkedPullRequests.map((pr) => (
                    <PullRequestItem
                      key={pr.number}
                      pr={pr}
                      onClick={() => onPullRequestClick?.(pr.number)}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <Text className="text-zinc-500">No linked pull requests.</Text>
                </div>
              )}
            </div>
          )}

          {currentTab === 'blockers' && (
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Blockers
              </h2>

              {blockers.length > 0 ? (
                <div className="space-y-3">
                  {blockers.map((blocker) => (
                    <BlockerItem
                      key={blocker.issueNumber}
                      blocker={blocker}
                      onClick={() => onIssueClick?.(blocker.issueNumber)}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <CheckCircleIcon className="mx-auto size-12 text-green-500" />
                  <Text className="mt-2 text-zinc-500">No blockers! All clear.</Text>
                </div>
              )}
            </div>
          )}

          {currentTab === 'activity' && (
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Activity
              </h2>

              {activity.length > 0 ? (
                <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {activity.map((entry) => (
                    <ActivityItemDisplay key={entry.id} entry={entry} />
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <Text className="text-zinc-500">No activity recorded yet.</Text>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar (2/5 width on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Suggested Issues */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="mb-4 flex items-center gap-2">
              <SparklesIcon className="size-5 text-violet-500" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Suggested Additions
              </h2>
            </div>

            <Text className="mb-4 text-xs text-zinc-500">
              Based on goal description:
            </Text>

            {suggestedIssues.length > 0 ? (
              <>
                <div className="space-y-1">
                  {suggestedIssues.map((issue) => (
                    <SuggestedIssueItem
                      key={issue.number}
                      issue={issue}
                      selected={selectedSuggestions.has(issue.number)}
                      onToggle={() => toggleSuggestion(issue.number)}
                    />
                  ))}
                </div>

                {onLinkSuggested && selectedSuggestions.size > 0 && (
                  <Button
                    color="blue"
                    onClick={handleLinkSelected}
                    className="mt-4 w-full justify-center"
                  >
                    <PlusIcon className="size-4" data-slot="icon" />
                    Link Selected ({selectedSuggestions.size})
                  </Button>
                )}
              </>
            ) : (
              <div className="py-4 text-center">
                <Text className="text-zinc-500 text-sm">No suggestions available.</Text>
              </div>
            )}

            <Divider className="my-4" />

            {/* Additional actions */}
            <div className="space-y-2">
              {onSearchIssues && (
                <Button outline onClick={onSearchIssues} className="w-full justify-start">
                  <MagnifyingGlassIcon className="size-4" data-slot="icon" />
                  Search for issues
                </Button>
              )}
              {onLinkFromTheme && (
                <Button outline onClick={onLinkFromTheme} className="w-full justify-start">
                  <RectangleStackIcon className="size-4" data-slot="icon" />
                  Link from Theme
                </Button>
              )}
            </div>
          </div>

          {/* Quick Stats Card */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Quick Stats
            </h2>

            <dl className="space-y-3">
              <div className="flex items-center justify-between">
                <dt className="text-sm text-zinc-500 dark:text-zinc-400">Total Issues</dt>
                <dd className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {linkedIssueCount}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-sm text-zinc-500 dark:text-zinc-400">Resolved</dt>
                <dd className="text-sm font-semibold text-green-600 dark:text-green-400">
                  {resolvedIssueCount}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-sm text-zinc-500 dark:text-zinc-400">Open</dt>
                <dd className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {linkedIssueCount - resolvedIssueCount}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-sm text-zinc-500 dark:text-zinc-400">Pull Requests</dt>
                <dd className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {linkedPullRequests.length}
                </dd>
              </div>
              {blockers.length > 0 && (
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-amber-600 dark:text-amber-400">Blockers</dt>
                  <dd className="text-sm font-semibold text-amber-600 dark:text-amber-400">
                    {blockers.length}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>

      <Divider />

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        {onEditGoal && (
          <Button outline onClick={onEditGoal}>
            <PencilIcon className="size-4" data-slot="icon" />
            Edit Goal
          </Button>
        )}
        {onChangeStatus && (
          <Button outline onClick={onChangeStatus}>
            <ArrowPathIcon className="size-4" data-slot="icon" />
            Change Status
          </Button>
        )}
        {onShareExport && (
          <Button outline onClick={onShareExport}>
            <ShareIcon className="size-4" data-slot="icon" />
            Share/Export
          </Button>
        )}
        {onArchiveGoal && (
          <Button outline onClick={onArchiveGoal}>
            <ArchiveBoxIcon className="size-4" data-slot="icon" />
            Archive Goal
          </Button>
        )}
      </div>
    </div>
  )
}

// =============================================================================
// Skeleton Loading Component
// =============================================================================

export interface GoalDetailPageSkeletonProps {
  /** Whether to show tabs skeleton */
  showTabs?: boolean
}

/**
 * Skeleton loading state for Goal Detail Page
 */
export function GoalDetailPageSkeleton({ showTabs = true }: GoalDetailPageSkeletonProps) {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading goal details">
      {/* Breadcrumb skeleton */}
      <div className="flex items-center gap-2">
        <Skeleton variant="text" width={60} height={16} />
        <Skeleton variant="text" width={16} height={16} />
        <Skeleton variant="text" width={150} height={16} />
      </div>

      {/* Header skeleton */}
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Skeleton variant="circular" width={28} height={28} />
          <Skeleton variant="text" width="50%" height={32} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Skeleton variant="rounded" width={90} height={24} />
          <Skeleton variant="text" width={120} height={16} />
          <Skeleton variant="text" width={100} height={16} />
        </div>

        {/* Progress bar skeleton */}
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <Skeleton variant="rounded" width="100%" height={16} />
          <Skeleton variant="text" width={180} height={14} className="mx-auto mt-2" />
        </div>

        <Skeleton variant="text" width="80%" height={16} />
        <Skeleton variant="text" width="60%" height={16} />
      </div>

      <div className="h-px w-full bg-zinc-200 dark:bg-zinc-700" />

      {/* Tabs skeleton */}
      {showTabs && (
        <div className="flex gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} variant="text" width={100} height={32} />
          ))}
        </div>
      )}

      {/* Content skeleton */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-6">
          {/* Linked issues skeleton */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <Skeleton variant="text" width={120} height={16} className="mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between p-3">
                  <div className="flex items-center gap-3">
                    <Skeleton variant="circular" width={20} height={20} />
                    <div>
                      <Skeleton variant="text" width={60} height={14} />
                      <Skeleton variant="text" width={200} height={16} className="mt-1" />
                    </div>
                  </div>
                  <Skeleton variant="text" width={40} height={16} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {/* Suggested additions skeleton */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <Skeleton variant="text" width={160} height={16} className="mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-3">
                  <Skeleton variant="rounded" width={20} height={20} />
                  <div className="flex-1">
                    <Skeleton variant="text" width={60} height={14} />
                    <Skeleton variant="text" width="100%" height={16} className="mt-1" />
                  </div>
                  <Skeleton variant="rounded" width={40} height={20} />
                </div>
              ))}
            </div>
          </div>

          {/* Quick stats skeleton */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <Skeleton variant="text" width={100} height={16} className="mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between">
                  <Skeleton variant="text" width={80} height={14} />
                  <Skeleton variant="text" width={30} height={14} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-zinc-200 dark:bg-zinc-700" />

      {/* Actions skeleton */}
      <div className="flex gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} variant="rounded" width={120} height={40} />
        ))}
      </div>
    </div>
  )
}
