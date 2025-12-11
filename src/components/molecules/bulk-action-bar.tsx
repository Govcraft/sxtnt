'use client'

import * as React from 'react'
import clsx from 'clsx'
import {
  TagIcon,
  UserCircleIcon,
  FlagIcon,
  XMarkIcon,
  ChevronDownIcon,
  DocumentDuplicateIcon,
  ArrowRightStartOnRectangleIcon,
} from '@heroicons/react/20/solid'
import { Button } from '@/src/components/atoms/button'
import { Kbd } from '@/src/components/atoms/kbd'
import { Skeleton } from '@/src/components/atoms/skeleton'
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
  DropdownDivider,
  DropdownLabel,
} from '@/src/components/atoms/dropdown'

// =============================================================================
// Types
// =============================================================================

export interface BulkActionLabel {
  /** Label ID */
  id: string
  /** Display name */
  name: string
  /** Optional color (hex or Tailwind color name) */
  color?: string
}

export interface BulkActionAssignee {
  /** GitHub username */
  username: string
  /** Display name */
  name?: string
  /** Avatar URL */
  avatarUrl?: string
}

export interface BulkActionGoal {
  /** Goal ID */
  id: string
  /** Goal name */
  name: string
  /** Target release */
  targetRelease?: string
}

export interface BulkActionBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of selected items */
  selectedCount: number
  /** Array of selected issue IDs */
  selectedIds: string[]
  /** Available labels for the Label action */
  availableLabels?: BulkActionLabel[]
  /** Available assignees for the Assign action */
  availableAssignees?: BulkActionAssignee[]
  /** Available goals for the Link to Goal action */
  availableGoals?: BulkActionGoal[]
  /** Whether bulk merge is allowed (requires 2+ selections) */
  allowMerge?: boolean
  /** Whether close action is available */
  allowClose?: boolean
  /** Callback when label is applied */
  onLabel?: (labelId: string) => void
  /** Callback when assignee is assigned */
  onAssign?: (username: string) => void
  /** Callback when linked to goal */
  onLinkToGoal?: (goalId: string) => void
  /** Callback when merge duplicates is clicked */
  onMergeDuplicates?: () => void
  /** Callback when close is clicked */
  onClose?: () => void
  /** Callback when clear selection is clicked */
  onClearSelection: () => void
  /** Whether the bar is in a loading state */
  loading?: boolean
}

// =============================================================================
// Label Color Dot Component
// =============================================================================

function LabelColorDot({ color }: { color?: string }) {
  if (!color) return null

  // Support hex colors or Tailwind color names
  const style = color.startsWith('#') ? { backgroundColor: color } : undefined
  const className = color.startsWith('#')
    ? 'size-3 rounded-full shrink-0'
    : clsx('size-3 rounded-full shrink-0', `bg-${color}-500`)

  return <span className={className} style={style} aria-hidden="true" />
}

// =============================================================================
// Bulk Action Bar Component
// =============================================================================

/**
 * Bulk Action Bar molecule component for multi-select operations
 *
 * Per wireframes WF-12:
 * - Appears when items are selected in any list view
 * - Provides actions: Label, Assign, Link to Goal, Merge Duplicates, Close
 * - Clear selection with Esc key support
 * - Shows selection count
 *
 * @example
 * ```tsx
 * <BulkActionBar
 *   selectedCount={4}
 *   selectedIds={['1', '2', '3', '4']}
 *   availableLabels={[{ id: 'bug', name: 'bug', color: '#d73a4a' }]}
 *   availableAssignees={[{ username: 'octocat', name: 'The Octocat' }]}
 *   availableGoals={[{ id: 'v2.1', name: 'v2.1 Release' }]}
 *   onLabel={(labelId) => applyLabel(labelId)}
 *   onAssign={(username) => assignIssues(username)}
 *   onLinkToGoal={(goalId) => linkToGoal(goalId)}
 *   onMergeDuplicates={() => openMergeModal()}
 *   onClose={() => closeIssues()}
 *   onClearSelection={() => clearSelection()}
 * />
 * ```
 */
