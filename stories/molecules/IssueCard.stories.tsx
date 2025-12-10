import type { Meta, StoryObj } from '@storybook/react'
import { IssueCard } from '@/src/components/molecules/issue-card'
import { Skeleton } from '@/src/components/atoms/skeleton'

const meta: Meta<typeof IssueCard> = {
  title: 'Molecules/IssueCard',
  component: IssueCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    demandSignal: {
      control: 'select',
      options: ['high', 'medium', 'low', undefined],
    },
    issueType: {
      control: 'select',
      options: ['bug', 'feature', 'question', 'other'],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[500px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof IssueCard>

export const Default: Story = {
  args: {
    issueNumber: 234,
    title: 'Application becomes slow with large datasets',
    summary: 'Users report timeout when dataset exceeds 10k rows. Multiple reports confirm the issue occurs in production environments with similar configurations.',
    demandSignal: 'high',
    issueType: 'bug',
    themeName: 'Performance',
    relatedCount: 3,
    timeAgo: '2d ago',
    reactionCount: 47,
    commentCount: 12,
    reporterUsername: 'johndoe',
  },
}

export const FeatureRequest: Story = {
  args: {
    issueNumber: 456,
    title: 'Add dark mode support',
    summary: 'Would be great to have a dark mode option for better accessibility and reduced eye strain.',
    demandSignal: 'medium',
    issueType: 'feature',
    themeName: 'UI/UX',
    timeAgo: '1w ago',
    reactionCount: 128,
    commentCount: 23,
    reporterUsername: 'janedoe',
  },
}

export const Question: Story = {
  args: {
    issueNumber: 789,
    title: 'How to configure custom authentication?',
    demandSignal: 'low',
    issueType: 'question',
    timeAgo: '3h ago',
    commentCount: 2,
    reporterUsername: 'newuser',
  },
}

export const Minimal: Story = {
  args: {
    issueNumber: 123,
    title: 'Fix typo in README',
    issueType: 'other',
    timeAgo: '5m ago',
  },
}

export const WithGitHubLink: Story = {
  args: {
    issueNumber: 234,
    title: 'Application becomes slow with large datasets',
    demandSignal: 'high',
    issueType: 'bug',
    timeAgo: '2d ago',
    githubUrl: 'https://github.com/owner/repo/issues/234',
  },
}

export const Selected: Story = {
  args: {
    issueNumber: 234,
    title: 'Application becomes slow with large datasets',
    demandSignal: 'high',
    issueType: 'bug',
    themeName: 'Performance',
    timeAgo: '2d ago',
    selected: true,
  },
}

export const Clickable: Story = {
  args: {
    issueNumber: 234,
    title: 'Application becomes slow with large datasets',
    summary: 'Users report timeout when dataset exceeds 10k rows.',
    demandSignal: 'high',
    issueType: 'bug',
    themeName: 'Performance',
    timeAgo: '2d ago',
    reactionCount: 47,
    commentCount: 12,
    onClick: () => alert('Issue card clicked!'),
  },
}

export const AllDemandLevels: Story = {
  render: () => (
    <div className="space-y-4">
      <IssueCard
        issueNumber={1}
        title="High demand issue"
        demandSignal="high"
        issueType="bug"
        timeAgo="1d ago"
      />
      <IssueCard
        issueNumber={2}
        title="Medium demand issue"
        demandSignal="medium"
        issueType="feature"
        timeAgo="2d ago"
      />
      <IssueCard
        issueNumber={3}
        title="Low demand issue"
        demandSignal="low"
        issueType="question"
        timeAgo="3d ago"
      />
    </div>
  ),
}

// ============================================================================
// Loading States
// ============================================================================

/**
 * Skeleton loading state matching the IssueCard structure.
 * Use this when loading issue data from the API.
 */
export const Loading: Story = {
  render: () => (
    <div
      className="relative rounded-lg bg-white p-4 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
      role="status"
      aria-label="Loading issue..."
    >
      {/* Header: Issue number, title, demand signal */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-2">
          <Skeleton variant="circular" width={16} height={16} />
          <div className="flex-1 space-y-1">
            <Skeleton variant="text" width="70%" height={16} />
          </div>
        </div>
        <Skeleton variant="rounded" width={48} height={20} />
      </div>

      {/* Metadata row */}
      <div className="mt-2 flex items-center gap-2">
        <Skeleton variant="text" width={80} height={12} />
        <Skeleton variant="text" width={60} height={12} />
      </div>

      {/* Summary snippet */}
      <div className="mt-3">
        <Skeleton variant="text" lines={2} />
      </div>

      {/* Footer: engagement metrics and reporter */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Skeleton variant="text" width={40} height={14} />
          <Skeleton variant="text" width={40} height={14} />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton variant="circular" width={20} height={20} />
          <Skeleton variant="text" width={60} height={12} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton loading state that matches the IssueCard structure. Use when fetching issue data.',
      },
    },
  },
}

export const LoadingList: Story = {
  name: 'Loading: Multiple Cards',
  render: () => (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="relative rounded-lg bg-white p-4 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
          role="status"
          aria-label="Loading issue..."
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-start gap-2">
              <Skeleton variant="circular" width={16} height={16} />
              <Skeleton variant="text" width="70%" height={16} />
            </div>
            <Skeleton variant="rounded" width={48} height={20} />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Skeleton variant="text" width={80} height={12} />
            <Skeleton variant="text" width={60} height={12} />
          </div>
          <div className="mt-3">
            <Skeleton variant="text" lines={2} />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Skeleton variant="text" width={40} height={14} />
              <Skeleton variant="text" width={40} height={14} />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton variant="circular" width={20} height={20} />
              <Skeleton variant="text" width={60} height={12} />
            </div>
          </div>
        </div>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Multiple skeleton cards for list loading states.',
      },
    },
  },
}
