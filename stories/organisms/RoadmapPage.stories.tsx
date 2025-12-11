import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  RoadmapPage,
  RoadmapPageSkeleton,
  type Goal,
  type GoalSortOption,
  type GoalFilterOption,
  type RoadmapViewMode,
} from '@/src/components/organisms/roadmap-page'

const meta: Meta<typeof RoadmapPage> = {
  title: 'Organisms/RoadmapPage',
  component: RoadmapPage,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A roadmap page with kanban-style goal columns (Planned/In Progress/Completed). Features filtering, sorting, and supports both kanban and list view modes. Goals display progress bars, linked issues/PRs, and optional blocker warnings.',
      },
    },
  },
  argTypes: {
    activeTab: {
      control: 'select',
      options: ['goals', 'releases'],
    },
    sortBy: {
      control: 'select',
      options: [
        'name-asc',
        'name-desc',
        'progress-asc',
        'progress-desc',
        'issues-asc',
        'issues-desc',
        'recent',
      ],
    },
    filterBy: {
      control: 'select',
      options: ['all', 'planned', 'in_progress', 'completed', 'deferred'],
    },
    viewMode: {
      control: 'select',
      options: ['kanban', 'list'],
    },
    loading: { control: 'boolean' },
    hideHeader: { control: 'boolean' },
    hideControls: { control: 'boolean' },
    showArchived: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof RoadmapPage>

// =============================================================================
// Sample Data
// =============================================================================

const sampleGoals: Goal[] = [
  // In Progress goals
  {
    id: 'goal-1',
    title: 'Performance Optimization',
    description: 'Improve application performance for users with large datasets. Focus on memory optimization and startup time.',
    status: 'in_progress',
    linkedIssueCount: 12,
    linkedPRCount: 5,
    progress: 67,
    targetRelease: 'v2.1',
    createdAt: new Date('2024-10-01'),
    lastActivityAt: new Date('2024-12-09'),
  },
  {
    id: 'goal-2',
    title: 'Accessibility Improvements',
    description: 'Achieve WCAG 2.1 AA compliance across all screens.',
    status: 'in_progress',
    linkedIssueCount: 8,
    linkedPRCount: 2,
    progress: 45,
    targetRelease: 'v2.1',
    blockerMessage: 'Waiting for updated screen reader testing results',
    createdAt: new Date('2024-10-15'),
    lastActivityAt: new Date('2024-12-08'),
  },

  // Planned goals
  {
    id: 'goal-3',
    title: 'v3.0 Major Rewrite',
    description: 'Complete architecture overhaul with new plugin system.',
    status: 'planned',
    linkedIssueCount: 0,
    progress: 0,
    targetRelease: 'v3.0',
    createdAt: new Date('2024-11-01'),
    lastActivityAt: new Date('2024-11-01'),
  },
  {
    id: 'goal-4',
    title: 'Documentation Overhaul',
    description: 'Comprehensive documentation update with tutorials and API reference.',
    status: 'planned',
    linkedIssueCount: 5,
    progress: 0,
    targetRelease: 'v2.2',
    createdAt: new Date('2024-11-15'),
    lastActivityAt: new Date('2024-11-20'),
  },
  {
    id: 'goal-5',
    title: 'Mobile App',
    description: 'Native mobile applications for iOS and Android.',
    status: 'planned',
    linkedIssueCount: 0,
    progress: 0,
    createdAt: new Date('2024-12-01'),
    lastActivityAt: new Date('2024-12-01'),
  },

  // Completed goals
  {
    id: 'goal-6',
    title: 'v2.0 Release',
    description: 'Major release with theme detection and priority scoring.',
    status: 'completed',
    linkedIssueCount: 23,
    linkedPRCount: 8,
    progress: 100,
    targetRelease: 'v2.0',
    createdAt: new Date('2024-06-01'),
    lastActivityAt: new Date('2024-11-15'),
  },
  {
    id: 'goal-7',
    title: 'v1.9 Hotfixes',
    description: 'Critical bug fixes for v1.9 release.',
    status: 'completed',
    linkedIssueCount: 12,
    linkedPRCount: 6,
    progress: 100,
    targetRelease: 'v1.9.1',
    createdAt: new Date('2024-04-01'),
    lastActivityAt: new Date('2024-06-30'),
  },
  {
    id: 'goal-8',
    title: 'v1.8 Features',
    description: 'New features including dark mode and keyboard shortcuts.',
    status: 'completed',
    linkedIssueCount: 15,
    linkedPRCount: 4,
    progress: 100,
    targetRelease: 'v1.8',
    createdAt: new Date('2024-02-01'),
    lastActivityAt: new Date('2024-04-15'),
  },
  {
    id: 'goal-9',
    title: 'Initial Release',
    description: 'First public release of sxtnt.',
    status: 'completed',
    linkedIssueCount: 50,
    linkedPRCount: 20,
    progress: 100,
    targetRelease: 'v1.0',
    createdAt: new Date('2023-06-01'),
    lastActivityAt: new Date('2023-12-01'),
  },

  // Deferred goals
  {
    id: 'goal-10',
    title: 'GraphQL API',
    description: 'Add GraphQL API alongside REST API.',
    status: 'deferred',
    linkedIssueCount: 7,
    progress: 15,
    createdAt: new Date('2024-03-01'),
    lastActivityAt: new Date('2024-05-01'),
  },
]

// =============================================================================
// Interactive Wrapper
// =============================================================================

function RoadmapPageWrapper(props: Partial<React.ComponentProps<typeof RoadmapPage>>) {
  const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')
  const [sortBy, setSortBy] = useState<GoalSortOption>('recent')
  const [filterBy, setFilterBy] = useState<GoalFilterOption>('all')
  const [showArchived, setShowArchived] = useState(false)

  return (
    <div className="mx-auto max-w-7xl">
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
        onNewGoal={() => console.log('New goal clicked')}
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
 * Default roadmap page with kanban view
 */
export const Default: Story = {
  render: () => <RoadmapPageWrapper />,
}

/**
 * Roadmap with all features visible including deferred goals
 */
export const WithDeferredGoals: Story = {
  render: () => {
    const [showArchived, setShowArchived] = useState(true)

    return (
      <div className="mx-auto max-w-7xl">
        <RoadmapPage
          goals={sampleGoals}
          showArchived={showArchived}
          onToggleArchived={() => setShowArchived(!showArchived)}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          onNewGoal={() => console.log('New goal')}
        />
      </div>
    )
  },
}

/**
 * Filtered to show only in-progress goals
 */
export const FilteredInProgress: Story = {
  render: () => {
    const [filterBy, setFilterBy] = useState<GoalFilterOption>('in_progress')

    return (
      <div className="mx-auto max-w-7xl">
        <RoadmapPage
          goals={sampleGoals}
          filterBy={filterBy}
          onFilterChange={setFilterBy}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          onNewGoal={() => console.log('New goal')}
        />
      </div>
    )
  },
}

/**
 * Filtered to show only planned goals
 */
export const FilteredPlanned: Story = {
  render: () => {
    const [filterBy, setFilterBy] = useState<GoalFilterOption>('planned')

    return (
      <div className="mx-auto max-w-7xl">
        <RoadmapPage
          goals={sampleGoals}
          filterBy={filterBy}
          onFilterChange={setFilterBy}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          onNewGoal={() => console.log('New goal')}
        />
      </div>
    )
  },
}

/**
 * Sorted by progress (high to low)
 */
export const SortedByProgress: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPage
        goals={sampleGoals}
        sortBy="progress-desc"
        onGoalClick={(goal) => console.log('Goal clicked:', goal)}
        onNewGoal={() => console.log('New goal')}
      />
    </div>
  ),
}

/**
 * Sorted by name ascending
 */
export const SortedByName: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPage
        goals={sampleGoals}
        sortBy="name-asc"
        onGoalClick={(goal) => console.log('Goal clicked:', goal)}
        onNewGoal={() => console.log('New goal')}
      />
    </div>
  ),
}

