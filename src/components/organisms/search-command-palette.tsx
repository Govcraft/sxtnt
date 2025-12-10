'use client'

import * as React from 'react'
import * as Headless from '@headlessui/react'
import clsx from 'clsx'
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  DocumentTextIcon,
  FlagIcon,
  HashtagIcon,
  ClockIcon,
  ArrowUturnLeftIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from '@heroicons/react/20/solid'
import { DemandBadge, type DemandLevel } from '@/src/components/atoms/demand-badge'
import { TrendBadge, type TrendDirection } from '@/src/components/atoms/trend-badge'

export type SearchResultType = 'issue' | 'theme' | 'goal'

export interface SearchResult {
  /** Unique identifier */
  id: string
  /** Result type */
  type: SearchResultType
  /** Display title */
  title: string
  /** Optional subtitle/description */
  subtitle?: string
  /** Optional demand signal for issues */
  demandSignal?: DemandLevel
  /** Optional trend for themes */
  trend?: TrendDirection
  /** Match score/relevance */
  matchScore?: number
}

export interface QuickAction {
  /** Action identifier */
  id: string
  /** Display label */
  label: string
  /** Keyboard shortcut display */
  shortcut: string
  /** Click handler */
  onAction: () => void
}

export interface SearchCommandPaletteProps {
  /** Whether the palette is open */
  open: boolean
  /** Close handler */
  onClose: () => void
  /** Search query value */
  query: string
  /** Query change handler */
  onQueryChange: (query: string) => void
  /** Search results */
  results: SearchResult[]
  /** Recent searches */
  recentSearches?: string[]
  /** Quick actions */
  quickActions?: QuickAction[]
  /** Result selection handler */
  onResultSelect: (result: SearchResult) => void
  /** Recent search selection handler */
  onRecentSearchSelect?: (search: string) => void
  /** Clear recent search handler */
  onClearRecentSearch?: (search: string) => void
  /** Clear all recent searches */
  onClearAllRecentSearches?: () => void
  /** Loading state */
  loading?: boolean
  /** Placeholder text */
  placeholder?: string
}

const resultTypeIcons: Record<SearchResultType, React.ReactNode> = {
  issue: <DocumentTextIcon className="size-4" />,
  theme: <HashtagIcon className="size-4" />,
  goal: <FlagIcon className="size-4" />,
}

const resultTypeLabels: Record<SearchResultType, string> = {
  issue: 'Issue',
  theme: 'Theme',
  goal: 'Goal',
}

/**
 * Search Command Palette component using Catalyst Dialog patterns
 *
 * A Cmd+K / Ctrl+K searchable command palette for finding issues,
 * themes, goals, and executing quick actions.
 *
 * Per design specs:
 * - 560px max width
 * - Recent searches section
 * - Quick actions with keyboard shortcuts
 * - Semantic search across issues, themes, goals
 *
 * @example
 * ```tsx
 * <SearchCommandPalette
 *   open={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   query={query}
 *   onQueryChange={setQuery}
 *   results={results}
 *   recentSearches={['memory leak', 'performance']}
 *   quickActions={[
 *     { id: 'themes', label: 'Go to Themes', shortcut: '⌘T', onAction: () => navigate('/themes') }
 *   ]}
 *   onResultSelect={(result) => navigate(`/${result.type}s/${result.id}`)}
 * />
 * ```
 */
