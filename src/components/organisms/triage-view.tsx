'use client'

import * as React from 'react'
import clsx from 'clsx'
import {
  ArrowLeftIcon,
  ChevronDownIcon,
  ArrowTopRightOnSquareIcon,
  TagIcon,
  UserCircleIcon,
  FlagIcon,
  XMarkIcon,
  QuestionMarkCircleIcon,
  UserIcon,
  FolderIcon,
  LinkIcon,
} from '@heroicons/react/20/solid'
import { Button } from '@/src/components/atoms/button'
import { Badge } from '@/src/components/atoms/badge'
import { Heading } from '@/src/components/atoms/heading'
import { Text } from '@/src/components/atoms/text'
import { Divider } from '@/src/components/atoms/divider'
import { Skeleton } from '@/src/components/atoms/skeleton'
import { Kbd } from '@/src/components/atoms/kbd'
import { DemandBadge, type DemandLevel } from '@/src/components/atoms/demand-badge'
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
} from '@/src/components/atoms/dropdown'
import { LivingSummary, type KeyDecision } from '@/src/components/molecules/living-summary'
import { type PriorityLevel } from '@/src/components/molecules/priority-signal-panel'
import { type RelatedIssue } from '@/src/components/molecules/related-issues-panel'

// =============================================================================
// Types
// =============================================================================

export interface TriageViewIssue {
  /** Unique issue ID */
  id: string
  /** GitHub issue number */
  issueNumber: number
  /** Issue title */
  title: string
  /** Priority level */
  priority: PriorityLevel
  /** Priority score (0-100) */
  priorityScore?: number
  /** Demand signal level */
  demandSignal?: DemandLevel
  /** Days since issue was opened */
  daysOld?: number
  /** Reaction count */
  reactionCount?: number
  /** Whether this issue is checked for bulk action */
  checked?: boolean
}

export interface TriageViewIssueDetail {
  /** Issue number */
  issueNumber: number
  /** Issue title */
  title: string
  /** Priority level */
  priority: PriorityLevel
  /** Priority score (0-100) */
  priorityScore: number
  /** AI confidence in priority (0-100) */
  priorityConfidence?: number
  /** Living summary content */
  summary: string
  /** Blockers from living summary */
  blockers?: string[]
  /** Key decisions from living summary */
  keyDecisions?: KeyDecision[]
  /** Summary last updated timestamp */
  summaryUpdatedAt?: string
  /** Summary confidence */
  summaryConfidence?: number
  /** Related issues with match percentages */
  relatedIssues?: RelatedIssue[]
  /** Theme name this issue belongs to */
  themeName?: string
  /** Theme issue count */
  themeIssueCount?: number
  /** Theme trend direction */
  themeTrend?: 'up' | 'down' | 'stable'
  /** Reporter username */
  reporterUsername?: string
  /** Reporter issue count */
  reporterIssueCount?: number
  /** Reporter PR count */
  reporterPrCount?: number
  /** Reporter contribution since */
  reporterContributorSince?: string
  /** GitHub URL */
  githubUrl?: string
  /** Available labels for action */
  availableLabels?: string[]
  /** Available assignees for action */
  availableAssignees?: Array<{ username: string; name?: string }>
  /** Available goals for linking */
  availableGoals?: Array<{ id: string; name: string }>
}

export interface TriageViewProgress {
  /** Number of issues triaged this session */
  done: number
  /** Total issues in queue */
  total: number
}

export interface TriageViewFilter {
  /** Filter ID */
  id: string
  /** Display label */
  label: string
}

export interface TriageViewSort {
  /** Sort ID */
  id: string
  /** Display label */
  label: string
}