/**
 * Loading state with skeleton
 */
export const Loading: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPage goals={[]} loading />
    </div>
  ),
}

/**
 * Empty state when no goals exist
 */
export const Empty: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPage
        goals={[]}
        onNewGoal={() => console.log('Create goal')}
        onLearnMore={() => console.log('Learn more')}
      />
    </div>
  ),
}

/**
 * Without header (for embedding in other layouts)
 */
export const WithoutHeader: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPage
        goals={sampleGoals}
        hideHeader
        onGoalClick={(goal) => console.log('Goal clicked:', goal)}
      />
    </div>
  ),
}

/**
 * Without controls (minimal view)
 */
export const WithoutControls: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPage
        goals={sampleGoals}
        hideControls
        onGoalClick={(goal) => console.log('Goal clicked:', goal)}
        onNewGoal={() => console.log('New goal')}
      />
    </div>
  ),
}

/**
 * Custom title
 */
export const CustomTitle: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPage
        goals={sampleGoals}
        title="Project Goals"
        onGoalClick={(goal) => console.log('Goal clicked:', goal)}
        onNewGoal={() => console.log('New goal')}
      />
    </div>
  ),
}

/**
 * Single goal (minimal content)
 */
export const SingleGoal: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPage
        goals={[sampleGoals[0]]}
        onGoalClick={(goal) => console.log('Goal clicked:', goal)}
        onNewGoal={() => console.log('New goal')}
      />
    </div>
  ),
}

