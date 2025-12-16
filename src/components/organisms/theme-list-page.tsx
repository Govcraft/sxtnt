'use client'

import * as React from 'react'
import clsx from 'clsx'
import {
  PlusIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  ArrowsUpDownIcon,
  ChevronDownIcon,
} from '@heroicons/react/20/solid'
import { Button } from '@/src/components/atoms/button'
import { Input } from '@/src/components/atoms/input'
import { ThemeCard, type ThemeCardProps } from '@/src/components/molecules/theme-card'
import { TabBar, TabBarSkeleton, type TabItem } from '@/src/components/molecules/tab-bar'
import { ThemesEmpty } from '@/src/components/molecules/empty-state'
import { Skeleton } from '@/src/components/atoms/skeleton'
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
 * Theme data structure for the Theme List Page
 */
export interface Theme extends Omit<ThemeCardProps, 'onClick' | 'selected'> {
  /** Unique theme ID */
  id: string
  /** Theme status for tab filtering */
  status: 'active' | 'emerging' | 'archived'
  /** Creation date for sorting */
  createdAt?: Date
  /** Last activity date for sorting */
  lastActivityAt?: Date
}

/**
 * Sort options for themes
 */
export type ThemeSortOption =
  | 'name-asc'
  | 'name-desc'
  | 'issues-asc'
  | 'issues-desc'
  | 'confidence-asc'
  | 'confidence-desc'
  | 'recent'

export interface ThemeListPageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** All themes to display (will be filtered by tab) */
  themes: Theme[]
  /** Loading state */
  loading?: boolean
  /** Currently active tab */
  activeTab?: 'active' | 'emerging' | 'archived'
  /** Default tab if activeTab is not controlled */
  defaultTab?: 'active' | 'emerging' | 'archived'
  /** Current sort option */
  sortBy?: ThemeSortOption
  /** Current search query */
  searchQuery?: string
  /** Tab change handler */
  onTabChange?: (tab: 'active' | 'emerging' | 'archived') => void
  /** Theme click handler */
  onThemeClick?: (theme: Theme) => void
  /** New theme button click handler */
  onNewTheme?: () => void
  /** Sort change handler */
  onSortChange?: (sort: ThemeSortOption) => void
  /** Search change handler */
  onSearchChange?: (query: string) => void
  /** Connect repository handler (for empty state) */
  onConnectRepo?: () => void
  /** Learn more handler (for empty state) */
  onLearnMore?: () => void
  /** View closed issues handler (for all caught up state) */
  onViewClosedIssues?: () => void
  /** Whether this is a first-time user */
  isFirstTimeUser?: boolean
  /** Whether the repo has no open issues (all caught up) */
  hasNoOpenIssues?: boolean
  /** Max items to show before "Load more" (0 = no limit) */
  maxItems?: number
  /** Load more handler */
  onLoadMore?: () => void
  /** Whether more items are available */
  hasMore?: boolean
  /** Page title */
  title?: string
  /** Hide the header section */
  hideHeader?: boolean
  /** Hide search/filter controls */
  hideControls?: boolean
}

// =============================================================================
// Helper Functions
// =============================================================================

const sortLabels: Record<ThemeSortOption, string> = {
  'name-asc': 'Name (A-Z)',
  'name-desc': 'Name (Z-A)',
  'issues-asc': 'Issues (Low to High)',
  'issues-desc': 'Issues (High to Low)',
  'confidence-asc': 'Confidence (Low to High)',
  'confidence-desc': 'Confidence (High to Low)',
  recent: 'Most Recent',
}

