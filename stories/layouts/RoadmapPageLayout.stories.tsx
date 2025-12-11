import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  RoadmapPageLayout,
  RoadmapPageLayoutSkeleton,
} from '@/src/components/layouts/roadmap-page-layout'
import {
  RoadmapPage,
  RoadmapPageSkeleton,
  type Goal,
  type GoalSortOption,
  type GoalFilterOption,
} from '@/src/components/organisms/roadmap-page'
import { Button } from '@/src/components/atoms/button'
import { ArrowDownTrayIcon, CalendarIcon, ChartBarIcon } from '@heroicons/react/20/solid'

const meta: Meta<typeof RoadmapPageLayout> = {
  title: 'Layouts/RoadmapPageLayout',
  component: RoadmapPageLayout,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
A page layout component for the Roadmap view that provides consistent page structure.

**Based on wireframes WF-6 and screen-mockups §4:**
- Page header with title, description, and "New Goal" action button
- Responsive padding (16px mobile, 24px tablet/desktop)
- Maximum content width constraint (6xl by default)
- Tab navigation + kanban/list layout support

**Features:**
- Customizable page title and description
- Optional "New Goal" button with callback
- Custom action buttons support
- Loading skeleton state
- Responsive padding and max-width options

**Usage:**
\`\`\`tsx
<RoadmapPageLayout
  title="Roadmap"
  description="Track progress toward your project goals"
  onNewGoal={() => setShowModal(true)}
>
  <RoadmapPage goals={goals} ... />
</RoadmapPageLayout>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    showNewGoalButton: { control: 'boolean' },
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
type Story = StoryObj<typeof RoadmapPageLayout>

// =============================================================================
// Sample Data
// =============================================================================

const sampleGoals: Goal[] = [
  // In Progress goals
  {
    id: 'goal-1',
    title: 'v2.1 Performance Improvements',
    description: 'Improve application performance for users with large datasets',
    status: 'in_progress',
    linkedIssueCount: 12,
    linkedPRCount: 5,
    progress: 67,
    targetRelease: 'January 2025',
    createdAt: new Date('2024-10-15'),
    lastActivityAt: new Date('2024-12-09'),
  },
  {
    id: 'goal-2',
    title: 'Accessibility Compliance',
    description: 'Achieve WCAG 2.1 AA compliance across all screens',
    status: 'in_progress',
    linkedIssueCount: 8,
    linkedPRCount: 3,
    progress: 45,
    targetRelease: 'February 2025',
    blockerMessage: 'Waiting on design system updates',
    createdAt: new Date('2024-11-01'),
    lastActivityAt: new Date('2024-12-08'),
  },
  // Planned goals
  {
    id: 'goal-3',
    title: 'v3.0 Major Rewrite',
    description: 'Complete rewrite using new architecture patterns',
    status: 'planned',
    linkedIssueCount: 0,
    linkedPRCount: 0,
    progress: 0,
    targetRelease: 'Q2 2025',
    createdAt: new Date('2024-12-01'),
    lastActivityAt: new Date('2024-12-01'),
  },
  {
    id: 'goal-4',
    title: 'Documentation Overhaul',
    description: 'Comprehensive documentation rewrite with tutorials and examples',
    status: 'planned',
    linkedIssueCount: 0,
    linkedPRCount: 0,
    progress: 0,
    createdAt: new Date('2024-11-20'),
    lastActivityAt: new Date('2024-11-20'),
  },
  {
    id: 'goal-5',
    title: 'Mobile App Development',
    description: 'Native mobile applications for iOS and Android',
    status: 'planned',
    linkedIssueCount: 0,
    linkedPRCount: 0,
    progress: 0,
    targetRelease: 'Q3 2025',
    createdAt: new Date('2024-11-15'),
    lastActivityAt: new Date('2024-11-15'),
  },
  // Completed goals
  {
    id: 'goal-6',
    title: 'v2.0 Release',
    description: 'Major version release with new features and improvements',
    status: 'completed',
    linkedIssueCount: 23,
    linkedPRCount: 12,
    progress: 100,
    targetRelease: 'November 2024',
    createdAt: new Date('2024-08-01'),
    lastActivityAt: new Date('2024-11-15'),
  },
  {
    id: 'goal-7',
    title: 'v1.9 Hotfixes',
    description: 'Critical bug fixes for v1.9 release',
    status: 'completed',
    linkedIssueCount: 12,
    linkedPRCount: 8,
    progress: 100,
    targetRelease: 'October 2024',
    createdAt: new Date('2024-09-01'),
    lastActivityAt: new Date('2024-10-15'),
  },
  {
    id: 'goal-8',
    title: 'v1.8 Features',
    description: 'Feature enhancements for v1.8 release',
    status: 'completed',
    linkedIssueCount: 15,
    linkedPRCount: 10,
    progress: 100,
    targetRelease: 'August 2024',
    createdAt: new Date('2024-06-01'),
    lastActivityAt: new Date('2024-08-01'),
  },
  {
    id: 'goal-9',
    title: 'Windows Support',
    description: 'Improve support for Windows platform',
    status: 'completed',
    linkedIssueCount: 8,
    linkedPRCount: 4,
    progress: 100,
    createdAt: new Date('2024-07-01'),
    lastActivityAt: new Date('2024-09-01'),
  },
  // Deferred goals
  {
    id: 'goal-10',
    title: 'Legacy Browser Support',
    description: 'Support for IE11 and other legacy browsers',
    status: 'deferred',
    linkedIssueCount: 6,
    linkedPRCount: 0,
    progress: 15,
    createdAt: new Date('2024-05-01'),
    lastActivityAt: new Date('2024-06-15'),
  },
]

// =============================================================================
// Interactive Wrapper Components
// =============================================================================

function InteractiveRoadmapWrapper() {
  const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')
  const [sortBy, setSortBy] = useState<GoalSortOption>('recent')
  const [filterBy, setFilterBy] = useState<GoalFilterOption>('all')
  const [showArchived, setShowArchived] = useState(false)

  return (
    <RoadmapPageLayout
      title="Roadmap"
      description="Track progress toward your project goals"
      onNewGoal={() => console.log('New goal clicked')}
    >
      <RoadmapPage
        goals={sampleGoals}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        sortBy={sortBy}
        onSortChange={setSortBy}
        filterBy={filterBy}
        onFilterChange={setFilterBy}
        showArchived={showArchived}
        onToggleArchived={() => setShowArchived(!showArchived)}
        onGoalClick={(goal) => console.log('Goal clicked:', goal.id, goal.title)}
        onLearnMore={() => console.log('Learn more clicked')}
        hideHeader // Header is provided by the layout
      />
    </RoadmapPageLayout>
  )
}

// =============================================================================
// Stories
// =============================================================================

/**
 * Default roadmap page layout with full functionality
 */
export const Default: Story = {
  render: () => <InteractiveRoadmapWrapper />,
  parameters: {
    docs: {
      description: {
        story:
          'The complete roadmap page layout with header, description, new goal button, and integrated RoadmapPage component.',
      },
    },
  },
}

/**
 * Page layout without description
 */
export const WithoutDescription: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    return (
      <RoadmapPageLayout
        title="Roadmap"
        onNewGoal={() => console.log('New goal clicked')}
      >
        <RoadmapPage
          goals={sampleGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
    )
  },
}

/**
 * Page layout with custom title
 */
export const CustomTitle: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    return (
      <RoadmapPageLayout
        title="Project Goals"
        description="Manage and track your development milestones"
        onNewGoal={() => console.log('New goal clicked')}
      >
        <RoadmapPage
          goals={sampleGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
    )
  },
}

/**
 * Page layout with custom action buttons
 */
export const WithCustomActions: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    return (
      <RoadmapPageLayout
        title="Roadmap"
        description="Track progress toward your project goals"
        showNewGoalButton={false}
        actions={
          <>
            <Button outline onClick={() => console.log('Export clicked')}>
              <ArrowDownTrayIcon className="size-5" data-slot="icon" />
              Export
            </Button>
            <Button outline onClick={() => console.log('Timeline clicked')}>
              <CalendarIcon className="size-5" data-slot="icon" />
              Timeline View
            </Button>
            <Button color="blue" onClick={() => console.log('New goal clicked')}>
              Create Goal
            </Button>
          </>
        }
      >
        <RoadmapPage
          goals={sampleGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Page layout with custom action buttons instead of the default "New Goal" button.',
      },
    },
  },
}

/**
 * Page layout without the new goal button
 */
export const WithoutNewGoalButton: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    return (
      <RoadmapPageLayout
        title="Roadmap"
        description="Track progress toward your project goals"
        showNewGoalButton={false}
      >
        <RoadmapPage
          goals={sampleGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
    )
  },
}

/**
 * Loading state for the entire page
 */
export const Loading: Story = {
  render: () => (
    <RoadmapPageLayout
      title="Roadmap"
      description="Track progress toward your project goals"
      loading
      onNewGoal={() => console.log('New goal clicked')}
    >
      <RoadmapPageSkeleton columnCount={3} cardsPerColumn={2} showControls />
    </RoadmapPageLayout>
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
 * Empty state - no goals
 */
export const EmptyNoGoals: Story = {
  render: () => (
    <RoadmapPageLayout
      title="Roadmap"
      description="Track progress toward your project goals"
      onNewGoal={() => console.log('New goal clicked')}
    >
      <RoadmapPage
        goals={[]}
        onNewGoal={() => console.log('New goal clicked')}
        onLearnMore={() => console.log('Learn more clicked')}
        hideHeader
      />
    </RoadmapPageLayout>
  ),
}

/**
 * In Progress goals only
 */
export const InProgressOnly: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')
    const [filterBy, setFilterBy] = useState<GoalFilterOption>('in_progress')

    return (
      <RoadmapPageLayout
        title="Roadmap"
        description="Track progress toward your project goals"
        onNewGoal={() => console.log('New goal clicked')}
      >
        <RoadmapPage
          goals={sampleGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          filterBy={filterBy}
          onFilterChange={setFilterBy}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Filtered to show only "In Progress" goals.',
      },
    },
  },
}

/**
 * With deferred goals visible
 */
export const WithDeferredGoals: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')
    const [showArchived, setShowArchived] = useState(true)

    return (
      <RoadmapPageLayout
        title="Roadmap"
        description="Track progress toward your project goals"
        onNewGoal={() => console.log('New goal clicked')}
      >
        <RoadmapPage
          goals={sampleGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          showArchived={showArchived}
          onToggleArchived={() => setShowArchived(!showArchived)}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Roadmap with the deferred column visible (4 columns).',
      },
    },
  },
}

/**
 * Smaller max-width variant
 */
export const NarrowWidth: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    return (
      <RoadmapPageLayout
        title="Roadmap"
        description="Track progress toward your project goals"
        maxWidth="4xl"
        onNewGoal={() => console.log('New goal clicked')}
      >
        <RoadmapPage
          goals={sampleGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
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
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    return (
      <RoadmapPageLayout
        title="Roadmap"
        description="Track progress toward your project goals"
        maxWidth="full"
        onNewGoal={() => console.log('New goal clicked')}
      >
        <RoadmapPage
          goals={sampleGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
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
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    return (
      <RoadmapPageLayout
        title="Roadmap"
        description="Track progress toward your project goals"
        padding="sm"
        onNewGoal={() => console.log('New goal clicked')}
      >
        <RoadmapPage
          goals={sampleGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
    )
  },
}

/**
 * Large padding variant
 */
export const LargePadding: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    return (
      <RoadmapPageLayout
        title="Roadmap"
        description="Track progress toward your project goals"
        padding="lg"
        onNewGoal={() => console.log('New goal clicked')}
      >
        <RoadmapPage
          goals={sampleGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
    )
  },
}

/**
 * No padding variant (for embedding in other layouts)
 */
export const NoPadding: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    return (
      <div className="bg-zinc-100 p-4 dark:bg-zinc-950">
        <div className="rounded-lg bg-white p-4 dark:bg-zinc-900">
          <RoadmapPageLayout
            title="Roadmap"
            description="Track progress toward your project goals"
            padding="none"
            onNewGoal={() => console.log('New goal clicked')}
          >
            <RoadmapPage
              goals={sampleGoals}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onGoalClick={(goal) => console.log('Goal clicked:', goal)}
              hideHeader
            />
          </RoadmapPageLayout>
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
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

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
            className="flex items-center rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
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
            className="flex items-center rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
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
            <RoadmapPageLayout
              title="Roadmap"
              description="Track progress toward your project goals"
              onNewGoal={() => console.log('New goal clicked')}
            >
              <RoadmapPage
                goals={sampleGoals}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onGoalClick={(goal) => console.log('Goal clicked:', goal)}
                hideHeader
              />
            </RoadmapPageLayout>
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
          'Demonstrates the RoadmapPageLayout integrated with a sidebar navigation, showing how it would appear in the full application context.',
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
  render: () => <RoadmapPageLayoutSkeleton />,
  parameters: {
    docs: {
      description: {
        story:
          'Standalone skeleton component for the roadmap page layout. Use when loading the entire page.',
      },
    },
  },
}

/**
 * Skeleton without header
 */
export const SkeletonWithoutHeader: Story = {
  render: () => <RoadmapPageLayoutSkeleton showHeader={false} />,
}

/**
 * Skeleton without description
 */
export const SkeletonWithoutDescription: Story = {
  render: () => <RoadmapPageLayoutSkeleton showDescription={false} />,
}

/**
 * Skeleton with 4 columns (deferred visible)
 */
export const SkeletonFourColumns: Story = {
  render: () => <RoadmapPageLayoutSkeleton columnCount={4} />,
  parameters: {
    docs: {
      description: {
        story: 'Skeleton with 4 kanban columns (including deferred).',
      },
    },
  },
}

/**
 * Skeleton with custom content
 */
export const SkeletonCustomContent: Story = {
  render: () => (
    <RoadmapPageLayoutSkeleton>
      <div className="space-y-4">
        <p className="text-sm text-zinc-500">Custom loading content can be provided...</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="h-48 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-48 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-48 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    </RoadmapPageLayoutSkeleton>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton with custom content passed as children instead of the default kanban skeleton.',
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
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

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

        <RoadmapPageLayout
          title="Roadmap"
          description="Track progress toward your project goals"
          onNewGoal={() => console.log('New goal clicked')}
        >
          <RoadmapPage
            goals={sampleGoals}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onGoalClick={(goal) => console.log('Goal clicked:', goal)}
            hideHeader
          />
        </RoadmapPageLayout>

        <div className="rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
          <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Responsive Breakpoints
          </h3>
          <ul className="mt-2 space-y-1 text-sm text-zinc-500 dark:text-zinc-400">
            <li>
              <strong>Mobile (&lt;768px):</strong> Single column kanban, stacked header
            </li>
            <li>
              <strong>Tablet (768-1024px):</strong> 2 column kanban (3 columns on md:), inline header
            </li>
            <li>
              <strong>Desktop (&gt;1024px):</strong> 3 column kanban (4 with deferred), full header layout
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
          'Demonstrates responsive behavior of the roadmap page layout across different screen sizes.',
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
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    return (
      <div className="dark bg-zinc-950 min-h-screen">
        <RoadmapPageLayout
          title="Roadmap"
          description="Track progress toward your project goals"
          onNewGoal={() => console.log('New goal clicked')}
        >
          <RoadmapPage
            goals={sampleGoals}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onGoalClick={(goal) => console.log('Goal clicked:', goal)}
            hideHeader
          />
        </RoadmapPageLayout>
      </div>
    )
  },
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Roadmap page layout in dark mode.',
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
      <RoadmapPageLayoutSkeleton />
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
}

// =============================================================================
// Real-World sxtnt Examples
// =============================================================================

/**
 * Performance Release Goals
 */
export const PerformanceReleaseExample: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')

    const performanceGoals: Goal[] = [
      {
        id: 'perf-1',
        title: 'v2.1 Memory Optimization',
        description: 'Reduce memory footprint by 40% for large dataset operations',
        status: 'in_progress',
        linkedIssueCount: 8,
        linkedPRCount: 4,
        progress: 72,
        targetRelease: 'January 2025',
        lastActivityAt: new Date(),
      },
      {
        id: 'perf-2',
        title: 'v2.1 Startup Time',
        description: 'Improve cold start time from 3s to under 1s',
        status: 'in_progress',
        linkedIssueCount: 5,
        linkedPRCount: 2,
        progress: 45,
        targetRelease: 'January 2025',
        blockerMessage: 'Dependency upgrade needed for tree-shaking',
        lastActivityAt: new Date(Date.now() - 86400000),
      },
      {
        id: 'perf-3',
        title: 'v2.2 Query Optimization',
        description: 'Implement query caching and batch loading',
        status: 'planned',
        linkedIssueCount: 3,
        linkedPRCount: 0,
        progress: 0,
        targetRelease: 'Q1 2025',
        lastActivityAt: new Date(Date.now() - 86400000 * 7),
      },
      {
        id: 'perf-4',
        title: 'v1.9 Performance Fixes',
        description: 'Hot fixes for critical performance regressions',
        status: 'completed',
        linkedIssueCount: 6,
        linkedPRCount: 6,
        progress: 100,
        lastActivityAt: new Date(Date.now() - 86400000 * 30),
      },
    ]

    return (
      <RoadmapPageLayout
        title="Performance Roadmap"
        description="Tracking performance improvements across releases"
        onNewGoal={() => console.log('New performance goal clicked')}
        actions={
          <Button outline onClick={() => console.log('View metrics')}>
            <ChartBarIcon className="size-5" data-slot="icon" />
            View Metrics
          </Button>
        }
      >
        <RoadmapPage
          goals={performanceGoals}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          hideHeader
        />
      </RoadmapPageLayout>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Real-world example: A performance-focused roadmap for sxtnt showing memory optimization and startup time goals.',
      },
    },
  },
}
