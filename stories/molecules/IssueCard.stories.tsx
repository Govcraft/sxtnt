import type { Meta, StoryObj } from '@storybook/react'
import { IssueCard } from '@/src/components/molecules/issue-card'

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
