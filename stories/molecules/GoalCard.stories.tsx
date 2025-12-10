import type { Meta, StoryObj } from '@storybook/react'
import { GoalCard } from '@/src/components/molecules/goal-card'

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
