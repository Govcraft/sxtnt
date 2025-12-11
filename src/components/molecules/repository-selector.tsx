'use client'

import * as React from 'react'
import {
  CheckIcon,
  ChevronUpDownIcon,
  PlusIcon,
  FolderIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
  DropdownHeader,
  DropdownDivider,
  DropdownLabel,
} from '@/src/components/atoms/dropdown'

/**
 * Repository data structure for the selector
 */
export interface RepositorySelectorRepository {
  /** Repository ID (unique identifier) */
  id: string
  /** Repository owner (org or user) */
  owner: string
  /** Repository name */
  name: string
  /** Optional avatar URL for the owner */
  avatarUrl?: string
  /** Whether this repository has issues enabled */
  hasIssues?: boolean
  /** Number of open issues (for display) */
  openIssuesCount?: number
  /** Whether the repository is private */
  isPrivate?: boolean
}

export interface RepositorySelectorProps {
  /** List of available repositories */
  repositories: RepositorySelectorRepository[]
  /** Currently selected repository ID */
  selectedId?: string
  /** Callback when a repository is selected */
  onSelect?: (repository: RepositorySelectorRepository) => void
  /** Callback when "Connect repository" is clicked */
  onConnectRepository?: () => void
  /** Placeholder text when no repository is selected */
  placeholder?: string
  /** Size of the selector */
  size?: 'sm' | 'md' | 'lg'
  /** Dropdown anchor position */
  anchor?: 'bottom end' | 'bottom start' | 'top end' | 'top start'
  /** Additional class name for the root dropdown */
  className?: string
  /** Whether to show the issue count badge */
  showIssueCount?: boolean
  /** Whether the selector is disabled */
  disabled?: boolean
  /** Label shown above repositories in dropdown */
  dropdownLabel?: string
}

const sizeClasses = {
  sm: 'px-2.5 py-1.5 text-sm',
  md: 'px-3 py-2 text-sm',
  lg: 'px-4 py-2.5 text-base',
}

const iconSizes = {
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-5',
}

/**
 * Repository Selector component
 *
 * A dropdown selector for switching between connected GitHub repositories.
 * Used in the navigation header to allow users to switch context between
 * different repositories they've connected to sxtnt.
 *
 * Per wireframe WF-1 (Dashboard):
 * - Shows as "owner/repo-name ▾" in the header
 * - Dropdown displays all connected repos
 * - Includes "Connect repository" action at the bottom
 *
 * @example Basic usage
 * ```tsx
 * <RepositorySelector
 *   repositories={[
 *     { id: '1', owner: 'acme', name: 'frontend', openIssuesCount: 42 },
 *     { id: '2', owner: 'acme', name: 'backend', openIssuesCount: 18 },
 *   ]}
 *   selectedId="1"
 *   onSelect={(repo) => setCurrentRepo(repo)}
 *   onConnectRepository={() => openConnectModal()}
 * />
 * ```
 *
 * @example With placeholder
 * ```tsx
 * <RepositorySelector
 *   repositories={[]}
 *   placeholder="Select a repository"
 *   onConnectRepository={() => openConnectModal()}
 * />
 * ```
 */