/**
 * Only completed goals
 */
export const OnlyCompleted: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPage
        goals={sampleGoals.filter(g => g.status === 'completed')}
        onGoalClick={(goal) => console.log('Goal clicked:', goal)}
        onNewGoal={() => console.log('New goal')}
      />
    </div>
  ),
}

/**
 * Many goals for stress testing
 */
export const ManyGoals: Story = {
  render: () => {
    // Generate many goals for testing
    const manyGoals: Goal[] = Array.from({ length: 30 }, (_, i) => ({
      id: `goal-${i + 1}`,
      title: `Goal ${i + 1}: ${['Performance', 'Security', 'UX', 'Documentation', 'API', 'Mobile', 'Testing'][i % 7]}`,
      description: `Description for goal ${i + 1}. This is a sample goal for testing the roadmap layout.`,
      status: (['planned', 'in_progress', 'completed'] as const)[i % 3],
      linkedIssueCount: Math.floor(Math.random() * 20),
      linkedPRCount: Math.floor(Math.random() * 10),
      progress: Math.floor(Math.random() * 100),
      targetRelease: `v${Math.floor(i / 5) + 1}.${i % 5}`,
      createdAt: new Date(Date.now() - i * 86400000 * 7),
      lastActivityAt: new Date(Date.now() - i * 86400000),
    }))

    return (
      <div className="mx-auto max-w-7xl">
        <RoadmapPage
          goals={manyGoals}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          onNewGoal={() => console.log('New goal')}
        />
      </div>
    )
  },
}

/**
 * With blockers highlighted
 */
export const WithBlockers: Story = {
  render: () => {
    const goalsWithBlockers: Goal[] = [
      {
        id: 'goal-1',
        title: 'Performance Optimization',
        description: 'Improve application performance.',
        status: 'in_progress',
        linkedIssueCount: 12,
        progress: 67,
        targetRelease: 'v2.1',
        blockerMessage: 'Blocked by dependency update',
        createdAt: new Date(),
        lastActivityAt: new Date(),
      },
      {
        id: 'goal-2',
        title: 'Accessibility',
        description: 'WCAG compliance.',
        status: 'in_progress',
        linkedIssueCount: 8,
        progress: 45,
        targetRelease: 'v2.1',
        blockerMessage: 'Waiting for screen reader testing',
        createdAt: new Date(),
        lastActivityAt: new Date(),
      },
      {
        id: 'goal-3',
        title: 'API v3',
        description: 'New API version.',
        status: 'planned',
        linkedIssueCount: 0,
        progress: 0,
        targetRelease: 'v3.0',
        createdAt: new Date(),
        lastActivityAt: new Date(),
      },
    ]

    return (
      <div className="mx-auto max-w-7xl">
        <RoadmapPage
          goals={goalsWithBlockers}
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          onNewGoal={() => console.log('New goal')}
        />
      </div>
    )
  },
}

// =============================================================================
// Skeleton Stories
// =============================================================================

/**
 * Standalone skeleton component (kanban view)
 */
export const SkeletonKanban: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPageSkeleton viewMode="kanban" columnCount={3} cardsPerColumn={2} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Standalone skeleton component for the kanban view. Use when loading roadmap data.',
      },
    },
  },
}

/**
 * Full page skeleton with header and controls
 */