export function BulkActionBar({
  className,
  selectedCount,
  selectedIds,
  availableLabels = [],
  availableAssignees = [],
  availableGoals = [],
  allowMerge = true,
  allowClose = true,
  onLabel,
  onAssign,
  onLinkToGoal,
  onMergeDuplicates,
  onClose,
  onClearSelection,
  loading = false,
  ...props
}: BulkActionBarProps) {
  // Handle Escape key to clear selection
  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && selectedCount > 0) {
        event.preventDefault()
        onClearSelection()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedCount, onClearSelection])

  // Don't render if nothing is selected
  if (selectedCount === 0) {
    return null
  }

  const canMerge = allowMerge && selectedCount >= 2

  return (
    <div
      className={clsx(
        // Layout
        'flex items-center gap-4 px-4 py-3',
        // Background and border
        'border-t border-zinc-200 bg-slate-100',
        'dark:border-zinc-700 dark:bg-zinc-800',
        // Animation
        'animate-in slide-in-from-bottom-2 duration-200',
        className
      )}
      role="toolbar"
      aria-label={`Bulk actions for ${selectedCount} selected items`}
      {...props}
    >
      {/* Selection count */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {selectedCount} selected
        </span>
      </div>

      {/* Divider */}
      <div className="h-5 w-px bg-zinc-300 dark:bg-zinc-600" aria-hidden="true" />

      {/* Action buttons */}
      <div className="flex flex-1 flex-wrap items-center gap-2">
        {/* Label action */}
        {availableLabels.length > 0 && onLabel && (
          <Dropdown>
            <DropdownButton outline disabled={loading}>
              <TagIcon className="size-4" data-slot="icon" />
              Label
              <ChevronDownIcon className="size-4" data-slot="icon" />
            </DropdownButton>
            <DropdownMenu anchor="bottom start">
              <DropdownLabel>Apply label to {selectedCount} issues</DropdownLabel>
              <DropdownDivider />
              {availableLabels.map((label) => (
                <DropdownItem key={label.id} onClick={() => onLabel(label.id)}>
                  <LabelColorDot color={label.color} />
                  {label.name}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
        )}

        {/* Assign action */}
        {availableAssignees.length > 0 && onAssign && (
          <Dropdown>
            <DropdownButton outline disabled={loading}>
              <UserCircleIcon className="size-4" data-slot="icon" />
              Assign
              <ChevronDownIcon className="size-4" data-slot="icon" />
            </DropdownButton>
            <DropdownMenu anchor="bottom start">
              <DropdownLabel>Assign {selectedCount} issues to</DropdownLabel>
              <DropdownDivider />
              {availableAssignees.map((assignee) => (
                <DropdownItem
                  key={assignee.username}
                  onClick={() => onAssign(assignee.username)}
                >
                  <span className="flex items-center gap-2">
                    {assignee.avatarUrl ? (
                      <img
                        src={assignee.avatarUrl}
                        alt=""
                        className="size-5 rounded-full"
                      />
                    ) : (
                      <UserCircleIcon className="size-5 text-zinc-400" />
                    )}
                    <span>@{assignee.username}</span>
                    {assignee.name && (
                      <span className="text-zinc-500">({assignee.name})</span>
                    )}
                  </span>
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
        )}

        {/* Link to Goal action */}
        {availableGoals.length > 0 && onLinkToGoal && (
          <Dropdown>
            <DropdownButton outline disabled={loading}>
              <FlagIcon className="size-4" data-slot="icon" />
              Link to Goal
              <ChevronDownIcon className="size-4" data-slot="icon" />
            </DropdownButton>
            <DropdownMenu anchor="bottom start">
              <DropdownLabel>Link {selectedCount} issues to goal</DropdownLabel>
              <DropdownDivider />
              {availableGoals.map((goal) => (
                <DropdownItem key={goal.id} onClick={() => onLinkToGoal(goal.id)}>
                  <span className="flex items-center gap-2">
                    <FlagIcon className="size-4 text-zinc-400" />
                    <span>{goal.name}</span>
                    {goal.targetRelease && (
                      <span className="text-xs text-zinc-500">({goal.targetRelease})</span>
                    )}
                  </span>
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
        )}

        {/* Merge Duplicates action */}
        {canMerge && onMergeDuplicates && (
          <Button outline onClick={onMergeDuplicates} disabled={loading}>
            <DocumentDuplicateIcon className="size-4" data-slot="icon" />
            Merge Duplicates
          </Button>
        )}

        {/* Close action */}
        {allowClose && onClose && (
          <Dropdown>
            <DropdownButton outline disabled={loading}>
              <XMarkIcon className="size-4" data-slot="icon" />
              Close
              <ChevronDownIcon className="size-4" data-slot="icon" />
            </DropdownButton>
            <DropdownMenu anchor="bottom start">
              <DropdownLabel>Close {selectedCount} issues</DropdownLabel>
              <DropdownDivider />
              <DropdownItem onClick={onClose}>
                <span className="flex items-center gap-2">
                  <XMarkIcon className="size-4 text-zinc-400" />
                  Close as completed
                </span>
              </DropdownItem>
              <DropdownItem onClick={onClose}>
                <span className="flex items-center gap-2">
                  <ArrowRightStartOnRectangleIcon className="size-4 text-zinc-400" />
                  Close as not planned
                </span>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        )}
      </div>

      {/* Clear selection */}
      <Button plain onClick={onClearSelection} disabled={loading}>
        Clear Selection
        <Kbd size="xs" className="ml-1">
          Esc
        </Kbd>
      </Button>
    </div>
  )
}

// =============================================================================
// Bulk Action Bar Skeleton
// =============================================================================

export interface BulkActionBarSkeletonProps {
  /** Additional class names */
  className?: string
  /** Number of action button skeletons to show */
  actionCount?: number
}

/**
 * Loading skeleton for BulkActionBar
 */
export function BulkActionBarSkeleton({
  className,
  actionCount = 4,
}: BulkActionBarSkeletonProps) {
  return (
    <div
      className={clsx(
        'flex animate-pulse items-center gap-4 px-4 py-3',
        'border-t border-zinc-200 bg-slate-100',
        'dark:border-zinc-700 dark:bg-zinc-800',
        className
      )}
      aria-busy="true"
      aria-label="Loading bulk action bar"
    >
      {/* Selection count skeleton */}
      <Skeleton variant="text" className="h-5 w-20" />

      {/* Divider */}
      <div className="h-5 w-px bg-zinc-300 dark:bg-zinc-600" />

      {/* Action buttons skeleton */}
      <div className="flex flex-1 items-center gap-2">
        {Array.from({ length: actionCount }).map((_, i) => (
          <Skeleton key={i} variant="rounded" className="h-9 w-24" />
        ))}
      </div>

      {/* Clear selection skeleton */}
      <Skeleton variant="rounded" className="h-9 w-36" />
    </div>
  )
}

// =============================================================================
// Compact Bulk Action Bar (for sidebars or narrow contexts)
// =============================================================================

export interface BulkActionBarCompactProps {
  /** Number of selected items */
  selectedCount: number
  /** Callback when selection is cleared */
  onClearSelection: () => void
  /** Callback when "Actions" button is clicked to open a modal/drawer */
  onOpenActions?: () => void
  /** Additional class names */
  className?: string
}

/**
 * Compact variant of BulkActionBar for narrow contexts like sidebars
 *
 * Shows selection count and a single "Actions" button that opens
 * a modal or drawer with the full set of bulk actions.
 */
export function BulkActionBarCompact({
  selectedCount,
  onClearSelection,
  onOpenActions,
  className,
}: BulkActionBarCompactProps) {
  if (selectedCount === 0) {
    return null
  }

  return (
    <div
      className={clsx(
        'flex items-center justify-between gap-2 px-3 py-2',
        'border-t border-zinc-200 bg-slate-100',
        'dark:border-zinc-700 dark:bg-zinc-800',
        'animate-in slide-in-from-bottom-2 duration-200',
        className
      )}
      role="toolbar"
      aria-label={`${selectedCount} items selected`}
    >
      <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
        {selectedCount} selected
      </span>
      <div className="flex items-center gap-1">
        {onOpenActions && (
          <Button color="blue" onClick={onOpenActions} className="text-xs">
            Actions
          </Button>
        )}
        <Button plain onClick={onClearSelection} className="text-xs">
          Clear
        </Button>
      </div>
    </div>
  )
}
