'use client'

import * as React from 'react'
import clsx from 'clsx'
import { ChevronRightIcon, CheckIcon, TagIcon, InboxIcon, ArchiveBoxIcon } from '@heroicons/react/20/solid'
import { Button } from '@/src/components/atoms/button'
import { IssueCard, type IssueCardProps } from '@/src/components/molecules/issue-card'

export interface TriageIssue extends Omit<IssueCardProps, 'selected' | 'onClick'> {
  /** Unique issue ID for selection tracking */
  id: string
}

export interface BulkAction {
  /** Action identifier */
  id: string
  /** Display label */
  label: string
  /** Icon component */
  icon?: React.ComponentType<{ className?: string }>
  /** Click handler receiving selected issue IDs */
  onAction: (selectedIds: string[]) => void
  /** Whether action is destructive */
  destructive?: boolean
  /** Whether action is disabled */
  disabled?: boolean
}

export interface TriageQueueProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Queue title */
  title?: string
  /** Total count (may be more than displayed items) */
  totalCount?: number
  /** Issues to display */
  issues: TriageIssue[]
  /** Selected issue IDs (controlled) */
  selectedIds?: string[]
  /** Selection change handler */
  onSelectionChange?: (selectedIds: string[]) => void
  /** Issue click handler */
  onIssueClick?: (issue: TriageIssue) => void
  /** Show all link click handler */
  onShowAll?: () => void
  /** Show all link label */
  showAllLabel?: string
  /** Bulk actions */
  bulkActions?: BulkAction[]
  /** Empty state message */
  emptyMessage?: string
  /** Empty state action */
  emptyAction?: {
    label: string
    onClick: () => void
  }
  /** Loading state */
  loading?: boolean
  /** Loading skeleton count */
  loadingCount?: number
}

/**
 * Triage Queue organism component
 *
 * Displays a queue of issues with bulk selection and actions.
 * Per design specs from component-specs-sxtnt.md:
 * - Checkbox-based multi-select
 * - Bulk actions bar appears when items selected
 * - "Select All" functionality
 * - Links to full issue list
 *
 * @example
 * ```tsx
 * <TriageQueue
 *   title="Triage Queue"
 *   totalCount={12}
 *   issues={issues}
 *   selectedIds={selected}
 *   onSelectionChange={setSelected}
 *   onIssueClick={(issue) => navigate(`/issues/${issue.id}`)}
 *   onShowAll={() => navigate('/issues?filter=triage')}
 *   bulkActions={[
 *     {
 *       id: 'mark-triaged',
 *       label: 'Mark as Triaged',
 *       icon: CheckIcon,
 *       onAction: handleMarkTriaged
 *     },
 *     {
 *       id: 'add-to-theme',
 *       label: 'Add to Theme...',
 *       icon: TagIcon,
 *       onAction: handleAddToTheme
 *     }
 *   ]}
 * />
 * ```
 */
