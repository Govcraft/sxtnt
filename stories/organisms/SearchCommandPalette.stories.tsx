import type { Meta, StoryObj } from '@storybook/react'
import { useState, useCallback } from 'react'
import {
  SearchCommandPalette,
  type SearchResult,
  type QuickAction,
} from '@/src/components/organisms/search-command-palette'

const meta: Meta<typeof SearchCommandPalette> = {
  title: 'Organisms/SearchCommandPalette',
  component: SearchCommandPalette,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A Cmd+K / Ctrl+K searchable command palette for finding issues, themes, goals, and executing quick actions. Built with Headless UI Dialog and Catalyst patterns.',
      },
    },
  },
  argTypes: {
    open: { control: 'boolean' },
    loading: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof SearchCommandPalette>

// Sample data
const sampleResults: SearchResult[] = [
  {
    id: '1',
    type: 'issue',
    title: '#234 Application becomes slow with large datasets',
    subtitle: 'Performance degradation when data exceeds 10k rows',
    demandSignal: 'high',
  },
  {
    id: '2',
    type: 'issue',
    title: '#198 Memory leak in WebSocket handler',
    subtitle: 'Memory grows unbounded during long sessions',
    demandSignal: 'high',
  },
  {
    id: '3',
    type: 'theme',
    title: 'Performance Issues',
    subtitle: '12 issues • 85% confidence',
    trend: 'growing',
  },
  {
    id: '4',
    type: 'theme',
    title: 'Windows Support',
    subtitle: '8 issues • 72% confidence',
    trend: 'stable',
  },
  {
    id: '5',
    type: 'goal',
    title: 'Improve large dataset handling',
    subtitle: 'In Progress • 40% complete',
  },
]

const sampleRecentSearches = ['memory leak', 'windows support', 'performance']

const sampleQuickActions: QuickAction[] = [
  {
    id: 'dashboard',
    label: 'Go to Dashboard',
    shortcut: '⌘D',
    onAction: () => console.log('Navigate to Dashboard'),
  },
  {
    id: 'themes',
    label: 'Go to Themes',
    shortcut: '⌘T',
    onAction: () => console.log('Navigate to Themes'),
  },
  {
    id: 'issues',
    label: 'Go to Issues',
    shortcut: '⌘I',
    onAction: () => console.log('Navigate to Issues'),
  },
  {
    id: 'roadmap',
    label: 'Go to Roadmap',
    shortcut: '⌘R',
    onAction: () => console.log('Navigate to Roadmap'),
  },
]

// Interactive wrapper component
function SearchCommandPaletteWrapper(props: { defaultOpen?: boolean; defaultQuery?: string; loading?: boolean }) {
  const [open, setOpen] = useState(props.defaultOpen ?? true)
  const [query, setQuery] = useState(props.defaultQuery ?? '')
  const [recentSearches, setRecentSearches] = useState(sampleRecentSearches)

  // Simulate search
  const results = query.length > 0
    ? sampleResults.filter(
        (r) =>
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.subtitle?.toLowerCase().includes(query.toLowerCase())
      )
    : []

  const handleRecentSearchSelect = useCallback((search: string) => {
    setQuery(search)
  }, [])

  const handleClearRecentSearch = useCallback((search: string) => {
    setRecentSearches((prev) => prev.filter((s) => s !== search))
  }, [])

  const handleClearAllRecentSearches = useCallback(() => {
    setRecentSearches([])
  }, [])

  return (
    <div>
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
      >
        Open Search (⌘K)
      </button>
      <SearchCommandPalette
        open={open}
        onClose={() => setOpen(false)}
        query={query}
        onQueryChange={setQuery}
        results={results}
        recentSearches={recentSearches}
        quickActions={sampleQuickActions}
        onResultSelect={(result) => console.log('Selected:', result)}
        onRecentSearchSelect={handleRecentSearchSelect}
        onClearRecentSearch={handleClearRecentSearch}
        onClearAllRecentSearches={handleClearAllRecentSearches}
        loading={props.loading}
      />
    </div>
  )
}

/**
 * Default state with recent searches and quick actions visible
 */
export const Default: Story = {
  render: () => <SearchCommandPaletteWrapper defaultOpen />,
}

/**
 * Search results showing issues, themes, and goals
 */
export const WithResults: Story = {
  render: () => <SearchCommandPaletteWrapper defaultOpen defaultQuery="performance" />,
}

/**
 * Loading state while searching
 */
export const Loading: Story = {
  render: () => <SearchCommandPaletteWrapper defaultOpen defaultQuery="searching..." loading />,
}

/**
 * No results found state
 */
export const NoResults: Story = {
  render: () => <SearchCommandPaletteWrapper defaultOpen defaultQuery="xyznonexistent" />,
}

/**
 * Empty state with no recent searches
 */
export const EmptyState: Story = {
  render: () => {
    const [open, setOpen] = useState(true)
    const [query, setQuery] = useState('')

    return (
      <div>
        <button
          onClick={() => setOpen(true)}
          className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          Open Search
        </button>
        <SearchCommandPalette
          open={open}
          onClose={() => setOpen(false)}
          query={query}
          onQueryChange={setQuery}
          results={[]}
          recentSearches={[]}
          quickActions={[]}
          onResultSelect={() => {}}
        />
      </div>
    )
  },
}

/**
 * All variants showing different states
 */
export const AllStates: Story = {
  render: () => (
    <div className="space-y-4">
      <p className="text-sm text-zinc-500">
        Click the button to see the search palette.
      </p>
      <div className="flex flex-wrap gap-4">
        <SearchCommandPaletteWrapper defaultOpen={false} />
      </div>
    </div>
  ),
}
