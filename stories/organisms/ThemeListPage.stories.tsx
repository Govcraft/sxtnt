import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  ThemeListPage,
  ThemeListPageSkeleton,
  type Theme,
  type ThemeSortOption,
} from '@/src/components/organisms/theme-list-page'

const meta: Meta<typeof ThemeListPage> = {
  title: 'Organisms/ThemeListPage',
  component: ThemeListPage,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A complete theme list page with tab navigation (Active/Emerging/Archived), search, sort, and responsive grid layout. Features empty states, loading skeletons, and pagination support.',
      },
    },
  },
  argTypes: {
    activeTab: {
      control: 'select',
      options: ['active', 'emerging', 'archived'],
    },
    sortBy: {
      control: 'select',
      options: [
        'name-asc',
        'name-desc',
        'issues-asc',
        'issues-desc',
        'confidence-asc',
        'confidence-desc',
        'recent',
      ],
    },
    loading: { control: 'boolean' },
    hideHeader: { control: 'boolean' },
    hideControls: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof ThemeListPage>

// =============================================================================
// Sample Data
// =============================================================================

const sampleThemes: Theme[] = [
  // Active themes
  {
    id: 'theme-1',
    name: 'Performance Issues',
    description:
      'Issues related to speed, memory usage, and resource consumption across the application.',
    issueCount: 24,
    trend: 'growing',
    confidence: 92,
    keywords: ['slow', 'timeout', 'memory', 'CPU', 'benchmark'],
    status: 'active',
    createdAt: new Date('2024-10-15'),
    lastActivityAt: new Date('2024-12-09'),
  },
  {
    id: 'theme-2',
    name: 'Documentation',
    description: 'Missing or unclear documentation, README improvements, and API reference updates.',
    issueCount: 18,
    trend: 'stable',
    confidence: 88,
    keywords: ['docs', 'readme', 'guide', 'tutorial', 'api'],
    status: 'active',
    createdAt: new Date('2024-09-01'),
    lastActivityAt: new Date('2024-12-08'),
  },
  {
    id: 'theme-3',
    name: 'Windows Compatibility',
    description: 'Platform-specific issues affecting Windows users, including path handling and CLI behavior.',
    issueCount: 12,
    trend: 'declining',
    confidence: 85,
    keywords: ['windows', 'path', 'cmd', 'powershell', 'wsl'],
    status: 'active',
    createdAt: new Date('2024-08-20'),
    lastActivityAt: new Date('2024-12-07'),
  },
  {
    id: 'theme-4',
    name: 'Authentication & Security',
    description: 'Security-related concerns, OAuth issues, and access control improvements.',
    issueCount: 9,
    trend: 'stable',
    confidence: 78,
    keywords: ['auth', 'oauth', 'security', 'token', 'permission'],
    status: 'active',
    createdAt: new Date('2024-11-01'),
    lastActivityAt: new Date('2024-12-06'),
  },
  {
    id: 'theme-5',
    name: 'Mobile Responsiveness',
    description: 'UI issues on mobile devices, touch interactions, and responsive layout problems.',
    issueCount: 7,
    trend: 'growing',
    confidence: 72,
    keywords: ['mobile', 'responsive', 'touch', 'viewport', 'ios', 'android'],
    status: 'active',
    createdAt: new Date('2024-11-15'),
    lastActivityAt: new Date('2024-12-05'),
  },
  {
    id: 'theme-6',
    name: 'API Rate Limiting',
    description: 'Issues with API rate limits, quota management, and retry handling.',
    issueCount: 5,
    trend: 'stable',
    confidence: 65,
    keywords: ['rate-limit', 'quota', 'api', '429', 'retry'],
    status: 'active',
    createdAt: new Date('2024-10-25'),
    lastActivityAt: new Date('2024-12-04'),
  },

  // Emerging themes
  {
    id: 'theme-7',
    name: 'AI Feature Requests',
    description: 'Requests for AI-powered features including auto-categorization and smart suggestions.',
    issueCount: 8,
    trend: 'growing',
    confidence: 58,
    keywords: ['ai', 'ml', 'auto', 'suggest', 'smart'],
    status: 'emerging',
    createdAt: new Date('2024-12-01'),
    lastActivityAt: new Date('2024-12-09'),
  },
  {
    id: 'theme-8',
    name: 'Dark Mode Issues',
    description: 'Problems with dark mode theming, color contrast, and theme switching.',
    issueCount: 4,
    trend: 'growing',
    confidence: 52,
    keywords: ['dark', 'theme', 'contrast', 'color'],
    status: 'emerging',
    createdAt: new Date('2024-12-03'),
    lastActivityAt: new Date('2024-12-08'),
  },
  {
    id: 'theme-9',
    name: 'Internationalization',
    description: 'Localization requests and issues with non-English content handling.',
    issueCount: 3,
    trend: 'stable',
    confidence: 45,
    keywords: ['i18n', 'l10n', 'translation', 'locale', 'rtl'],
    status: 'emerging',
    createdAt: new Date('2024-12-05'),
    lastActivityAt: new Date('2024-12-07'),
  },

  // Archived themes
  {
    id: 'theme-10',
    name: 'Legacy Browser Support',
    description: 'Issues related to IE11 and other legacy browsers that are no longer supported.',
    issueCount: 15,
    trend: 'declining',
    confidence: 95,
    keywords: ['ie11', 'legacy', 'polyfill', 'browser'],
    status: 'archived',
    createdAt: new Date('2024-03-01'),
    lastActivityAt: new Date('2024-09-15'),
  },
  {
    id: 'theme-11',
    name: 'v1.x Migration',
    description: 'Migration issues from v1.x to v2.x that have been resolved.',
    issueCount: 22,
    trend: 'stable',
    confidence: 98,
    keywords: ['migration', 'upgrade', 'breaking', 'v1', 'v2'],
    status: 'archived',
    createdAt: new Date('2024-01-15'),
    lastActivityAt: new Date('2024-06-30'),
  },
]

// =============================================================================
// Interactive Wrapper
// =============================================================================

function ThemeListPageWrapper(props: Partial<React.ComponentProps<typeof ThemeListPage>>) {
  const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')
  const [sortBy, setSortBy] = useState<ThemeSortOption>('issues-desc')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="mx-auto max-w-6xl">
      <ThemeListPage
        themes={sampleThemes}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        sortBy={sortBy}
        onSortChange={setSortBy}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onThemeClick={(theme) => console.log('Theme clicked:', theme.id, theme.name)}
        onNewTheme={() => console.log('New theme clicked')}
        onConnectRepo={() => console.log('Connect repo clicked')}
        onLearnMore={() => console.log('Learn more clicked')}
        {...props}
      />
    </div>
  )
}

