'use client'

import * as React from 'react'
import clsx from 'clsx'
import {
  PlusIcon,
  ChevronDownIcon,
  ArrowsUpDownIcon,
  FunnelIcon,
  EyeSlashIcon,
  EyeIcon,
} from '@heroicons/react/20/solid'
import { Button } from '@/src/components/atoms/button'
import { GoalCard, type GoalStatus, type GoalCardProps } from '@/src/components/molecules/goal-card'
import { TabBar, TabBarSkeleton, type TabItem } from '@/src/components/molecules/tab-bar'
import { GoalsEmpty } from '@/src/components/molecules/empty-state'
import { Skeleton } from '@/src/components/atoms/skeleton'
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
  DropdownDivider,
} from '@/src/components/atoms/dropdown'

// =============================================================================
// Types
// =============================================================================

/**
 * Goal data structure for the Roadmap Page
 */
export interface Goal extends Omit<GoalCardProps, 'onClick' | 'selected'> {
  /** Unique goal ID */
  id: string
  /** Creation date for sorting */
  createdAt?: Date
  /** Last activity date for sorting */
  lastActivityAt?: Date
}

/**
 * Sort options for goals
 */
export type GoalSortOption =
  | 'name-asc'
  | 'name-desc'
  | 'progress-asc'
  | 'progress-desc'
  | 'issues-asc'
  | 'issues-desc'
  | 'recent'

/**
 * Filter options for goal status
 */
export type GoalFilterOption = 'all' | GoalStatus

/**
 * View mode for displaying goals
 */
export type RoadmapViewMode = 'kanban' | 'list'

export interface RoadmapPageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** All goals to display */
  goals: Goal[]
  /** Loading state */
  loading?: boolean
  /** Currently active tab */
  activeTab?: 'goals' | 'releases'
  /** Default tab if activeTab is not controlled */
  defaultTab?: 'goals' | 'releases'
  /** Current sort option */
  sortBy?: GoalSortOption
  /** Current status filter */
  filterBy?: GoalFilterOption
  /** View mode (kanban or list) */
  viewMode?: RoadmapViewMode
  /** Tab change handler */
  onTabChange?: (tab: 'goals' | 'releases') => void
  /** Goal click handler */
  onGoalClick?: (goal: Goal) => void
  /** New goal button click handler */
  onNewGoal?: () => void
  /** Sort change handler */
  onSortChange?: (sort: GoalSortOption) => void
  /** Filter change handler */
  onFilterChange?: (filter: GoalFilterOption) => void
  /** View mode change handler */
  onViewModeChange?: (mode: RoadmapViewMode) => void
  /** Learn more handler (for empty state) */
  onLearnMore?: () => void
  /** Whether to show archived goals */
  showArchived?: boolean
  /** Toggle show archived handler */
  onToggleArchived?: () => void
  /** Page title */
  title?: string
  /** Hide the header section */
  hideHeader?: boolean
  /** Hide filter/sort controls */
  hideControls?: boolean
}

// =============================================================================
// Helper Functions
// =============================================================================

const sortLabels: Record<GoalSortOption, string> = {
  'name-asc': 'Name (A-Z)',
  'name-desc': 'Name (Z-A)',
  'progress-asc': 'Progress (Low to High)',
  'progress-desc': 'Progress (High to Low)',
  'issues-asc': 'Issues (Low to High)',
  'issues-desc': 'Issues (High to Low)',
  recent: 'Most Recent',
}

const filterLabels: Record<GoalFilterOption, string> = {
  all: 'All Status',
  planned: 'Planned',
  in_progress: 'In Progress',
  completed: 'Completed',
  deferred: 'Deferred',
}

const statusOrder: GoalStatus[] = ['in_progress', 'planned', 'completed', 'deferred']

