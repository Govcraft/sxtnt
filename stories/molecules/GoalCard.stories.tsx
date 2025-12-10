import type { Meta, StoryObj } from '@storybook/react'
import { GoalCard } from '@/src/components/molecules/goal-card'
import { Skeleton } from '@/src/components/atoms/skeleton'

const meta: Meta<typeof GoalCard> = {
  title: 'Molecules/GoalCard',
  component: GoalCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: ['planned', 'in_progress', 'completed', 'deferred'],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[450px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof GoalCard>

export const InProgress: Story = {
  args: {
    title: 'Improve Windows Support',
    description: 'Better support for Windows-specific features and path handling.',
    status: 'in_progress',
    linkedIssueCount: 8,
    linkedPRCount: 3,
    progress: 40,
    targetRelease: 'v2.0',
  },
}

export const WithBlocker: Story = {
  args: {
    title: 'Improve Windows Support',
    description: 'Better support for Windows-specific features and path handling.',
    status: 'in_progress',
    linkedIssueCount: 8,
    linkedPRCount: 3,
    progress: 40,
    targetRelease: 'v2.0',
    blockerMessage: 'Waiting on upstream dependency update for path normalization',
  },
}

export const Planned: Story = {
  args: {
    title: 'GraphQL API Support',
    description: 'Add GraphQL API alongside the existing REST API.',
    status: 'planned',
    linkedIssueCount: 12,
    progress: 0,
    targetRelease: 'v3.0',
  },
}

export const Completed: Story = {
  args: {
    title: 'Dark Mode',
    description: 'Implemented comprehensive dark mode support.',
    status: 'completed',
    linkedIssueCount: 5,
    linkedPRCount: 2,
    progress: 100,
    targetRelease: 'v1.5',
  },
}

export const Deferred: Story = {
  args: {
    title: 'Mobile App',
    description: 'Native mobile application for iOS and Android.',
    status: 'deferred',
    linkedIssueCount: 23,
    progress: 15,
  },
}

export const Minimal: Story = {
  args: {
    title: 'Performance Optimization',
    status: 'in_progress',
    progress: 60,
  },
}

export const Selected: Story = {
  args: {
    title: 'Improve Windows Support',
    status: 'in_progress',
    progress: 40,
    targetRelease: 'v2.0',
    selected: true,
  },
}

export const Clickable: Story = {
  args: {
    title: 'Improve Windows Support',
    description: 'Better support for Windows-specific features.',
    status: 'in_progress',
    linkedIssueCount: 8,
    linkedPRCount: 3,
    progress: 40,
    onClick: () => alert('Goal card clicked!'),
  },
}

export const AllStatuses: Story = {
  render: () => (
    <div className="space-y-4">
      <GoalCard
        title="Planned Goal"
        status="planned"
        progress={0}
        description="This goal is planned for future development."
        targetRelease="v3.0"
      />
      <GoalCard
        title="In Progress Goal"
        status="in_progress"
        progress={45}
        description="This goal is currently being worked on."
        linkedIssueCount={5}
        linkedPRCount={2}
        targetRelease="v2.0"
      />
      <GoalCard
        title="Completed Goal"
        status="completed"
        progress={100}
        description="This goal has been completed."
        linkedIssueCount={8}
        linkedPRCount={4}
        targetRelease="v1.5"
      />
      <GoalCard
        title="Deferred Goal"
        status="deferred"
        progress={20}
        description="This goal has been deferred to a later time."
      />
    </div>
  ),
}

export const ProgressVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <GoalCard
        title="Just Started"
        status="in_progress"
        progress={10}
        description="Only 10% complete"
      />
      <GoalCard
        title="Quarter Done"
        status="in_progress"
        progress={25}
        description="25% complete"
      />
      <GoalCard
        title="Halfway There"
        status="in_progress"
        progress={50}
        description="50% complete"
      />
      <GoalCard
        title="Almost Done"
        status="in_progress"
        progress={85}
        description="85% complete"
      />
      <GoalCard
        title="Complete"
        status="completed"
        progress={100}
        description="100% complete"
      />
    </div>
  ),
}

// ============================================================================
// Loading States
// ============================================================================

/**
 * Skeleton loading state matching the GoalCard structure.
 * Use this when loading goal data from the API.
 */
export const Loading: Story = {
  render: () => (
    <div
      className="relative rounded-lg bg-white p-4 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
      role="status"
      aria-label="Loading goal..."
    >
      {/* Header: Title and status badge */}
      <div className="flex items-start justify-between gap-3">
        <Skeleton variant="text" width="60%" height={20} />
        <Skeleton variant="rounded" width={80} height={20} />
      </div>

      {/* Description */}
      <div className="mt-2">
        <Skeleton variant="text" lines={2} />
      </div>

      {/* Progress bar */}
      <div className="mt-3">
        <Skeleton variant="rounded" width="100%" height={8} />
      </div>

      {/* Footer: Linked issues, PRs, target release */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton variant="text" width={70} height={14} />
          <Skeleton variant="text" width={50} height={14} />
        </div>
        <Skeleton variant="text" width={60} height={14} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton loading state that matches the GoalCard structure. Use when fetching goal data.',
      },
    },
  },
}

export const LoadingKanban: Story = {
  name: 'Loading: Roadmap Kanban',
  render: () => {
    const SkeletonGoalCard = () => (
      <div
        className="relative rounded-lg bg-white p-4 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
        role="status"
        aria-label="Loading goal..."
      >
        <div className="flex items-start justify-between gap-3">
          <Skeleton variant="text" width="70%" height={18} />
          <Skeleton variant="rounded" width={70} height={18} />
        </div>
        <div className="mt-2">
          <Skeleton variant="text" width="90%" height={14} />
        </div>
        <div className="mt-3">
          <Skeleton variant="rounded" width="100%" height={6} />
        </div>
        <div className="mt-2 flex items-center gap-2">
          <Skeleton variant="text" width={60} height={12} />
          <Skeleton variant="text" width={40} height={12} />
        </div>
      </div>
    )

    return (
      <div className="grid grid-cols-3 gap-4">
        {/* Planned column */}
        <div className="space-y-3">
          <Skeleton variant="text" width={80} height={16} />
          <SkeletonGoalCard />
          <SkeletonGoalCard />
        </div>
        {/* In Progress column */}
        <div className="space-y-3">
          <Skeleton variant="text" width={100} height={16} />
          <SkeletonGoalCard />
          <SkeletonGoalCard />
          <SkeletonGoalCard />
        </div>
        {/* Completed column */}
        <div className="space-y-3">
          <Skeleton variant="text" width={90} height={16} />
          <SkeletonGoalCard />
        </div>
      </div>
    )
  },
  decorators: [
    (Story) => (
      <div className="w-[900px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Kanban-style skeleton for roadmap page loading state.',
      },
    },
  },
}