// =============================================================================
// Stories
// =============================================================================

/**
 * Default theme list page with all features enabled
 */
export const Default: Story = {
  render: () => <ThemeListPageWrapper />,
}

/**
 * View of emerging themes tab
 */
export const EmergingTab: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('emerging')
    const [sortBy, setSortBy] = useState<ThemeSortOption>('confidence-desc')

    return (
      <div className="mx-auto max-w-6xl">
        <ThemeListPage
          themes={sampleThemes}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          onNewTheme={() => console.log('New theme')}
        />
      </div>
    )
  },
}

/**
 * View of archived themes tab
 */
export const ArchivedTab: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('archived')

    return (
      <div className="mx-auto max-w-6xl">
        <ThemeListPage
          themes={sampleThemes}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
        />
      </div>
    )
  },
}

/**
 * Loading state with skeleton cards
 */
export const Loading: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <ThemeListPage themes={[]} loading />
    </div>
  ),
}

/**
 * Empty state for first-time users
 */
export const EmptyFirstTimeUser: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <ThemeListPage
        themes={[]}
        isFirstTimeUser
        onConnectRepo={() => console.log('Connect repo')}
        onLearnMore={() => console.log('Learn more')}
      />
    </div>
  ),
}

/**
 * Empty state with no themes detected yet
 */
export const EmptyNoThemes: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <ThemeListPage
        themes={[]}
        onLearnMore={() => console.log('Learn more')}
      />
    </div>
  ),
}

/**
 * Empty search results
 */
export const EmptySearchResults: Story = {
  render: () => {
    const [searchQuery, setSearchQuery] = useState('nonexistent-theme')

    return (
      <div className="mx-auto max-w-6xl">
        <ThemeListPage
          themes={sampleThemes}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
        />
      </div>
    )
  },
}

/**
 * With pagination (load more)
 */
export const WithPagination: Story = {
  render: () => {
    const [maxItems, setMaxItems] = useState(3)

    return (
      <div className="mx-auto max-w-6xl">
        <ThemeListPage
          themes={sampleThemes}
          maxItems={maxItems}
          hasMore={maxItems < sampleThemes.filter((t) => t.status === 'active').length}
          onLoadMore={() => setMaxItems((prev) => prev + 3)}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          onNewTheme={() => console.log('New theme')}
        />
      </div>
    )
  },
}