function sortGoals(goals: Goal[], sortBy: GoalSortOption): Goal[] {
  const sorted = [...goals]

  switch (sortBy) {
    case 'name-asc':
      return sorted.sort((a, b) => a.title.localeCompare(b.title))
    case 'name-desc':
      return sorted.sort((a, b) => b.title.localeCompare(a.title))
    case 'progress-asc':
      return sorted.sort((a, b) => (a.progress ?? 0) - (b.progress ?? 0))
    case 'progress-desc':
      return sorted.sort((a, b) => (b.progress ?? 0) - (a.progress ?? 0))
    case 'issues-asc':
      return sorted.sort((a, b) => (a.linkedIssueCount ?? 0) - (b.linkedIssueCount ?? 0))
    case 'issues-desc':
      return sorted.sort((a, b) => (b.linkedIssueCount ?? 0) - (a.linkedIssueCount ?? 0))
    case 'recent':
      return sorted.sort((a, b) => {
        const dateA = a.lastActivityAt ?? a.createdAt ?? new Date(0)
        const dateB = b.lastActivityAt ?? b.createdAt ?? new Date(0)
        return dateB.getTime() - dateA.getTime()
      })
    default:
      return sorted
  }
}

function filterGoals(goals: Goal[], filter: GoalFilterOption): Goal[] {
  if (filter === 'all') return goals
  return goals.filter((goal) => goal.status === filter)
}

function groupGoalsByStatus(goals: Goal[]): Record<GoalStatus, Goal[]> {
  const grouped: Record<GoalStatus, Goal[]> = {
    planned: [],
    in_progress: [],
    completed: [],
    deferred: [],
  }

  for (const goal of goals) {
    grouped[goal.status].push(goal)
  }

  return grouped
}

// =============================================================================
// Kanban Column Component
// =============================================================================

interface KanbanColumnProps {
  status: GoalStatus
  goals: Goal[]
  onGoalClick?: (goal: Goal) => void
  onAddGoal?: () => void
}

const columnConfig: Record<GoalStatus, { title: string; color: string }> = {
  planned: { title: 'Planned', color: 'zinc' },
  in_progress: { title: 'In Progress', color: 'blue' },
  completed: { title: 'Completed', color: 'green' },
  deferred: { title: 'Deferred', color: 'amber' },
}

