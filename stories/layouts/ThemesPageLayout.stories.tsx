import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  ThemesPageLayout,
  ThemesPageLayoutSkeleton,
} from '@/src/components/layouts/themes-page-layout'
import {
  ThemeListPage,
  ThemeListPageSkeleton,
  type Theme,
  type ThemeSortOption,
} from '@/src/components/organisms/theme-list-page'
import { Button } from '@/src/components/atoms/button'
import { ArrowDownTrayIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/20/solid'

const meta: Meta<typeof ThemesPageLayout> = {
  title: 'Layouts/ThemesPageLayout',
  component: ThemesPageLayout,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
A page layout component for the Themes list view that provides consistent page structure.

**Based on screen-mockups §2:**
- Page header with title, description, and action buttons
- Responsive padding (16px mobile, 24px tablet/desktop)
- Maximum content width constraint (6xl by default)
- Tab navigation + responsive grid layout support

**Features:**
- Customizable page title and description
- Optional "New Theme" button with callback
- Custom action buttons support
- Loading skeleton state
- Responsive padding and max-width options

**Usage:**
\`\`\`tsx
<ThemesPageLayout
  title="Themes"
  description="Patterns automatically discovered across your issues"
  onNewTheme={() => setShowModal(true)}
>
  <ThemeListPage themes={themes} ... />
</ThemesPageLayout>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    showNewThemeButton: { control: 'boolean' },
    loading: { control: 'boolean' },
    maxWidth: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl', '4xl', '6xl', 'full'],
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof ThemesPageLayout>

// =============================================================================
// Sample Data
// =============================================================================

const sampleThemes: Theme[] = [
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
  // Archived themes
  {
    id: 'theme-9',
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
]

// =============================================================================
// Interactive Wrapper Components
// =============================================================================

function InteractiveThemeListWrapper() {
  const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')
  const [sortBy, setSortBy] = useState<ThemeSortOption>('issues-desc')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <ThemesPageLayout
      title="Themes"
      description="Patterns automatically discovered across your issues"
      onNewTheme={() => console.log('New theme clicked')}
    >
      <ThemeListPage
        themes={sampleThemes}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        sortBy={sortBy}
        onSortChange={setSortBy}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onThemeClick={(theme) => console.log('Theme clicked:', theme.id, theme.name)}
        onConnectRepo={() => console.log('Connect repo clicked')}
        onLearnMore={() => console.log('Learn more clicked')}
        hideHeader // Header is provided by the layout
      />
    </ThemesPageLayout>
  )
}

// =============================================================================
// Stories
// =============================================================================

/**
 * Default themes page layout with full functionality
 */
export const Default: Story = {
  render: () => <InteractiveThemeListWrapper />,
  parameters: {
    docs: {
      description: {
        story:
          'The complete themes page layout with header, description, new theme button, and integrated ThemeListPage component.',
      },
    },
  },
}

/**
 * Page layout without description
 */
export const WithoutDescription: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <ThemesPageLayout
        title="Themes"
        onNewTheme={() => console.log('New theme clicked')}
      >
        <ThemeListPage
          themes={sampleThemes}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          hideHeader
        />
      </ThemesPageLayout>
    )
  },
}

/**
 * Page layout with custom title
 */
export const CustomTitle: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <ThemesPageLayout
        title="Issue Patterns"
        description="AI-detected patterns and themes from your repository issues"
        onNewTheme={() => console.log('New theme clicked')}
      >
        <ThemeListPage
          themes={sampleThemes}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          hideHeader
        />
      </ThemesPageLayout>
    )
  },
}

/**
 * Page layout with custom action buttons
 */
export const WithCustomActions: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <ThemesPageLayout
        title="Themes"
        description="Patterns automatically discovered across your issues"
        showNewThemeButton={false}
        actions={
          <>
            <Button outline onClick={() => console.log('Export clicked')}>
              <ArrowDownTrayIcon className="size-5" data-slot="icon" />
              Export
            </Button>
            <Button outline onClick={() => console.log('Filter clicked')}>
              <AdjustmentsHorizontalIcon className="size-5" data-slot="icon" />
              Advanced Filters
            </Button>
            <Button color="blue" onClick={() => console.log('New theme clicked')}>
              Create Theme
            </Button>
          </>
        }
      >
        <ThemeListPage
          themes={sampleThemes}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          hideHeader
        />
      </ThemesPageLayout>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Page layout with custom action buttons instead of the default "New Theme" button.',
      },
    },
  },
}

/**
 * Page layout without the new theme button
 */
export const WithoutNewThemeButton: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <ThemesPageLayout
        title="Themes"
        description="Patterns automatically discovered across your issues"
        showNewThemeButton={false}
      >
        <ThemeListPage
          themes={sampleThemes}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          hideHeader
        />
      </ThemesPageLayout>
    )
  },
}

/**
 * Loading state for the entire page
 */
export const Loading: Story = {
  render: () => (
    <ThemesPageLayout
      title="Themes"
      description="Patterns automatically discovered across your issues"
      loading
      onNewTheme={() => console.log('New theme clicked')}
    >
      <ThemeListPageSkeleton cardCount={6} showControls />
    </ThemesPageLayout>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Loading state showing skeleton placeholders for the header and content.',
      },
    },
  },
}

/**
 * Empty state - first time user
 */
export const EmptyFirstTimeUser: Story = {
  render: () => (
    <ThemesPageLayout
      title="Themes"
      description="Patterns automatically discovered across your issues"
      onNewTheme={() => console.log('New theme clicked')}
    >
      <ThemeListPage
        themes={[]}
        isFirstTimeUser
        onConnectRepo={() => console.log('Connect repo clicked')}
        onLearnMore={() => console.log('Learn more clicked')}
        hideHeader
      />
    </ThemesPageLayout>
  ),
}

/**
 * Empty state - no themes detected
 */
export const EmptyNoThemes: Story = {
  render: () => (
    <ThemesPageLayout
      title="Themes"
      description="Patterns automatically discovered across your issues"
      onNewTheme={() => console.log('New theme clicked')}
    >
      <ThemeListPage
        themes={[]}
        onLearnMore={() => console.log('Learn more clicked')}
        hideHeader
      />
    </ThemesPageLayout>
  ),
}

/**
 * Smaller max-width variant
 */
export const NarrowWidth: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <ThemesPageLayout
        title="Themes"
        description="Patterns automatically discovered across your issues"
        maxWidth="4xl"
        onNewTheme={() => console.log('New theme clicked')}
      >
        <ThemeListPage
          themes={sampleThemes}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          hideHeader
        />
      </ThemesPageLayout>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Page layout with a narrower max-width (4xl) for a more compact view.',
      },
    },
  },
}

/**
 * Full width variant
 */
export const FullWidth: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <ThemesPageLayout
        title="Themes"
        description="Patterns automatically discovered across your issues"
        maxWidth="full"
        onNewTheme={() => console.log('New theme clicked')}
      >
        <ThemeListPage
          themes={sampleThemes}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          hideHeader
        />
      </ThemesPageLayout>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Page layout with full width, no max-width constraint.',
      },
    },
  },
}

/**
 * Small padding variant
 */
export const SmallPadding: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <ThemesPageLayout
        title="Themes"
        description="Patterns automatically discovered across your issues"
        padding="sm"
        onNewTheme={() => console.log('New theme clicked')}
      >
        <ThemeListPage
          themes={sampleThemes}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          hideHeader
        />
      </ThemesPageLayout>
    )
  },
}

/**
 * Large padding variant
 */
export const LargePadding: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <ThemesPageLayout
        title="Themes"
        description="Patterns automatically discovered across your issues"
        padding="lg"
        onNewTheme={() => console.log('New theme clicked')}
      >
        <ThemeListPage
          themes={sampleThemes}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onThemeClick={(theme) => console.log('Theme clicked:', theme)}
          hideHeader
        />
      </ThemesPageLayout>
    )
  },
}

/**
 * No padding variant (for embedding in other layouts)
 */
export const NoPadding: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <div className="bg-zinc-100 p-4 dark:bg-zinc-950">
        <div className="rounded-lg bg-white p-4 dark:bg-zinc-900">
          <ThemesPageLayout
            title="Themes"
            description="Patterns automatically discovered across your issues"
            padding="none"
            onNewTheme={() => console.log('New theme clicked')}
          >
            <ThemeListPage
              themes={sampleThemes}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onThemeClick={(theme) => console.log('Theme clicked:', theme)}
              hideHeader
            />
          </ThemesPageLayout>
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Page layout with no padding, useful when embedding in other containers.',
      },
    },
  },
}

/**
 * Integrated with SidebarLayout (full app context)
 */
export const InSidebarLayout: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    // Simulated sidebar content
    const sidebar = (
      <div className="flex h-full flex-col bg-zinc-50 dark:bg-zinc-900">
        <div className="p-4">
          <div className="text-lg font-semibold text-zinc-900 dark:text-white">sxtnt</div>
        </div>
        <nav className="flex-1 space-y-1 px-2">
          <a
            href="#"
            className="flex items-center rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Dashboard
          </a>
          <a
            href="#"
            className="flex items-center rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
          >
            Themes
          </a>
          <a
            href="#"
            className="flex items-center rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Issues
          </a>
          <a
            href="#"
            className="flex items-center rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Roadmap
          </a>
        </nav>
      </div>
    )

    return (
      <div className="flex h-screen bg-zinc-100 dark:bg-zinc-950">
        {/* Sidebar */}
        <div className="hidden w-64 lg:block">{sidebar}</div>

        {/* Main content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto bg-white dark:bg-zinc-900 lg:rounded-tl-xl">
            <ThemesPageLayout
              title="Themes"
              description="Patterns automatically discovered across your issues"
              onNewTheme={() => console.log('New theme clicked')}
            >
              <ThemeListPage
                themes={sampleThemes}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onThemeClick={(theme) => console.log('Theme clicked:', theme)}
                hideHeader
              />
            </ThemesPageLayout>
          </div>
        </div>
      </div>
    )
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story:
          'Demonstrates the ThemesPageLayout integrated with a sidebar navigation, showing how it would appear in the full application context.',
      },
    },
  },
}

// =============================================================================
// Skeleton Stories
// =============================================================================

/**
 * Standalone skeleton component
 */
export const SkeletonOnly: Story = {
  render: () => <ThemesPageLayoutSkeleton />,
  parameters: {
    docs: {
      description: {
        story:
          'Standalone skeleton component for the themes page layout. Use when loading the entire page.',
      },
    },
  },
}

/**
 * Skeleton without header
 */
export const SkeletonWithoutHeader: Story = {
  render: () => <ThemesPageLayoutSkeleton showHeader={false} />,
}

/**
 * Skeleton without description
 */
export const SkeletonWithoutDescription: Story = {
  render: () => <ThemesPageLayoutSkeleton showDescription={false} />,
}

/**
 * Skeleton with custom content
 */
export const SkeletonCustomContent: Story = {
  render: () => (
    <ThemesPageLayoutSkeleton>
      <div className="space-y-4">
        <p className="text-sm text-zinc-500">Custom loading content can be provided...</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="h-32 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-32 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    </ThemesPageLayoutSkeleton>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton with custom content passed as children instead of the default grid skeleton.',
      },
    },
  },
}

// =============================================================================
// Responsive Demo
// =============================================================================

/**
 * Responsive behavior demonstration
 */
export const ResponsiveDemo: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Responsive Layout Demonstration
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Resize the browser window to see responsive behavior
          </p>
        </div>

        <ThemesPageLayout
          title="Themes"
          description="Patterns automatically discovered across your issues"
          onNewTheme={() => console.log('New theme clicked')}
        >
          <ThemeListPage
            themes={sampleThemes}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onThemeClick={(theme) => console.log('Theme clicked:', theme)}
            hideHeader
          />
        </ThemesPageLayout>

        <div className="rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
          <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Responsive Breakpoints
          </h3>
          <ul className="mt-2 space-y-1 text-sm text-zinc-500 dark:text-zinc-400">
            <li>
              <strong>Mobile (&lt;768px):</strong> Single column grid, stacked header
            </li>
            <li>
              <strong>Tablet (768-1024px):</strong> 2 column grid, inline header
            </li>
            <li>
              <strong>Desktop (&gt;1024px):</strong> 3 column grid, full header layout
            </li>
          </ul>
        </div>
      </div>
    )
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story:
          'Demonstrates responsive behavior of the themes page layout across different screen sizes.',
      },
    },
  },
}

// =============================================================================
// Dark Mode Stories
// =============================================================================

/**
 * Dark mode appearance
 */
export const DarkMode: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')

    return (
      <div className="dark bg-zinc-950 min-h-screen">
        <ThemesPageLayout
          title="Themes"
          description="Patterns automatically discovered across your issues"
          onNewTheme={() => console.log('New theme clicked')}
        >
          <ThemeListPage
            themes={sampleThemes}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onThemeClick={(theme) => console.log('Theme clicked:', theme)}
            hideHeader
          />
        </ThemesPageLayout>
      </div>
    )
  },
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Themes page layout in dark mode.',
      },
    },
  },
}

/**
 * Dark mode loading state
 */
export const DarkModeLoading: Story = {
  render: () => (
    <div className="dark bg-zinc-950 min-h-screen">
      <ThemesPageLayoutSkeleton />
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
}