export function RepositorySelector({
  repositories,
  selectedId,
  onSelect,
  onConnectRepository,
  placeholder = 'Select repository',
  size = 'md',
  anchor = 'bottom start',
  className,
  showIssueCount = true,
  disabled = false,
  dropdownLabel = 'Repositories',
}: RepositorySelectorProps) {
  const selectedRepo = repositories.find((r) => r.id === selectedId)

  const formatRepoName = (repo: RepositorySelectorRepository) =>
    `${repo.owner}/${repo.name}`

  return (
    <Dropdown>
      <DropdownButton
        plain
        disabled={disabled}
        className={clsx(
          'flex items-center gap-2 rounded-lg border border-zinc-200 bg-white transition-colors',
          'hover:border-zinc-300 hover:bg-zinc-50',
          'focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'dark:border-zinc-700 dark:bg-zinc-800',
          'dark:hover:border-zinc-600 dark:hover:bg-zinc-700',
          'dark:focus:border-blue-400 dark:focus:ring-blue-400/20',
          sizeClasses[size],
          className
        )}
        aria-label={
          selectedRepo
            ? `Current repository: ${formatRepoName(selectedRepo)}. Click to switch repository`
            : 'Select a repository'
        }
      >
        {selectedRepo ? (
          <>
            {selectedRepo.avatarUrl ? (
              <img
                src={selectedRepo.avatarUrl}
                alt=""
                className={clsx('rounded', iconSizes[size])}
              />
            ) : (
              <FolderIcon
                className={clsx(
                  iconSizes[size],
                  'text-zinc-400 dark:text-zinc-500'
                )}
              />
            )}
            <span className="font-medium text-zinc-900 dark:text-white">
              {formatRepoName(selectedRepo)}
            </span>
            {showIssueCount &&
              selectedRepo.openIssuesCount !== undefined &&
              selectedRepo.openIssuesCount > 0 && (
                <span className="rounded-full bg-zinc-100 px-1.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
                  {selectedRepo.openIssuesCount}
                </span>
              )}
          </>
        ) : (
          <>
            <FolderIcon
              className={clsx(
                iconSizes[size],
                'text-zinc-400 dark:text-zinc-500'
              )}
            />
            <span className="text-zinc-500 dark:text-zinc-400">
              {placeholder}
            </span>
          </>
        )}
        <ChevronUpDownIcon
          className={clsx(
            'ml-auto text-zinc-400 dark:text-zinc-500',
            size === 'sm' ? 'size-4' : 'size-5'
          )}
        />
      </DropdownButton>

      <DropdownMenu anchor={anchor} className="min-w-[240px]">
        {/* Repositories section */}
        <DropdownHeader>
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {dropdownLabel}
          </p>
        </DropdownHeader>

        {repositories.length === 0 ? (
          <div className="px-3.5 py-3 text-center text-sm text-zinc-500 dark:text-zinc-400 sm:px-3">
            No repositories connected
          </div>
        ) : (
          repositories.map((repo) => (
            <DropdownItem
              key={repo.id}
              onClick={() => onSelect?.(repo)}
              className="group"
            >
              {repo.avatarUrl ? (
                <img
                  src={repo.avatarUrl}
                  alt=""
                  className="size-5 rounded"
                  data-slot="icon"
                />
              ) : (
                <FolderIcon className="size-4" data-slot="icon" />
              )}
              <DropdownLabel className="flex flex-1 items-center justify-between gap-2">
                <span className="truncate">{formatRepoName(repo)}</span>
                <span className="flex items-center gap-2">
                  {showIssueCount &&
                    repo.openIssuesCount !== undefined &&
                    repo.openIssuesCount > 0 && (
                      <span className="text-xs text-zinc-500 group-data-[focus]:text-white/70 dark:text-zinc-400">
                        {repo.openIssuesCount} issues
                      </span>
                    )}
                  {repo.id === selectedId && (
                    <CheckIcon className="size-4 text-blue-500 group-data-[focus]:text-white" />
                  )}
                </span>
              </DropdownLabel>
            </DropdownItem>
          ))
        )}

        {/* Connect repository action */}
        {onConnectRepository && (
          <>
            <DropdownDivider />
            <DropdownItem onClick={onConnectRepository}>
              <PlusIcon className="size-4" data-slot="icon" />
              <DropdownLabel>Connect repository</DropdownLabel>
            </DropdownItem>
          </>
        )}
      </DropdownMenu>
    </Dropdown>
  )
}

/**
 * Skeleton loader for RepositorySelector
 *
 * Displays a loading placeholder while repository data is being fetched.
 */
export function RepositorySelectorSkeleton({
  size = 'md',
  className,
}: {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  return (
    <div
      className={clsx(
        'flex animate-pulse items-center gap-2 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800',
        sizeClasses[size],
        className
      )}
      aria-busy="true"
      aria-label="Loading repository selector"
    >
      {/* Icon placeholder */}
      <div
        className={clsx(
          'rounded bg-zinc-200 dark:bg-zinc-600',
          iconSizes[size]
        )}
      />
      {/* Text placeholder */}
      <div className="h-4 w-32 rounded bg-zinc-200 dark:bg-zinc-600" />
      {/* Chevron placeholder */}
      <div
        className={clsx(
          'ml-auto rounded bg-zinc-200 dark:bg-zinc-600',
          size === 'sm' ? 'size-4' : 'size-5'
        )}
      />
    </div>
  )
}