function KanbanColumn({ status, goals, onGoalClick, onAddGoal }: KanbanColumnProps) {
  const config = columnConfig[status]

  return (
    <div className="flex min-h-[400px] flex-col">
      {/* Column Header */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {config.title}
          </h3>
          <span className="inline-flex items-center justify-center rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {goals.length}
          </span>
        </div>
        {status === 'planned' && onAddGoal && (
          <Button plain onClick={onAddGoal} className="text-zinc-500 hover:text-zinc-700">
            <PlusIcon className="size-4" />
          </Button>
        )}
      </div>

      {/* Column Content */}
      <div className="flex flex-1 flex-col gap-3 rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/50">
        {goals.length === 0 ? (
          <div className="flex flex-1 items-center justify-center text-sm text-zinc-400 dark:text-zinc-500">
            No {config.title.toLowerCase()} goals
          </div>
        ) : (
          goals.map((goal) => (
            <GoalCard
              key={goal.id}
              title={goal.title}
              description={goal.description}
              status={goal.status}
              linkedIssueCount={goal.linkedIssueCount}
              linkedPRCount={goal.linkedPRCount}
              progress={goal.progress}
              targetRelease={goal.targetRelease}
              blockerMessage={goal.blockerMessage}
              onClick={onGoalClick ? () => onGoalClick(goal) : undefined}
            />
          ))
        )}

        {/* Add Goal at bottom of Planned column */}
        {status === 'planned' && goals.length > 0 && onAddGoal && (
          <Button outline onClick={onAddGoal} className="mt-auto w-full justify-center">
            <PlusIcon className="size-4" />
            Add Goal
          </Button>
        )}
      </div>
    </div>
  )
}

// =============================================================================
// List View Component
// =============================================================================

interface ListViewProps {
  goals: Goal[]
  onGoalClick?: (goal: Goal) => void
}

function ListView({ goals, onGoalClick }: ListViewProps) {
  const groupedGoals = groupGoalsByStatus(goals)

  return (
    <div className="space-y-8">
      {statusOrder.map((status) => {
        const statusGoals = groupedGoals[status]
        if (statusGoals.length === 0) return null

        const config = columnConfig[status]
        return (
          <div key={status}>
            <div className="mb-3 flex items-center gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {config.title}
              </h3>
              <span className="inline-flex items-center justify-center rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {statusGoals.length}
              </span>
            </div>
            <div className="space-y-3">
              {statusGoals.map((goal) => (
                <GoalCard
                  key={goal.id}
                  title={goal.title}
                  description={goal.description}
                  status={goal.status}
                  linkedIssueCount={goal.linkedIssueCount}
                  linkedPRCount={goal.linkedPRCount}
                  progress={goal.progress}
                  targetRelease={goal.targetRelease}
                  blockerMessage={goal.blockerMessage}
                  onClick={onGoalClick ? () => onGoalClick(goal) : undefined}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// =============================================================================
// Roadmap Page Component
// =============================================================================

/**
 * Roadmap Page organism component
 *
 * Displays a kanban-style view of project goals with columns for each status.
 * Supports filtering, sorting, and both kanban and list views.
 *
 * Per wireframes WF-6:
 * - 3-column kanban: Planned | In Progress | Completed
 * - Goal cards with progress bars
 * - Add goal actions
 * - Status filtering
 *
 * Per screen-mockups §4:
 * - Tab navigation: Goals, Releases
 * - Sort/filter controls
 * - Goal card with progress bar
 *
 * @example
 * ```tsx
 * <RoadmapPage
 *   goals={goals}
 *   activeTab="goals"
 *   onTabChange={(tab) => setTab(tab)}
 *   onGoalClick={(goal) => navigate(`/goals/${goal.id}`)}
 *   onNewGoal={() => setShowNewGoalModal(true)}
 *   sortBy="progress-desc"
 *   onSortChange={(sort) => setSort(sort)}
 * />
 * ```
 */
export function RoadmapPage({
  className,
  goals,
  loading = false,
  activeTab,
  defaultTab = 'goals',
  sortBy = 'recent',
  filterBy = 'all',
  viewMode = 'kanban',
  onTabChange,
  onGoalClick,
  onNewGoal,
  onSortChange,
  onFilterChange,
  onViewModeChange,
  onLearnMore,
  showArchived = false,
  onToggleArchived,
  title = 'Roadmap',
  hideHeader = false,
  hideControls = false,
  ...props
}: RoadmapPageProps) {
  // Internal state for uncontrolled mode
  const [internalTab, setInternalTab] = React.useState<'goals' | 'releases'>(defaultTab)
  const [internalSortBy, setInternalSortBy] = React.useState<GoalSortOption>(sortBy)
  const [internalFilterBy, setInternalFilterBy] = React.useState<GoalFilterOption>(filterBy)
  const [internalViewMode, setInternalViewMode] = React.useState<RoadmapViewMode>(viewMode)

  // Use controlled or internal state
  const currentTab = activeTab ?? internalTab
  const currentSortBy = onSortChange ? sortBy : internalSortBy
  const currentFilterBy = onFilterChange ? filterBy : internalFilterBy
  const currentViewMode = onViewModeChange ? viewMode : internalViewMode

  // Handle tab change
  const handleTabChange = React.useCallback(
    (tabId: string) => {
      const tab = tabId as 'goals' | 'releases'
      if (onTabChange) {
        onTabChange(tab)
      } else {
        setInternalTab(tab)
      }
    },
    [onTabChange]
  )

  // Handle sort change
  const handleSortChange = React.useCallback(
    (sort: GoalSortOption) => {
      if (onSortChange) {
        onSortChange(sort)
      } else {
        setInternalSortBy(sort)
      }
    },
    [onSortChange]
  )

  // Handle filter change
  const handleFilterChange = React.useCallback(
    (filter: GoalFilterOption) => {
      if (onFilterChange) {
        onFilterChange(filter)
      } else {
        setInternalFilterBy(filter)
      }
    },
    [onFilterChange]
  )

  // Handle view mode change
  const handleViewModeChange = React.useCallback(
    (mode: RoadmapViewMode) => {
      if (onViewModeChange) {
        onViewModeChange(mode)
      } else {
        setInternalViewMode(mode)
      }
    },
    [onViewModeChange]
  )

  // Filter out deferred goals if not showing archived
  const visibleGoals = React.useMemo(() => {
    if (showArchived) return goals
    return goals.filter((goal) => goal.status !== 'deferred')
  }, [goals, showArchived])

  // Apply filters and sorting
  const filteredGoals = React.useMemo(() => {
    return filterGoals(visibleGoals, currentFilterBy)
  }, [visibleGoals, currentFilterBy])

  const sortedGoals = React.useMemo(() => {
    return sortGoals(filteredGoals, currentSortBy)
  }, [filteredGoals, currentSortBy])

  // Group goals by status for kanban view
  const groupedGoals = React.useMemo(() => {
    return groupGoalsByStatus(sortedGoals)
  }, [sortedGoals])

  // Count goals by status for badges
  const counts = React.useMemo(() => {
    return {
      goals: visibleGoals.length,
      releases: 0, // Future feature
    }
  }, [visibleGoals])

  // Tab configuration
  const tabs: TabItem[] = [
    { id: 'goals', label: 'Goals', badge: counts.goals },
    { id: 'releases', label: 'Releases', badge: counts.releases, disabled: true },
  ]

  // Empty state check
  const isEmpty = sortedGoals.length === 0 && !loading

  // Kanban columns to display (exclude deferred from main kanban unless showing archived)
  const kanbanStatuses: GoalStatus[] = showArchived
    ? ['planned', 'in_progress', 'completed', 'deferred']
    : ['planned', 'in_progress', 'completed']

  return (
    <div className={clsx('space-y-6', className)} {...props}>
      {/* Header */}
      {!hideHeader && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">{title}</h1>
          {onNewGoal && (
            <Button color="blue" onClick={onNewGoal}>
              <PlusIcon className="size-5" data-slot="icon" />
              New Goal
            </Button>
          )}
        </div>
      )}

      {/* Tabs */}
      {loading ? (
        <TabBarSkeleton tabCount={2} />
      ) : (
        <TabBar
          tabs={tabs}
          selectedId={currentTab}
          onChange={handleTabChange}
          standalone
          aria-label="Roadmap view type"
        />
      )}

      {/* Controls */}
      {!hideControls && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Dropdown>
              <DropdownButton outline className="min-w-[140px] justify-between">
                <span className="flex items-center gap-2">
                  <FunnelIcon className="size-4" />
                  {filterLabels[currentFilterBy]}
                </span>
                <ChevronDownIcon className="size-4" />
              </DropdownButton>
              <DropdownMenu anchor="bottom start">
                {(Object.keys(filterLabels) as GoalFilterOption[]).map((option) => (
                  <DropdownItem
                    key={option}
                    onClick={() => handleFilterChange(option)}
                  >
                    {filterLabels[option]}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>

            {/* Toggle Archived/Deferred */}
            {onToggleArchived && (
              <Button
                outline
                onClick={onToggleArchived}
                className="flex items-center gap-2"
              >
                {showArchived ? (
                  <EyeSlashIcon className="size-4" />
                ) : (
                  <EyeIcon className="size-4" />
                )}
                {showArchived ? 'Hide Deferred' : 'Show Deferred'}
              </Button>
            )}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Sort by:</span>
            <Dropdown>
              <DropdownButton outline className="min-w-[180px] justify-between">
                <span className="flex items-center gap-2">
                  <ArrowsUpDownIcon className="size-4" />
                  {sortLabels[currentSortBy]}
                </span>
                <ChevronDownIcon className="size-4" />
              </DropdownButton>
              <DropdownMenu anchor="bottom end">
                {(Object.keys(sortLabels) as GoalSortOption[]).map((option) => (
                  <DropdownItem
                    key={option}
                    onClick={() => handleSortChange(option)}
                  >
                    {sortLabels[option]}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && <RoadmapPageSkeleton viewMode={currentViewMode} />}

      {/* Empty State */}
      {isEmpty && (
        <GoalsEmpty
          onCreateGoal={onNewGoal}
          onLearnMore={onLearnMore}
        />
      )}

      {/* Goals Content */}
      {!loading && !isEmpty && currentTab === 'goals' && (
        <>
          {currentViewMode === 'kanban' ? (
            <div
              className={clsx(
                'grid gap-4',
                kanbanStatuses.length === 4
                  ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4'
                  : 'grid-cols-1 md:grid-cols-3'
              )}
              role="region"
              aria-label="Goals kanban board"
            >
              {kanbanStatuses.map((status) => (
                <KanbanColumn
                  key={status}
                  status={status}
                  goals={groupedGoals[status]}
                  onGoalClick={onGoalClick}
                  onAddGoal={status === 'planned' ? onNewGoal : undefined}
                />
              ))}
            </div>
          ) : (
            <ListView goals={sortedGoals} onGoalClick={onGoalClick} />
          )}

          {/* Results count */}
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            {sortedGoals.length} {sortedGoals.length === 1 ? 'goal' : 'goals'}
            {currentFilterBy !== 'all' && ` (${filterLabels[currentFilterBy]})`}
          </p>
        </>
      )}

      {/* Releases Tab Content (Future) */}
      {!loading && currentTab === 'releases' && (
        <div className="py-16 text-center">
          <p className="text-zinc-500 dark:text-zinc-400">
            Releases view coming soon
          </p>
        </div>
      )}
    </div>
  )
}

// =============================================================================
// Skeleton Loading Component
// =============================================================================

export interface RoadmapPageSkeletonProps {
  /** Number of columns to show in kanban view */
  columnCount?: number
  /** Number of skeleton cards per column */
  cardsPerColumn?: number
  /** Whether to show the header skeleton */
  showHeader?: boolean
  /** Whether to show the controls skeleton */
  showControls?: boolean
  /** View mode */
  viewMode?: RoadmapViewMode
}

/**
 * Skeleton loading state for Roadmap Page
 */
export function RoadmapPageSkeleton({
  columnCount = 3,
  cardsPerColumn = 2,
  showHeader = false,
  showControls = false,
  viewMode = 'kanban',
}: RoadmapPageSkeletonProps) {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading roadmap">
      {/* Header skeleton */}
      {showHeader && (
        <div className="flex items-center justify-between">
          <Skeleton variant="text" width={120} height={32} />
          <Skeleton variant="rounded" width={120} height={40} />
        </div>
      )}

      {/* Controls skeleton */}
      {showControls && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton variant="rounded" width={140} height={40} />
            <Skeleton variant="rounded" width={140} height={40} />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton variant="text" width={50} height={16} />
            <Skeleton variant="rounded" width={180} height={40} />
          </div>
        </div>
      )}

      {/* Content skeleton */}
      {viewMode === 'kanban' ? (
        <div className={clsx('grid gap-4', columnCount === 4 ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4' : 'grid-cols-1 md:grid-cols-3')}>
          {Array.from({ length: columnCount }).map((_, colIndex) => (
            <div key={colIndex} className="flex flex-col">
              {/* Column header skeleton */}
              <div className="mb-3 flex items-center gap-2">
                <Skeleton variant="text" width={80} height={16} />
                <Skeleton variant="rounded" width={24} height={18} />
              </div>

              {/* Column content skeleton */}
              <div className="flex flex-1 flex-col gap-3 rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/50">
                {Array.from({ length: cardsPerColumn }).map((_, cardIndex) => (
                  <GoalCardSkeleton key={cardIndex} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {Array.from({ length: 3 }).map((_, groupIndex) => (
            <div key={groupIndex}>
              <div className="mb-3 flex items-center gap-2">
                <Skeleton variant="text" width={80} height={16} />
                <Skeleton variant="rounded" width={24} height={18} />
              </div>
              <div className="space-y-3">
                {Array.from({ length: cardsPerColumn }).map((_, cardIndex) => (
                  <GoalCardSkeleton key={cardIndex} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * Skeleton for individual goal card
 */
function GoalCardSkeleton() {
  return (
    <div
      className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
      role="status"
      aria-label="Loading goal"
    >
      {/* Header: Title and status */}
      <div className="flex items-start justify-between gap-3">
        <Skeleton variant="text" width="60%" height={20} />
        <Skeleton variant="rounded" width={80} height={20} />
      </div>

      {/* Progress bar */}
      <div className="mt-3">
        <Skeleton variant="rounded" width="100%" height={8} />
      </div>

      {/* Metadata */}
      <div className="mt-3 flex items-center gap-4">
        <Skeleton variant="text" width={70} height={14} />
        <Skeleton variant="text" width={50} height={14} />
        <Skeleton variant="text" width={60} height={14} />
      </div>
    </div>
  )
}