function sortThemes(themes: Theme[], sortBy: ThemeSortOption): Theme[] {
  const sorted = [...themes]

  switch (sortBy) {
    case 'name-asc':
      return sorted.sort((a, b) => a.name.localeCompare(b.name))
    case 'name-desc':
      return sorted.sort((a, b) => b.name.localeCompare(a.name))
    case 'issues-asc':
      return sorted.sort((a, b) => a.issueCount - b.issueCount)
    case 'issues-desc':
      return sorted.sort((a, b) => b.issueCount - a.issueCount)
    case 'confidence-asc':
      return sorted.sort((a, b) => (a.confidence ?? 0) - (b.confidence ?? 0))
    case 'confidence-desc':
      return sorted.sort((a, b) => (b.confidence ?? 0) - (a.confidence ?? 0))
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

function filterThemes(themes: Theme[], query: string): Theme[] {
  if (!query.trim()) return themes

  const lowerQuery = query.toLowerCase()
  return themes.filter(
    (theme) =>
      theme.name.toLowerCase().includes(lowerQuery) ||
      theme.description?.toLowerCase().includes(lowerQuery) ||
      theme.keywords?.some((k) => k.toLowerCase().includes(lowerQuery))
  )
}

// =============================================================================
// Theme List Page Component
// =============================================================================

/**
 * Theme List Page organism component
 *
 * Displays a paginated, filterable grid of theme cards with tab navigation
 * for Active, Emerging, and Archived themes.
 *
 * Per wireframes WF-4:
 * - Tab navigation: Active, Emerging, Archived
 * - Sort/filter controls
 * - Theme card grid (3 columns desktop, 2 tablet, 1 mobile)
 * - Load more pagination
 *
 * @example
 * ```tsx
 * <ThemeListPage
 *   themes={themes}
 *   activeTab="active"
 *   onTabChange={(tab) => setTab(tab)}
 *   onThemeClick={(theme) => navigate(`/themes/${theme.id}`)}
 *   onNewTheme={() => setShowNewThemeModal(true)}
 *   sortBy="issues-desc"
 *   onSortChange={(sort) => setSort(sort)}
 * />
 * ```
 */
export function ThemeListPage({
  className,
  themes,
  loading = false,
  activeTab,
  defaultTab = 'active',
  sortBy = 'issues-desc',
  searchQuery = '',
  onTabChange,
  onThemeClick,
  onNewTheme,
  onSortChange,
  onSearchChange,
  onConnectRepo,
  onLearnMore,
  onViewClosedIssues,
  isFirstTimeUser = false,
  hasNoOpenIssues = false,
  maxItems = 0,
  onLoadMore,
  hasMore = false,
  title = 'Themes',
  hideHeader = false,
  hideControls = false,
  ...props
}: ThemeListPageProps) {
  // Internal state for uncontrolled mode
  const [internalTab, setInternalTab] = React.useState<'active' | 'emerging' | 'archived'>(
    defaultTab
  )
  const [internalSearch, setInternalSearch] = React.useState('')

  // Use controlled or internal state
  const currentTab = activeTab ?? internalTab
  const currentSearch = searchQuery ?? internalSearch

  // Handle tab change
  const handleTabChange = React.useCallback(
    (tabId: string) => {
      const tab = tabId as 'active' | 'emerging' | 'archived'
      if (onTabChange) {
        onTabChange(tab)
      } else {
        setInternalTab(tab)
      }
    },
    [onTabChange]
  )

  // Handle search change
  const handleSearchChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const query = e.target.value
      if (onSearchChange) {
        onSearchChange(query)
      } else {
        setInternalSearch(query)
      }
    },
    [onSearchChange]
  )

  // Filter themes by current tab
  const themesByStatus = React.useMemo(() => {
    return themes.filter((theme) => theme.status === currentTab)
  }, [themes, currentTab])

  // Apply search filter
  const filteredThemes = React.useMemo(() => {
    return filterThemes(themesByStatus, currentSearch)
  }, [themesByStatus, currentSearch])

  // Apply sorting
  const sortedThemes = React.useMemo(() => {
    return sortThemes(filteredThemes, sortBy)
  }, [filteredThemes, sortBy])

  // Apply pagination
  const displayedThemes = React.useMemo(() => {
    if (maxItems > 0) {
      return sortedThemes.slice(0, maxItems)
    }
    return sortedThemes
  }, [sortedThemes, maxItems])

  // Count themes by status for badges
  const counts = React.useMemo(() => {
    return {
      active: themes.filter((t) => t.status === 'active').length,
      emerging: themes.filter((t) => t.status === 'emerging').length,
      archived: themes.filter((t) => t.status === 'archived').length,
    }
  }, [themes])

  // Tab configuration
  const tabs: TabItem[] = [
    { id: 'active', label: 'Active', badge: counts.active },
    { id: 'emerging', label: 'Emerging', badge: counts.emerging },
    { id: 'archived', label: 'Archived', badge: counts.archived },
  ]

  // Empty state check
  const isEmpty = displayedThemes.length === 0 && !loading
  const isSearchEmpty = isEmpty && currentSearch.trim().length > 0
  const isTabEmpty = isEmpty && !isSearchEmpty

  return (
    <div className={clsx('space-y-6', className)} {...props}>
      {/* Header */}
      {!hideHeader && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">{title}</h1>
          {onNewTheme && (
            <Button color="blue" onClick={onNewTheme}>
              <PlusIcon className="size-5" data-slot="icon" />
              New Theme
            </Button>
          )}
        </div>
      )}

      {/* Tabs */}
      {loading ? (
        <TabBarSkeleton tabCount={3} />
      ) : (
        <TabBar
          tabs={tabs}
          selectedId={currentTab}
          onChange={handleTabChange}
          standalone
          aria-label="Theme status filter"
        />
      )}

      {/* Search and Sort Controls */}
      {!hideControls && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative w-full sm:max-w-xs">
            <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-zinc-400" />
            <Input
              type="search"
              placeholder="Search themes..."
              value={currentSearch}
              onChange={handleSearchChange}
              className="pl-10"
              aria-label="Search themes"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">Sort by:</span>
            <Dropdown>
              <DropdownButton outline className="min-w-[180px] justify-between">
                <span className="flex items-center gap-2">
                  <ArrowsUpDownIcon className="size-4" />
                  {sortLabels[sortBy]}
                </span>
                <ChevronDownIcon className="size-4" />
              </DropdownButton>
              <DropdownMenu anchor="bottom end">
                {(Object.keys(sortLabels) as ThemeSortOption[]).map((option) => (
                  <DropdownItem
                    key={option}
                    onClick={() => onSortChange?.(option)}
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
      {loading && <ThemeListPageSkeleton cardCount={6} />}

      {/* Empty States */}
      {isSearchEmpty && (
        <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-8 dark:border-zinc-700 dark:bg-zinc-800/50">
          <div className="flex flex-col items-center text-center">
            <MagnifyingGlassIcon className="size-12 text-zinc-400" />
            <h3 className="mt-4 text-base font-semibold text-zinc-900 dark:text-white">
              No themes found
            </h3>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              No themes match "{currentSearch}". Try a different search term.
            </p>
            <Button
              outline
              className="mt-4"
              onClick={() => {
                if (onSearchChange) {
                  onSearchChange('')
                } else {
                  setInternalSearch('')
                }
              }}
            >
              Clear Search
            </Button>
          </div>
        </div>
      )}

      {isTabEmpty && (
        <ThemesEmpty
          isFirstTime={isFirstTimeUser && currentTab === 'active'}
          hasNoOpenIssues={hasNoOpenIssues && currentTab === 'active'}
          onConnectRepo={onConnectRepo}
          onLearnMore={onLearnMore}
          onViewClosedIssues={onViewClosedIssues}
        />
      )}

      {/* Theme Grid */}
      {!loading && displayedThemes.length > 0 && (
        <>
          <div
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            role="list"
            aria-label={`${currentTab} themes`}
          >
            {displayedThemes.map((theme) => (
              <div key={theme.id} role="listitem">
                <ThemeCard
                  name={theme.name}
                  description={theme.description}
                  issueCount={theme.issueCount}
                  trend={theme.trend}
                  confidence={theme.confidence}
                  keywords={theme.keywords}
                  maxKeywords={theme.maxKeywords}
                  onClick={onThemeClick ? () => onThemeClick(theme) : undefined}
                />
              </div>
            ))}
          </div>

          {/* Load More */}
          {hasMore && onLoadMore && (
            <div className="flex justify-center pt-4">
              <Button outline onClick={onLoadMore}>
                Load More
              </Button>
            </div>
          )}

          {/* Results count */}
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            Showing {displayedThemes.length} of {sortedThemes.length} {currentTab} themes
            {currentSearch && ` matching "${currentSearch}"`}
          </p>
        </>
      )}
    </div>
  )
}

// =============================================================================
// Skeleton Loading Component
// =============================================================================

export interface ThemeListPageSkeletonProps {
  /** Number of skeleton cards to show */
  cardCount?: number
  /** Whether to show the header skeleton */
  showHeader?: boolean
  /** Whether to show the controls skeleton */
  showControls?: boolean
}

/**
 * Skeleton loading state for Theme List Page
 */
export function ThemeListPageSkeleton({
  cardCount = 6,
  showHeader = false,
  showControls = false,
}: ThemeListPageSkeletonProps) {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading themes">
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
          <Skeleton variant="rounded" width={240} height={40} />
          <div className="flex items-center gap-2">
            <Skeleton variant="text" width={50} height={16} />
            <Skeleton variant="rounded" width={180} height={40} />
          </div>
        </div>
      )}

      {/* Grid skeleton */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cardCount }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
          >
            {/* Header: Name and trend */}
            <div className="flex items-start justify-between gap-3">
              <Skeleton variant="text" width="60%" height={20} />
              <Skeleton variant="rounded" width={70} height={20} />
            </div>

            {/* Metadata */}
            <div className="mt-2 flex items-center gap-3">
              <Skeleton variant="text" width={60} height={16} />
              <Skeleton variant="text" width={80} height={16} />
            </div>

            {/* Description */}
            <div className="mt-3">
              <Skeleton variant="text" lines={2} />
            </div>

            {/* Keywords */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Skeleton variant="rounded" width={50} height={20} />
              <Skeleton variant="rounded" width={60} height={20} />
              <Skeleton variant="rounded" width={45} height={20} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