export interface TriageViewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Queue of issues to triage */
  issues: TriageViewIssue[]
  /** Currently selected issue ID */
  selectedIssueId?: string
  /** Detailed data for selected issue */
  selectedIssueDetail?: TriageViewIssueDetail
  /** Session progress */
  progress?: TriageViewProgress
  /** IDs of checked issues for bulk actions */
  checkedIssueIds?: string[]
  /** Available filter options */
  filters?: TriageViewFilter[]
  /** Current filter ID */
  currentFilter?: string
  /** Available sort options */
  sorts?: TriageViewSort[]
  /** Current sort ID */
  currentSort?: string
  /** Loading state for queue */
  loadingQueue?: boolean
  /** Loading state for detail panel */
  loadingDetail?: boolean
  /** Callback when an issue is selected */
  onIssueSelect?: (issueId: string) => void
  /** Callback when an issue is checked/unchecked */
  onIssueCheck?: (issueId: string, checked: boolean) => void
  /** Callback when select all is toggled */
  onSelectAllToggle?: (checked: boolean) => void
  /** Callback when filter changes */
  onFilterChange?: (filterId: string) => void
  /** Callback when sort changes */
  onSortChange?: (sortId: string) => void
  /** Callback when back is clicked */
  onBack?: () => void
  /** Callback when priority "Why?" is clicked */
  onPriorityExplain?: () => void
  /** Callback when priority is overridden */
  onPriorityOverride?: (priority: PriorityLevel) => void
  /** Callback when related issue is clicked */
  onRelatedIssueClick?: (issueNumber: number) => void
  /** Callback when related issue compare is clicked */
  onRelatedIssueCompare?: (issueNumber: number) => void
  /** Callback when theme is clicked */
  onThemeClick?: () => void
  /** Label action callback */
  onLabelAction?: (label: string) => void
  /** Assign action callback */
  onAssignAction?: (username: string) => void
  /** Link to goal action callback */
  onLinkToGoalAction?: (goalId: string) => void
  /** Close issue action callback */
  onCloseAction?: () => void
  /** View on GitHub callback */
  onViewOnGitHub?: () => void
}

// =============================================================================
// Keyboard Shortcuts
// =============================================================================

const KEYBOARD_SHORTCUTS = [
  { key: 'j/k', description: 'navigate' },
  { key: 'l', description: 'label' },
  { key: 'a', description: 'assign' },
  { key: 'd', description: 'defer' },
  { key: 'c', description: 'close' },
  { key: '?', description: 'help' },
]

// =============================================================================
// Queue Item Component
// =============================================================================

interface QueueItemProps {
  issue: TriageViewIssue
  selected: boolean
  checked: boolean
  onSelect: () => void
  onCheck: (checked: boolean) => void
  showCheckbox: boolean
}

