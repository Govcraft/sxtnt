import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  ApplicationShell,
  type Repository,
  type UserInfo,
} from '@/src/components/organisms/application-shell'
import type { SearchResult } from '@/src/components/organisms/search-command-palette'

const meta: Meta<typeof ApplicationShell> = {
  title: 'Organisms/ApplicationShell',
  component: ApplicationShell,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Main application layout with sidebar navigation, repository selector, search command palette, and user menu. Built with Catalyst Sidebar and Navbar patterns.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof ApplicationShell>

// Sample data
const sampleRepositories: Repository[] = [
  {
    id: '1',
    owner: 'govcraft',
    name: 'sxtnt',
    fullName: 'govcraft/sxtnt',
    current: true,
  },
  {
    id: '2',
    owner: 'govcraft',
    name: 'acton-reactive',
    fullName: 'govcraft/acton-reactive',
  },
  {
    id: '3',
    owner: 'govcraft',
    name: 'claude-plugins',
    fullName: 'govcraft/claude-plugins',
  },
]

const sampleUser: UserInfo = {
  name: 'Roland Rodriguez',
  email: 'roland@govcraft.ai',
  username: 'rodzilla',
  avatarUrl: 'https://github.com/rodzilla.png',
}

const sampleSearchResults: SearchResult[] = [
  {
    id: '234',
    type: 'issue',
    title: '#234 Application becomes slow with large datasets',
    subtitle: 'Performance degradation when data exceeds 10k rows',
    demandSignal: 'high',
  },
  {
    id: '198',
    type: 'issue',
    title: '#198 Memory leak in WebSocket handler',
    demandSignal: 'medium',
  },
  {
    id: 'theme-1',
    type: 'theme',
    title: 'Performance Issues',
    subtitle: '12 issues • Growing',
    trend: 'growing',
  },
]

// Interactive wrapper
function ApplicationShellWrapper(props: {
  children?: React.ReactNode
  repositories?: Repository[]
}) {
  const [currentRepo, setCurrentRepo] = useState<Repository>(
    props.repositories?.[0] ?? sampleRepositories[0]
  )
  const [searchQuery, setSearchQuery] = useState('')

  // Filter results based on search
  const filteredResults = searchQuery
    ? sampleSearchResults.filter(
        (r) =>
          r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          r.subtitle?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  return (
    <ApplicationShell
      repositories={props.repositories ?? sampleRepositories}
      currentRepository={currentRepo}
      onRepositoryChange={setCurrentRepo}
      user={sampleUser}
      onSignOut={() => console.log('Sign out clicked')}
      searchQuery={searchQuery}
      onSearchQueryChange={setSearchQuery}
      searchResults={filteredResults}
      onSearchResultSelect={(result) => console.log('Search result selected:', result)}
      recentSearches={['memory leak', 'performance', 'windows']}
      onRecentSearchSelect={(search) => setSearchQuery(search)}
      onConnectRepository={() => console.log('Connect repository clicked')}
      onHelpClick={() => console.log('Help clicked')}
      onSettingsClick={() => console.log('Settings clicked')}
    >
      {props.children}
    </ApplicationShell>
  )
}

// Sample page content
function DashboardContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Last sync: 2 minutes ago
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Open Issues', value: '47', change: '+3' },
          { label: 'Response Time', value: '18h', change: '-2h' },
          { label: 'Stale Issues', value: '8', change: '+2' },
          { label: 'Active Themes', value: '5', change: '0' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
          >
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-white">{stat.value}</p>
            <p className="mt-1 text-sm text-zinc-500">
              <span
                className={
                  stat.change.startsWith('+')
                    ? 'text-red-600'
                    : stat.change.startsWith('-')
                      ? 'text-green-600'
                      : 'text-zinc-500'
                }
              >
                {stat.change}
              </span>{' '}
              from last week
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Triage Queue</h2>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          12 issues need your attention. Press <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">⌘K</kbd> to search.
        </p>
      </div>
    </div>
  )
}

/**
 * Default application shell with dashboard content
 */
export const Default: Story = {
  render: () => (
    <ApplicationShellWrapper>
      <DashboardContent />
    </ApplicationShellWrapper>
  ),
}

/**
 * With themes page active
 */
export const ThemesPage: Story = {
  render: () => (
    <ApplicationShellWrapper>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Themes</h1>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {['Performance', 'Windows Support', 'Documentation', 'Security', 'API'].map((theme) => (
            <div
              key={theme}
              className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
            >
              <h3 className="font-medium text-zinc-900 dark:text-white">{theme}</h3>
              <p className="mt-1 text-sm text-zinc-500">12 issues</p>
            </div>
          ))}
        </div>
      </div>
    </ApplicationShellWrapper>
  ),
}

/**
 * Mobile viewport (resize browser to see)
 */
export const Mobile: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
  render: () => (
    <ApplicationShellWrapper>
      <DashboardContent />
    </ApplicationShellWrapper>
  ),
}

/**
 * Tablet viewport
 */
export const Tablet: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'tablet',
    },
  },
  render: () => (
    <ApplicationShellWrapper>
      <DashboardContent />
    </ApplicationShellWrapper>
  ),
}

/**
 * Single repository (no switcher needed)
 */
export const SingleRepository: Story = {
  render: () => (
    <ApplicationShellWrapper repositories={[sampleRepositories[0]]}>
      <DashboardContent />
    </ApplicationShellWrapper>
  ),
}

/**
 * Empty state - no repositories connected
 */
export const NoRepositories: Story = {
  render: () => (
    <ApplicationShellWrapper repositories={[]}>
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
          No repositories connected
        </h2>
        <p className="mt-2 text-sm text-zinc-500">
          Connect your first GitHub repository to get started.
        </p>
        <button className="mt-4 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
          Connect Repository
        </button>
      </div>
    </ApplicationShellWrapper>
  ),
}