export function SearchCommandPalette({
  open,
  onClose,
  query,
  onQueryChange,
  results,
  recentSearches = [],
  quickActions = [],
  onResultSelect,
  onRecentSearchSelect,
  onClearRecentSearch,
  onClearAllRecentSearches,
  loading = false,
  placeholder = 'Search issues, themes, goals...',
}: SearchCommandPaletteProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [selectedIndex, setSelectedIndex] = React.useState(0)

  // Reset selection when results change
  React.useEffect(() => {
    setSelectedIndex(0)
  }, [results, query])

  // Focus input when opened
  React.useEffect(() => {
    if (open) {
      // Small delay to ensure dialog has rendered
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  // Calculate total selectable items
  const showRecentSearches = query.length === 0 && recentSearches.length > 0
  const showQuickActions = query.length === 0 && quickActions.length > 0
  const showResults = query.length > 0 && results.length > 0

  const totalItems = showResults
    ? results.length
    : (showRecentSearches ? recentSearches.length : 0) + (showQuickActions ? quickActions.length : 0)

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex((prev) => Math.min(prev + 1, totalItems - 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex((prev) => Math.max(prev - 1, 0))
        break
      case 'Enter':
        e.preventDefault()
        if (showResults && results[selectedIndex]) {
          onResultSelect(results[selectedIndex])
          onClose()
        } else if (showRecentSearches && selectedIndex < recentSearches.length) {
          onRecentSearchSelect?.(recentSearches[selectedIndex])
        } else if (showQuickActions) {
          const actionIndex = showRecentSearches
            ? selectedIndex - recentSearches.length
            : selectedIndex
          quickActions[actionIndex]?.onAction()
          onClose()
        }
        break
      case 'Escape':
        e.preventDefault()
        onClose()
        break
    }
  }

  return (
    <Headless.Dialog open={open} onClose={onClose} className="relative z-50">
      {/* Backdrop */}
      <Headless.DialogBackdrop
        transition
        className="fixed inset-0 bg-zinc-950/25 backdrop-blur-sm transition duration-100 data-[closed]:opacity-0 data-[enter]:ease-out data-[leave]:ease-in dark:bg-zinc-950/50"
      />

      {/* Dialog positioning */}
      <div className="fixed inset-0 overflow-y-auto p-4 sm:p-6 md:p-20">
        <Headless.DialogPanel
          transition
          className={clsx(
            'mx-auto max-w-xl',
            'overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-zinc-950/5',
            'dark:bg-zinc-900 dark:ring-white/10',
            'transition duration-100 data-[closed]:scale-95 data-[closed]:opacity-0',
            'data-[enter]:ease-out data-[leave]:ease-in'
          )}
        >
          {/* Search input area */}
          <div className="relative">
            <MagnifyingGlassIcon className="pointer-events-none absolute left-4 top-3.5 size-5 text-zinc-400" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className={clsx(
                'h-12 w-full border-0 bg-transparent',
                'pl-11 pr-12 text-zinc-900 dark:text-white',
                'placeholder:text-zinc-400',
                'focus:outline-none focus:ring-0',
                'sm:text-sm'
              )}
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                className="absolute right-3 top-3.5 p-0.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                aria-label="Clear search"
              >
                <XMarkIcon className="size-4" />
              </button>
            )}
          </div>

          {/* Divider */}
          <div className="border-t border-zinc-100 dark:border-white/10" />

          {/* Content area */}
          <div className="max-h-80 scroll-py-2 overflow-y-auto p-2">
            {/* Loading state */}
            {loading && (
              <div className="px-4 py-14 text-center text-sm text-zinc-500">
                <div className="animate-pulse">Searching...</div>
              </div>
            )}

            {/* Empty state when no query */}
            {!loading && query.length === 0 && recentSearches.length === 0 && quickActions.length === 0 && (
              <div className="px-4 py-14 text-center text-sm text-zinc-500">
                Start typing to search issues, themes, and goals
              </div>
            )}

            {/* No results */}
            {!loading && query.length > 0 && results.length === 0 && (
              <div className="px-4 py-14 text-center text-sm text-zinc-500">
                No results found for &quot;{query}&quot;
              </div>
            )}

            {/* Recent searches */}
            {!loading && showRecentSearches && (
              <div className="mb-2">
                <div className="flex items-center justify-between px-3 py-2">
                  <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    Recent Searches
                  </h3>
                  {onClearAllRecentSearches && (
                    <button
                      type="button"
                      onClick={onClearAllRecentSearches}
                      className="text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <ul role="listbox">
                  {recentSearches.map((search, index) => (
                    <li
                      key={search}
                      role="option"
                      aria-selected={selectedIndex === index}
                      className={clsx(
                        'group flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2',
                        selectedIndex === index
                          ? 'bg-blue-500 text-white'
                          : 'text-zinc-700 dark:text-zinc-300'
                      )}
                      onClick={() => {
                        onRecentSearchSelect?.(search)
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                    >
                      <ClockIcon
                        className={clsx(
                          'size-4',
                          selectedIndex === index
                            ? 'text-white'
                            : 'text-zinc-400 dark:text-zinc-500'
                        )}
                      />
                      <span className="flex-1 truncate text-sm">{search}</span>
                      {onClearRecentSearch && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            onClearRecentSearch(search)
                          }}
                          className={clsx(
                            'opacity-0 group-hover:opacity-100',
                            selectedIndex === index
                              ? 'text-white/80 hover:text-white'
                              : 'text-zinc-400 hover:text-zinc-600'
                          )}
                          aria-label={`Remove ${search} from recent searches`}
                        >
                          <XMarkIcon className="size-3.5" />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quick actions */}
            {!loading && showQuickActions && (
              <div>
                <h3 className="px-3 py-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Quick Actions
                </h3>
                <ul role="listbox">
                  {quickActions.map((action, index) => {
                    const adjustedIndex = showRecentSearches
                      ? recentSearches.length + index
                      : index
                    return (
                      <li
                        key={action.id}
                        role="option"
                        aria-selected={selectedIndex === adjustedIndex}
                        className={clsx(
                          'flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2',
                          selectedIndex === adjustedIndex
                            ? 'bg-blue-500 text-white'
                            : 'text-zinc-700 dark:text-zinc-300'
                        )}
                        onClick={() => {
                          action.onAction()
                          onClose()
                        }}
                        onMouseEnter={() => setSelectedIndex(adjustedIndex)}
                      >
                        <span className="text-sm">{action.label}</span>
                        <kbd
                          className={clsx(
                            'rounded px-1.5 py-0.5 text-xs font-medium',
                            selectedIndex === adjustedIndex
                              ? 'bg-blue-400 text-white'
                              : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                          )}
                        >
                          {action.shortcut}
                        </kbd>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}

            {/* Search results */}
            {!loading && showResults && (
              <ul role="listbox">
                {results.map((result, index) => (
                  <li
                    key={result.id}
                    role="option"
                    aria-selected={selectedIndex === index}
                    className={clsx(
                      'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2',
                      selectedIndex === index
                        ? 'bg-blue-500 text-white'
                        : 'text-zinc-700 dark:text-zinc-300'
                    )}
                    onClick={() => {
                      onResultSelect(result)
                      onClose()
                    }}
                    onMouseEnter={() => setSelectedIndex(index)}
                  >
                    <span
                      className={clsx(
                        'flex size-6 items-center justify-center rounded',
                        selectedIndex === index
                          ? 'bg-blue-400 text-white'
                          : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                      )}
                    >
                      {resultTypeIcons[result.type]}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium">{result.title}</span>
                        <span
                          className={clsx(
                            'text-xs',
                            selectedIndex === index
                              ? 'text-blue-100'
                              : 'text-zinc-400 dark:text-zinc-500'
                          )}
                        >
                          {resultTypeLabels[result.type]}
                        </span>
                      </div>
                      {result.subtitle && (
                        <p
                          className={clsx(
                            'truncate text-xs',
                            selectedIndex === index
                              ? 'text-blue-100'
                              : 'text-zinc-500 dark:text-zinc-400'
                          )}
                        >
                          {result.subtitle}
                        </p>
                      )}
                    </div>
                    {result.type === 'issue' && result.demandSignal && (
                      <DemandBadge level={result.demandSignal} />
                    )}
                    {result.type === 'theme' && result.trend && (
                      <TrendBadge trend={result.trend} />
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer with keyboard hints */}
          <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-2.5 text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-medium dark:bg-zinc-800">
                  <ArrowUpIcon className="inline size-3" />
                </kbd>
                <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-medium dark:bg-zinc-800">
                  <ArrowDownIcon className="inline size-3" />
                </kbd>
                <span className="ml-1">to navigate</span>
              </span>
              <span className="flex items-center gap-1">
                <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-medium dark:bg-zinc-800">
                  <ArrowUturnLeftIcon className="inline size-3" />
                </kbd>
                <span className="ml-1">to select</span>
              </span>
            </div>
            <span className="flex items-center gap-1">
              <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-medium dark:bg-zinc-800">
                esc
              </kbd>
              <span className="ml-1">to close</span>
            </span>
          </div>
        </Headless.DialogPanel>
      </div>
    </Headless.Dialog>
  )
}