function QueueItem({
  issue,
  selected,
  checked,
  onSelect,
  onCheck,
  showCheckbox,
}: QueueItemProps) {
  const priorityColors: Record<PriorityLevel, string> = {
    high: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400',
    medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400',
    low: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400',
  }

  return (
    <div
      className={clsx(
        'flex items-start gap-2 rounded-lg border p-3 transition-colors',
        'cursor-pointer',
        selected
          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
          : 'border-zinc-200 bg-white hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800/50'
      )}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
      tabIndex={0}
      role="option"
      aria-selected={selected}
    >
      {showCheckbox && (
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => {
            e.stopPropagation()
            onCheck(e.target.checked)
          }}
          onClick={(e) => e.stopPropagation()}
          className={clsx(
            'mt-1 size-4 rounded border-zinc-300 text-blue-500',
            'focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
            'dark:border-zinc-600 dark:bg-zinc-800 dark:focus:ring-offset-zinc-900'
          )}
          aria-label={`Select issue #${issue.issueNumber}`}
        />
      )}

      {selected && (
        <span className="mt-1 text-blue-500" aria-hidden="true">▶</span>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <span className="text-sm font-medium text-zinc-900 dark:text-white">
              <span className="text-zinc-500 dark:text-zinc-400">#{issue.issueNumber}</span>{' '}
              <span className="line-clamp-1">{issue.title}</span>
            </span>
          </div>
        </div>

        <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span className={clsx('rounded px-1.5 py-0.5 text-xs font-medium', priorityColors[issue.priority])}>
            {issue.priority.toUpperCase()}
          </span>
          {issue.daysOld !== undefined && <span>{issue.daysOld}d</span>}
          {issue.reactionCount !== undefined && <span>{issue.reactionCount}👍</span>}
        </div>
      </div>
    </div>
  )
}

// =============================================================================
// Queue Panel Component
// =============================================================================

interface QueuePanelProps {
  issues: TriageViewIssue[]
  selectedIssueId?: string
  checkedIssueIds: string[]
  filters?: TriageViewFilter[]
  currentFilter?: string
  sorts?: TriageViewSort[]
  currentSort?: string
  loading?: boolean
  onIssueSelect: (issueId: string) => void
  onIssueCheck: (issueId: string, checked: boolean) => void
  onSelectAllToggle: (checked: boolean) => void
  onFilterChange?: (filterId: string) => void
  onSortChange?: (sortId: string) => void
}

function QueuePanel({
  issues,
  selectedIssueId,
  checkedIssueIds,
  filters = [],
  currentFilter,
  sorts = [],
  currentSort,
  loading,
  onIssueSelect,
  onIssueCheck,
  onSelectAllToggle,
  onFilterChange,
  onSortChange,
}: QueuePanelProps) {
  const allChecked = issues.length > 0 && checkedIssueIds.length === issues.length
  const someChecked = checkedIssueIds.length > 0 && !allChecked
  const showCheckboxes = checkedIssueIds.length > 0 || issues.length > 0

  return (
    <div className="flex h-full flex-col">
      {/* Queue header */}
      <div className="border-b border-zinc-200 p-3 dark:border-zinc-700">
        <div className="mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          QUEUE
        </div>
        <div className="flex items-center gap-2">
          {filters.length > 0 && (
            <Dropdown>
              <DropdownButton plain className="text-xs">
                {filters.find(f => f.id === currentFilter)?.label ?? 'All'}
                <ChevronDownIcon className="ml-1 size-3" />
              </DropdownButton>
              <DropdownMenu>
                {filters.map((filter) => (
                  <DropdownItem
                    key={filter.id}
                    onClick={() => onFilterChange?.(filter.id)}
                  >
                    {filter.label}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
          )}
          {sorts.length > 0 && (
            <Dropdown>
              <DropdownButton plain className="text-xs">
                {sorts.find(s => s.id === currentSort)?.label ?? 'Sort'}
                <ChevronDownIcon className="ml-1 size-3" />
              </DropdownButton>
              <DropdownMenu>
                {sorts.map((sort) => (
                  <DropdownItem
                    key={sort.id}
                    onClick={() => onSortChange?.(sort.id)}
                  >
                    {sort.label}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
          )}
        </div>
      </div>

      {/* Queue list */}
      <div
        className="flex-1 overflow-y-auto p-3"
        role="listbox"
        aria-label="Triage queue"
      >
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-700">
                <Skeleton variant="text" className="mb-2 w-3/4" />
                <Skeleton variant="text" className="w-1/2" />
              </div>
            ))}
          </div>
        ) : issues.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Text className="text-zinc-500">No issues in queue</Text>
          </div>
        ) : (
          <div className="space-y-2">
            {issues.map((issue) => (
              <QueueItem
                key={issue.id}
                issue={issue}
                selected={selectedIssueId === issue.id}
                checked={checkedIssueIds.includes(issue.id)}
                onSelect={() => onIssueSelect(issue.id)}
                onCheck={(checked) => onIssueCheck(issue.id, checked)}
                showCheckbox={showCheckboxes}
              />
            ))}
          </div>
        )}
      </div>

      {/* Select all / selection count */}
      <div className="border-t border-zinc-200 p-3 dark:border-zinc-700">
        <Divider className="mb-3" />
        <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <input
            type="checkbox"
            checked={allChecked}
            ref={(el) => {
              if (el) el.indeterminate = someChecked
            }}
            onChange={(e) => onSelectAllToggle(e.target.checked)}
            className={clsx(
              'size-4 rounded border-zinc-300 text-blue-500',
              'focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
              'dark:border-zinc-600 dark:bg-zinc-800 dark:focus:ring-offset-zinc-900'
            )}
          />
          Select all visible
        </label>
        {checkedIssueIds.length > 0 && (
          <div className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Selected: {checkedIssueIds.length}
          </div>
        )}
      </div>
    </div>
  )
}

// =============================================================================
// Detail Panel Component
// =============================================================================

interface DetailPanelProps {
  detail?: TriageViewIssueDetail
  loading?: boolean
  onPriorityExplain?: () => void
  onPriorityOverride?: (priority: PriorityLevel) => void
  onRelatedIssueClick?: (issueNumber: number) => void
  onRelatedIssueCompare?: (issueNumber: number) => void
  onThemeClick?: () => void
  onLabelAction?: (label: string) => void
  onAssignAction?: (username: string) => void
  onLinkToGoalAction?: (goalId: string) => void
  onCloseAction?: () => void
  onViewOnGitHub?: () => void
}

function DetailPanel({
  detail,
  loading,
  onPriorityExplain,
  onPriorityOverride,
  onRelatedIssueClick,
  onRelatedIssueCompare,
  onThemeClick,
  onLabelAction,
  onAssignAction,
  onLinkToGoalAction,
  onCloseAction,
  onViewOnGitHub,
}: DetailPanelProps) {
  if (loading) {
    return (
      <div className="p-6">
        <Skeleton variant="text" className="mb-4 h-8 w-3/4" />
        <Skeleton variant="text" className="mb-2 w-1/4" />
        <Skeleton variant="rectangular" className="mb-6 h-32 w-full" />
        <Skeleton variant="rectangular" className="mb-4 h-24 w-full" />
        <Skeleton variant="rectangular" className="h-20 w-full" />
      </div>
    )
  }

  if (!detail) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <div className="text-center">
          <Text className="text-zinc-500">Select an issue to view details</Text>
        </div>
      </div>
    )
  }

  const priorityColors: Record<PriorityLevel, string> = {
    high: 'text-red-700 dark:text-red-400',
    medium: 'text-yellow-700 dark:text-yellow-400',
    low: 'text-green-700 dark:text-green-400',
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6">
        {/* Issue header */}
        <div className="mb-4">
          <Heading level={2} className="text-lg">
            <span className="text-zinc-500 dark:text-zinc-400">#{detail.issueNumber}</span>{' '}
            {detail.title}
          </Heading>
        </div>

        {/* Priority indicator */}
        <div className="mb-4 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-zinc-600 dark:text-zinc-400">Priority:</span>
            <span className={clsx('text-sm font-semibold', priorityColors[detail.priority])}>
              {detail.priority.toUpperCase()}
            </span>
            {detail.priorityScore !== undefined && (
              <span className="text-sm text-zinc-500">({detail.priorityScore})</span>
            )}
          </div>
          {onPriorityExplain && (
            <button
              type="button"
              onClick={onPriorityExplain}
              className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <QuestionMarkCircleIcon className="size-3" />
              Why?
            </button>
          )}
          {onPriorityOverride && (
            <Dropdown>
              <DropdownButton plain className="text-xs">
                Override
                <ChevronDownIcon className="ml-1 size-3" />
              </DropdownButton>
              <DropdownMenu>
                <DropdownItem onClick={() => onPriorityOverride('high')}>
                  High
                </DropdownItem>
                <DropdownItem onClick={() => onPriorityOverride('medium')}>
                  Medium
                </DropdownItem>
                <DropdownItem onClick={() => onPriorityOverride('low')}>
                  Low
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          )}
        </div>

        {/* Living Summary */}
        <div className="mb-6">
          <LivingSummary
            currentState={detail.summary}
            blockers={detail.blockers}
            keyDecisions={detail.keyDecisions}
            lastUpdated={detail.summaryUpdatedAt}
            confidence={detail.summaryConfidence}
            onRelatedIssueClick={onRelatedIssueClick}
          />
        </div>

        {/* Related Issues */}
        {detail.relatedIssues && detail.relatedIssues.length > 0 && (
          <div className="mb-6">
            <div className="mb-2 text-sm font-medium uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
              Similar Issues ({detail.relatedIssues.length})
            </div>
            <div className="space-y-2 rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-900">
              {detail.relatedIssues.slice(0, 3).map((issue) => (
                <div
                  key={issue.number}
                  className="flex items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => onRelatedIssueClick?.(issue.number)}
                    className="flex items-center gap-2 text-sm text-zinc-700 hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
                  >
                    <span className={clsx(
                      'size-2 rounded-full',
                      issue.status === 'open' ? 'bg-blue-500' : 'bg-purple-500'
                    )} />
                    <span className="text-zinc-500">#{issue.number}</span>
                    <span className="line-clamp-1">{issue.title}</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <Badge color={issue.matchPercentage >= 80 ? 'green' : issue.matchPercentage >= 60 ? 'yellow' : 'zinc'}>
                      {issue.matchPercentage}%
                    </Badge>
                    {onRelatedIssueCompare && (
                      <button
                        type="button"
                        onClick={() => onRelatedIssueCompare(issue.number)}
                        className="text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400"
                      >
                        Compare
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Theme context */}
        {detail.themeName && (
          <div className="mb-4">
            <div className="mb-1 text-sm font-medium uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
              Theme
            </div>
            <button
              type="button"
              onClick={onThemeClick}
              className="flex items-center gap-2 text-sm text-zinc-700 hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
            >
              <FolderIcon className="size-4" />
              <span className="font-medium">{detail.themeName}</span>
              {detail.themeIssueCount && (
                <span className="text-zinc-500">
                  - Part of {detail.themeIssueCount}-issue theme
                  {detail.themeTrend && (
                    <>, trending {detail.themeTrend === 'up' ? '↑' : detail.themeTrend === 'down' ? '↓' : '→'}</>
                  )}
                </span>
              )}
            </button>
          </div>
        )}

        {/* Reporter context */}
        {detail.reporterUsername && (
          <div className="mb-6">
            <div className="mb-1 text-sm font-medium uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
              Reporter
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <UserIcon className="size-4" />
              <span className="font-medium">@{detail.reporterUsername}</span>
              {(detail.reporterIssueCount || detail.reporterPrCount) && (
                <span className="text-zinc-500">
                  {detail.reporterIssueCount && `${detail.reporterIssueCount} issues`}
                  {detail.reporterIssueCount && detail.reporterPrCount && ', '}
                  {detail.reporterPrCount && `${detail.reporterPrCount} PRs merged`}
                  {detail.reporterContributorSince && `, contributor since ${detail.reporterContributorSince}`}
                </span>
              )}
            </div>
          </div>
        )}

        <Divider className="my-6" />

        {/* Actions */}
        <div className="mb-4 text-sm font-medium uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
          Actions
        </div>
        <div className="flex flex-wrap gap-2">
          {detail.availableLabels && detail.availableLabels.length > 0 && (
            <Dropdown>
              <DropdownButton outline>
                <TagIcon className="size-4" data-slot="icon" />
                Label
                <ChevronDownIcon className="size-4" data-slot="icon" />
              </DropdownButton>
              <DropdownMenu>
                {detail.availableLabels.map((label) => (
                  <DropdownItem
                    key={label}
                    onClick={() => onLabelAction?.(label)}
                  >
                    {label}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
          )}

          {detail.availableAssignees && detail.availableAssignees.length > 0 && (
            <Dropdown>
              <DropdownButton outline>
                <UserCircleIcon className="size-4" data-slot="icon" />
                Assign
                <ChevronDownIcon className="size-4" data-slot="icon" />
              </DropdownButton>
              <DropdownMenu>
                {detail.availableAssignees.map((assignee) => (
                  <DropdownItem
                    key={assignee.username}
                    onClick={() => onAssignAction?.(assignee.username)}
                  >
                    @{assignee.username}
                    {assignee.name && <span className="text-zinc-500"> ({assignee.name})</span>}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
          )}

          {detail.availableGoals && detail.availableGoals.length > 0 && (
            <Dropdown>
              <DropdownButton outline>
                <FlagIcon className="size-4" data-slot="icon" />
                Link to Goal
                <ChevronDownIcon className="size-4" data-slot="icon" />
              </DropdownButton>
              <DropdownMenu>
                {detail.availableGoals.map((goal) => (
                  <DropdownItem
                    key={goal.id}
                    onClick={() => onLinkToGoalAction?.(goal.id)}
                  >
                    {goal.name}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
          )}

          {onCloseAction && (
            <Button outline onClick={onCloseAction}>
              <XMarkIcon className="size-4" data-slot="icon" />
              Close
            </Button>
          )}
        </div>

        {/* GitHub link */}
        {detail.githubUrl && (
          <div className="mt-4">
            <Button
              plain
              onClick={onViewOnGitHub}
              href={detail.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              View on GitHub
              <ArrowTopRightOnSquareIcon className="size-4" data-slot="icon" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

// =============================================================================
// Keyboard Shortcuts Bar Component
// =============================================================================

function KeyboardShortcutsBar() {
  return (
    <div className="flex items-center justify-center gap-4 border-t border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-zinc-700 dark:bg-zinc-800/50">
      <span className="text-xs text-zinc-500 dark:text-zinc-400">Keyboard:</span>
      {KEYBOARD_SHORTCUTS.map((shortcut, index) => (
        <span key={shortcut.key} className="flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-300">
          <Kbd size="xs">{shortcut.key}</Kbd>
          <span className="text-zinc-500 dark:text-zinc-400">{shortcut.description}</span>
          {index < KEYBOARD_SHORTCUTS.length - 1 && <span className="ml-2 text-zinc-300 dark:text-zinc-600">•</span>}
        </span>
      ))}
    </div>
  )
}

// =============================================================================
// Main TriageView Component
// =============================================================================

/**
 * Triage View organism - split-pane issue processing interface
 *
 * Per wireframes WF-2:
 * - Left: Scrollable queue with checkboxes
 * - Right: Selected issue detail with Living Summary
 * - Keyboard navigation: j/k, l, a, d, c
 * - Bulk selection support
 *
 * @example
 * ```tsx
 * <TriageView
 *   issues={issues}
 *   selectedIssueId="123"
 *   selectedIssueDetail={issueDetail}
 *   progress={{ done: 5, total: 34 }}
 *   onIssueSelect={(id) => setSelectedId(id)}
 *   onBack={() => navigate('/dashboard')}
 * />
 * ```
 */
export function TriageView({
  className,
  issues,
  selectedIssueId,
  selectedIssueDetail,
  progress,
  checkedIssueIds = [],
  filters = [],
  currentFilter,
  sorts = [],
  currentSort,
  loadingQueue = false,
  loadingDetail = false,
  onIssueSelect,
  onIssueCheck,
  onSelectAllToggle,
  onFilterChange,
  onSortChange,
  onBack,
  onPriorityExplain,
  onPriorityOverride,
  onRelatedIssueClick,
  onRelatedIssueCompare,
  onThemeClick,
  onLabelAction,
  onAssignAction,
  onLinkToGoalAction,
  onCloseAction,
  onViewOnGitHub,
  ...props
}: TriageViewProps) {
  // Keyboard navigation
  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // Don't handle if user is typing in an input
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      const currentIndex = issues.findIndex((i) => i.id === selectedIssueId)

      switch (event.key) {
        case 'j':
          // Navigate to next issue
          if (currentIndex < issues.length - 1 && onIssueSelect) {
            onIssueSelect(issues[currentIndex + 1].id)
          }
          break
        case 'k':
          // Navigate to previous issue
          if (currentIndex > 0 && onIssueSelect) {
            onIssueSelect(issues[currentIndex - 1].id)
          }
          break
        case 'l':
          // Open label dropdown (would need ref to button)
          break
        case 'a':
          // Open assign dropdown
          break
        case 'd':
          // Defer (not implemented in this example)
          break
        case 'c':
          // Close issue
          onCloseAction?.()
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [issues, selectedIssueId, onIssueSelect, onCloseAction])

  return (
    <div
      className={clsx('flex h-full flex-col bg-zinc-50 dark:bg-zinc-950', className)}
      {...props}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-900">
        <div className="flex items-center gap-4">
          {onBack && (
            <Button plain onClick={onBack} className="gap-2">
              <ArrowLeftIcon className="size-4" />
              Back to Dashboard
            </Button>
          )}
          <Heading level={2} className="text-lg">
            TRIAGE QUEUE
            {issues.length > 0 && (
              <span className="ml-2 text-zinc-500">({issues.length})</span>
            )}
          </Heading>
        </div>
        {progress && (
          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            {progress.done} of {progress.total} done
          </div>
        )}
      </div>

      {/* Split pane */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Queue panel */}
        <div className="w-80 shrink-0 border-r border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
          <QueuePanel
            issues={issues}
            selectedIssueId={selectedIssueId}
            checkedIssueIds={checkedIssueIds}
            filters={filters}
            currentFilter={currentFilter}
            sorts={sorts}
            currentSort={currentSort}
            loading={loadingQueue}
            onIssueSelect={(id) => onIssueSelect?.(id)}
            onIssueCheck={(id, checked) => onIssueCheck?.(id, checked)}
            onSelectAllToggle={(checked) => onSelectAllToggle?.(checked)}
            onFilterChange={onFilterChange}
            onSortChange={onSortChange}
          />
        </div>

        {/* Right: Detail panel */}
        <div className="flex-1 bg-white dark:bg-zinc-900">
          <DetailPanel
            detail={selectedIssueDetail}
            loading={loadingDetail}
            onPriorityExplain={onPriorityExplain}
            onPriorityOverride={onPriorityOverride}
            onRelatedIssueClick={onRelatedIssueClick}
            onRelatedIssueCompare={onRelatedIssueCompare}
            onThemeClick={onThemeClick}
            onLabelAction={onLabelAction}
            onAssignAction={onAssignAction}
            onLinkToGoalAction={onLinkToGoalAction}
            onCloseAction={onCloseAction}
            onViewOnGitHub={onViewOnGitHub}
          />
        </div>
      </div>

      {/* Keyboard shortcuts bar */}
      <KeyboardShortcutsBar />
    </div>
  )
}

// =============================================================================
// Loading Skeleton
// =============================================================================

export interface TriageViewSkeletonProps {
  /** Additional class names */
  className?: string
}

/**
 * Loading skeleton for TriageView
 */
export function TriageViewSkeleton({ className }: TriageViewSkeletonProps) {
  return (
    <div className={clsx('flex h-full flex-col bg-zinc-50 dark:bg-zinc-950', className)}>
      {/* Header skeleton */}
      <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-900">
        <div className="flex items-center gap-4">
          <Skeleton variant="text" className="h-6 w-32" />
          <Skeleton variant="text" className="h-6 w-40" />
        </div>
        <Skeleton variant="text" className="h-5 w-24" />
      </div>

      {/* Split pane skeleton */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Queue panel skeleton */}
        <div className="w-80 shrink-0 border-r border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-900">
          <Skeleton variant="text" className="mb-4 h-5 w-16" />
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-700">
                <Skeleton variant="text" className="mb-2 w-3/4" />
                <Skeleton variant="text" className="w-1/2" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Detail panel skeleton */}
        <div className="flex-1 bg-white p-6 dark:bg-zinc-900">
          <Skeleton variant="text" className="mb-4 h-8 w-3/4" />
          <Skeleton variant="text" className="mb-2 w-1/4" />
          <Skeleton variant="rectangular" className="mb-6 h-32 w-full" />
          <Skeleton variant="rectangular" className="mb-4 h-24 w-full" />
          <Skeleton variant="rectangular" className="h-20 w-full" />
        </div>
      </div>

      {/* Keyboard shortcuts bar skeleton */}
      <div className="flex items-center justify-center border-t border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-zinc-700 dark:bg-zinc-800/50">
        <Skeleton variant="text" className="h-4 w-96" />
      </div>
    </div>
  )
}