/**
 * Sorted by name ascending
 */
export const SortedByName: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <ThemeListPage
        themes={sampleThemes}
        sortBy="name-asc"
        onThemeClick={(theme) => console.log('Theme clicked:', theme)}
      />
    </div>
  ),
}

/**
 * Sorted by confidence (high to low)
 */
export const SortedByConfidence: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <ThemeListPage
        themes={sampleThemes}
        sortBy="confidence-desc"
        onThemeClick={(theme) => console.log('Theme clicked:', theme)}
      />
    </div>
  ),
}

/**
 * Without header (for embedding in other layouts)
 */
export const WithoutHeader: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <ThemeListPage
        themes={sampleThemes}
        hideHeader
        onThemeClick={(theme) => console.log('Theme clicked:', theme)}
      />
    </div>
  ),
}

/**
 * Without controls (minimal view)
 */
export const WithoutControls: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <ThemeListPage
        themes={sampleThemes}
        hideControls
        onThemeClick={(theme) => console.log('Theme clicked:', theme)}
        onNewTheme={() => console.log('New theme')}
      />
    </div>
  ),
}

/**
 * Custom title
 */
export const CustomTitle: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <ThemeListPage
        themes={sampleThemes}
        title="Issue Themes"
        onThemeClick={(theme) => console.log('Theme clicked:', theme)}
        onNewTheme={() => console.log('New theme')}
      />
    </div>
  ),
}

/**
 * With search filter applied
 */
export const WithSearchFilter: Story = {
  render: () => {
    const [searchQuery, setSearchQuery] = useState('performance')

    return (
      <div className="mx-auto max-w-6xl">
        <ThemeListPage
          themes={sampleThemes}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
        />
      </div>
    )
  },
}

/**
 * Single theme (minimal content)
 */
export const SingleTheme: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <ThemeListPage
        themes={[sampleThemes[0]]}
        onThemeClick={(theme) => console.log('Theme clicked:', theme)}
        onNewTheme={() => console.log('New theme')}
      />
    </div>
  ),
}

/**
 * Many themes (scrolling scenario)
 */
export const ManyThemes: Story = {
  render: () => {
    // Generate many themes for scrolling test
    const manyThemes: Theme[] = Array.from({ length: 20 }, (_, i) => ({
      id: `theme-${i + 1}`,
      name: `Theme ${i + 1}: ${['Performance', 'Security', 'UX', 'Documentation', 'API'][i % 5]}`,
      description: `Description for theme ${i + 1}. This is a sample theme for testing grid layouts and scrolling behavior.`,
      issueCount: Math.floor(Math.random() * 50) + 1,
      trend: (['growing', 'stable', 'declining'] as const)[i % 3],
      confidence: Math.floor(Math.random() * 40) + 60,
      keywords: ['keyword1', 'keyword2', 'keyword3'],
      status: 'active' as const,
      createdAt: new Date(Date.now() - i * 86400000),
      lastActivityAt: new Date(Date.now() - i * 43200000),
    }))

    return (
      <div className="mx-auto max-w-6xl">
        <ThemeListPage
          themes={manyThemes}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          onNewTheme={() => console.log('New theme')}
        />
      </div>
    )
  },
}

// =============================================================================
// Skeleton Stories
// =============================================================================

/**
 * Standalone skeleton component
 */
export const SkeletonOnly: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <ThemeListPageSkeleton cardCount={6} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Standalone skeleton component for the theme grid. Use when loading theme data.',
      },
    },
  },
}

/**
 * Full page skeleton with header and controls
 */
export const SkeletonFull: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl space-y-6">
      <ThemeListPageSkeleton cardCount={6} showHeader showControls />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Full page skeleton including header and control skeletons.',
      },
    },
  },
}

/**
 * Responsive layout demonstration
 */
export const ResponsiveDemo: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="mb-2 text-sm font-medium text-zinc-500">Desktop (3 columns)</h3>
        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <ThemeListPage
            themes={sampleThemes.slice(0, 6)}
            hideHeader
            hideControls
            onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          />
        </div>
      </div>
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        Resize the browser window to see responsive behavior:
        <br />
        Desktop: 3 columns | Tablet (md): 2 columns | Mobile: 1 column
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Demonstrates the responsive grid layout. The grid adjusts from 3 columns on desktop to 2 on tablet to 1 on mobile.',
      },
    },
  },
}