export function TriageQueue({
  className,
  title = 'Triage Queue',
  totalCount,
  issues,
  selectedIds = [],
  onSelectionChange,
  onIssueClick,
  onShowAll,
  showAllLabel,
  bulkActions = [],
  emptyMessage = 'No issues need triage',
  emptyAction,
  loading = false,
  loadingCount = 5,
  ...props
}: TriageQueueProps) {
  const displayCount = totalCount ?? issues.length
  const hasSelection = selectedIds.length > 0
  const allSelected = issues.length > 0 && selectedIds.length === issues.length

  // Toggle individual issue selection
  const toggleSelection = (id: string) => {
    if (!onSelectionChange) return

    if (selectedIds.includes(id)) {
      onSelectionChange(selectedIds.filter((i) => i !== id))
    } else {
      onSelectionChange([...selectedIds, id])
    }
  }

  // Select all / deselect all
  const toggleSelectAll = () => {
    if (!onSelectionChange) return

    if (allSelected) {
      onSelectionChange([])
    } else {
      onSelectionChange(issues.map((i) => i.id))
    }
  }

  // Checkbox component
  const Checkbox = ({
    checked,
    indeterminate,
    onChange,
    label,
  }: {
    checked: boolean
    indeterminate?: boolean
    onChange: () => void
    label: string
  }) => {
    const ref = React.useRef<HTMLInputElement>(null)

    React.useEffect(() => {
      if (ref.current) {
        ref.current.indeterminate = indeterminate ?? false
      }
    }, [indeterminate])

    return (
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          ref={ref}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className={clsx(
            'size-4 rounded border-zinc-300 text-blue-500',
            'focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
            'dark:border-zinc-600 dark:bg-zinc-800 dark:focus:ring-offset-zinc-900'
          )}
          aria-label={label}
        />
        <span className="sr-only">{label}</span>
      </label>
    )
  }

  return (
    <div className={clsx('space-y-4', className)} {...props}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            {title}
          </h2>
          <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-sm font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {displayCount}
          </span>
        </div>
        {onShowAll && displayCount > issues.length && (
          <button
            type="button"
            onClick={onShowAll}
            className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            {showAllLabel ?? `Show all ${displayCount}`}
            <ChevronRightIcon className="size-4" />
          </button>
        )}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="space-y-3">
          {Array.from({ length: loadingCount }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800"
              style={{ height: '120px' }}
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && issues.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-12 text-center dark:border-zinc-700 dark:bg-zinc-800/50">
          <InboxIcon className="size-12 text-zinc-400" />
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">{emptyMessage}</p>
          {emptyAction && (
            <Button className="mt-4" onClick={emptyAction.onClick}>
              {emptyAction.label}
            </Button>
          )}
        </div>
      )}

      {/* Issue list with selection */}
      {!loading && issues.length > 0 && (
        <>
          {/* Select all row */}
          {onSelectionChange && (
            <div className="flex items-center gap-3 rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/50">
              <Checkbox
                checked={allSelected}
                indeterminate={hasSelection && !allSelected}
                onChange={toggleSelectAll}
                label={allSelected ? 'Deselect all' : 'Select all'}
              />
              <button
                type="button"
                onClick={toggleSelectAll}
                className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              >
                {allSelected ? 'Deselect all' : 'Select all'}
              </button>
              {hasSelection && (
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  ({selectedIds.length} selected)
                </span>
              )}
            </div>
          )}

          {/* Issues */}
          <div className="space-y-3">
            {issues.map((issue) => {
              const isSelected = selectedIds.includes(issue.id)
              return (
                <div key={issue.id} className="flex items-start gap-3">
                  {onSelectionChange && (
                    <div className="pt-4">
                      <Checkbox
                        checked={isSelected}
                        onChange={() => toggleSelection(issue.id)}
                        label={`Select issue #${issue.issueNumber}`}
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <IssueCard
                      {...issue}
                      selected={isSelected}
                      onClick={() => onIssueClick?.(issue)}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Bulk actions bar */}
          {hasSelection && bulkActions.length > 0 && (
            <div
              className={clsx(
                'sticky bottom-4 mx-auto max-w-lg',
                'flex items-center justify-center gap-2',
                'rounded-full bg-zinc-900 px-4 py-2 shadow-lg',
                'dark:bg-zinc-700'
              )}
            >
              <span className="text-sm text-white">
                {selectedIds.length} selected
              </span>
              <div className="mx-2 h-4 w-px bg-zinc-600" />
              {bulkActions.map((action) => (
                <Button
                  key={action.id}
                  onClick={() => action.onAction(selectedIds)}
                  disabled={action.disabled}
                  color={action.destructive ? 'red' : 'white'}
                  className="text-sm"
                >
                  {action.icon && <action.icon className="size-4" data-slot="icon" />}
                  {action.label}
                </Button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

// Default bulk actions factory
export function createDefaultBulkActions(handlers: {
  onMarkTriaged?: (ids: string[]) => void
  onAddToTheme?: (ids: string[]) => void
  onArchive?: (ids: string[]) => void
}): BulkAction[] {
  const actions: BulkAction[] = []

  if (handlers.onMarkTriaged) {
    actions.push({
      id: 'mark-triaged',
      label: 'Mark Triaged',
      icon: CheckIcon,
      onAction: handlers.onMarkTriaged,
    })
  }

  if (handlers.onAddToTheme) {
    actions.push({
      id: 'add-to-theme',
      label: 'Add to Theme',
      icon: TagIcon,
      onAction: handlers.onAddToTheme,
    })
  }

  if (handlers.onArchive) {
    actions.push({
      id: 'archive',
      label: 'Archive',
      icon: ArchiveBoxIcon,
      onAction: handlers.onArchive,
      destructive: true,
    })
  }

  return actions
}