export const SkeletonFull: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl space-y-6">
      <RoadmapPageSkeleton
        viewMode="kanban"
        columnCount={3}
        cardsPerColumn={2}
        showHeader
        showControls
      />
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
 * Skeleton with four columns (includes deferred)
 */
export const SkeletonFourColumns: Story = {
  render: () => (
    <div className="mx-auto max-w-7xl">
      <RoadmapPageSkeleton viewMode="kanban" columnCount={4} cardsPerColumn={2} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton with four columns for when deferred goals are shown.',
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
        <h3 className="mb-2 text-sm font-medium text-zinc-500">Kanban Board (3 columns on desktop)</h3>
        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <RoadmapPage
            goals={sampleGoals.slice(0, 6)}
            hideHeader
            hideControls
            onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          />
        </div>
      </div>
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        Resize the browser window to see responsive behavior:
        <br />
        Desktop: 3 columns | Tablet (md): columns stack | Mobile: single column
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Demonstrates the responsive kanban layout. The grid adjusts from 3 columns on desktop to stacked columns on tablet/mobile.',
      },
    },
  },
}

/**
 * Real-world example: Early stage project
 */
export const EarlyStageProject: Story = {
  name: 'Real World: Early Stage Project',
  render: () => {
    const earlyGoals: Goal[] = [
      {
        id: 'goal-1',
        title: 'MVP Features',
        description: 'Core features for initial launch.',
        status: 'in_progress',
        linkedIssueCount: 15,
        linkedPRCount: 3,
        progress: 35,
        targetRelease: 'v0.1',
        createdAt: new Date(),
        lastActivityAt: new Date(),
      },
      {
        id: 'goal-2',
        title: 'Infrastructure Setup',
        description: 'CI/CD, deployment, monitoring.',
        status: 'in_progress',
        linkedIssueCount: 8,
        progress: 60,
        createdAt: new Date(),
        lastActivityAt: new Date(),
      },
      {
        id: 'goal-3',
        title: 'Documentation',
        description: 'README, API docs, getting started guide.',
        status: 'planned',
        linkedIssueCount: 3,
        progress: 0,
        targetRelease: 'v0.1',
        createdAt: new Date(),
        lastActivityAt: new Date(),
      },
      {
        id: 'goal-4',
        title: 'Beta Testing',
        description: 'Private beta with early adopters.',
        status: 'planned',
        linkedIssueCount: 0,
        progress: 0,
        targetRelease: 'v0.2',
        createdAt: new Date(),
        lastActivityAt: new Date(),
      },
    ]

    return (
      <div className="mx-auto max-w-7xl">
        <RoadmapPage
          goals={earlyGoals}
          title="Product Roadmap"
          onGoalClick={(goal) => console.log('Goal clicked:', goal)}
          onNewGoal={() => console.log('New goal')}
          onLearnMore={() => console.log('Learn more')}
        />
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Example of an early-stage project with mostly planned and in-progress goals.',
      },
    },
  },
}

/**
 * Real-world example: Mature project with history
 */
export const MatureProject: Story = {
  name: 'Real World: Mature Project',
  render: () => <RoadmapPageWrapper />,
  parameters: {
    docs: {
      description: {
        story: 'Example of a mature project with a rich history of completed goals.',
      },
    },
  },
}

/**
 * Interactive filtering demonstration
 */
export const InteractiveFiltering: Story = {
  name: 'Interactive: Filtering & Sorting',
  render: () => {
    const [sortBy, setSortBy] = useState<GoalSortOption>('recent')
    const [filterBy, setFilterBy] = useState<GoalFilterOption>('all')
    const [showArchived, setShowArchived] = useState(false)

    return (
      <div className="space-y-4">
        <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            <strong>Try it:</strong> Use the filter and sort dropdowns below. Toggle "Show Deferred" to see deferred goals in a fourth column.
          </p>
        </div>
        <div className="mx-auto max-w-7xl">
          <RoadmapPage
            goals={sampleGoals}
            sortBy={sortBy}
            onSortChange={setSortBy}
            filterBy={filterBy}
            onFilterChange={setFilterBy}
            showArchived={showArchived}
            onToggleArchived={() => setShowArchived(!showArchived)}
            onGoalClick={(goal) => console.log('Goal clicked:', goal)}
            onNewGoal={() => console.log('New goal')}
          />
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive demonstration of filtering and sorting capabilities.',
      },
    },
  },
}
