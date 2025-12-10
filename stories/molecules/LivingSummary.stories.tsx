import type { Meta, StoryObj } from '@storybook/react'
import { LivingSummary } from '@/src/components/molecules/living-summary'
import { Skeleton } from '@/src/components/atoms/skeleton'

const meta: Meta<typeof LivingSummary> = {
  title: 'Molecules/LivingSummary',
  component: LivingSummary,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-[500px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof LivingSummary>

export const Default: Story = {
  args: {
    currentState:
      'Users report timeout when dataset exceeds 10k rows. Reproduction steps confirmed by 3 users. Affects datasets with more than 10,000 rows in the main data table.',
    blockers: ['Waiting on #189 fix for shared caching module'],
    keyDecisions: [
      { text: 'Agreed to batch processing approach', commentNumber: 12 },
      { text: 'Will require breaking change in v3.0', commentNumber: 18 },
    ],
    relatedIssues: [189, 203, 156],
    lastUpdated: '2h ago',
    updateTrigger: 'new_comment',
    confidence: 87,
  },
}

export const Minimal: Story = {
  args: {
    currentState: 'Simple issue with a straightforward fix needed.',
    lastUpdated: '5m ago',
    confidence: 95,
  },
}

export const WithBlockersOnly: Story = {
  args: {
    currentState: 'Implementation is blocked on external dependencies.',
    blockers: [
      'Waiting on #189 for shared module',
      'Need API approval from backend team',
      'Requires Node.js 18+ which is not yet in CI',
    ],
    lastUpdated: '1d ago',
    confidence: 82,
  },
}

export const WithDecisionsOnly: Story = {
  args: {
    currentState: 'Design phase completed with key decisions made.',
    keyDecisions: [
      {
        text: 'Use React Query for data fetching',
        commentNumber: 5,
        commentUrl: 'https://github.com/owner/repo/issues/123#comment-5',
      },
      { text: 'Implement optimistic updates', commentNumber: 8 },
      { text: 'Add retry logic with exponential backoff', commentNumber: 12 },
    ],
    lastUpdated: '3h ago',
    updateTrigger: 'pr_linked',
    confidence: 91,
  },
}

export const CollapsedByDefault: Story = {
  args: {
    currentState: 'This summary starts collapsed.',
    blockers: ['Some blocker'],
    keyDecisions: [{ text: 'Some decision', commentNumber: 1 }],
    relatedIssues: [100, 101],
    lastUpdated: '1h ago',
    confidence: 75,
    defaultExpanded: false,
  },
}

export const WithEditButton: Story = {
  args: {
    currentState: 'This summary can be edited.',
    lastUpdated: '30m ago',
    confidence: 80,
    showEdit: true,
    onEdit: () => alert('Edit clicked!'),
  },
}

export const WithoutEditButton: Story = {
  args: {
    currentState: 'This summary cannot be edited.',
    lastUpdated: '30m ago',
    confidence: 80,
    showEdit: false,
  },
}

export const WithRelatedIssueClick: Story = {
  args: {
    currentState: 'Click the related issues to navigate.',
    relatedIssues: [189, 203, 156, 278, 301],
    lastUpdated: '1h ago',
    confidence: 85,
    onRelatedIssueClick: (issueNumber) => alert(`Navigate to issue #${issueNumber}`),
  },
}

export const FullFeatured: Story = {
  args: {
    currentState:
      'Complex issue involving multiple subsystems. The performance degradation occurs when processing large datasets through the streaming pipeline. Initial profiling suggests the bottleneck is in the serialization layer.',
    blockers: [
      'Waiting on #189 for streaming improvements',
      'Blocked by CI flakiness in integration tests',
    ],
    keyDecisions: [
      {
        text: 'Will use chunked processing with configurable batch size',
        commentNumber: 12,
        commentUrl: 'https://github.com/owner/repo/issues/234#comment-12',
      },
      {
        text: 'Breaking change approved for v3.0',
        commentNumber: 18,
        commentUrl: 'https://github.com/owner/repo/issues/234#comment-18',
      },
      { text: 'Add feature flag for gradual rollout', commentNumber: 23 },
    ],
    relatedIssues: [189, 203, 156, 278],
    lastUpdated: '2h ago',
    updateTrigger: 'new_comment',
    confidence: 87,
    showEdit: true,
    onEdit: () => alert('Edit summary'),
    onRelatedIssueClick: (num) => alert(`Go to #${num}`),
  },
}

export const UpdateTriggers: Story = {
  render: () => (
    <div className="space-y-4">
      <LivingSummary
        currentState="Updated due to new comment."
        lastUpdated="1h ago"
        updateTrigger="new_comment"
        confidence={85}
      />
      <LivingSummary
        currentState="Updated due to PR being linked."
        lastUpdated="2h ago"
        updateTrigger="pr_linked"
        confidence={90}
      />
      <LivingSummary
        currentState="Manually updated by maintainer."
        lastUpdated="1d ago"
        updateTrigger="manual"
        confidence={95}
      />
    </div>
  ),
}

export const ConfidenceLevels: Story = {
  render: () => (
    <div className="space-y-4">
      <LivingSummary
        currentState="High confidence summary - AI is very certain about this analysis."
        lastUpdated="1h ago"
        confidence={95}
      />
      <LivingSummary
        currentState="Medium confidence summary - AI has moderate certainty."
        lastUpdated="2h ago"
        confidence={65}
      />
      <LivingSummary
        currentState="Low confidence summary - AI is uncertain, may need manual review."
        lastUpdated="3h ago"
        confidence={35}
      />
    </div>
  ),
}

// ============================================================================
// Loading States
// ============================================================================

/**
 * Skeleton loading state matching the LivingSummary structure.
 * Use this when the AI is generating or updating the summary.
 */
export const Loading: Story = {
  render: () => (
    <div
      className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800"
      role="status"
      aria-label="Loading summary..."
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <div className="flex items-center gap-2">
          <Skeleton variant="circular" width={20} height={20} />
          <Skeleton variant="text" width={100} height={16} />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton variant="text" width={60} height={12} />
          <Skeleton variant="circular" width={16} height={16} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Current State */}
        <div>
          <Skeleton variant="text" width={100} height={12} />
          <div className="mt-2">
            <Skeleton variant="text" lines={3} />
          </div>
        </div>

        {/* Blockers section */}
        <div>
          <Skeleton variant="text" width={60} height={12} />
          <div className="mt-2 space-y-2">
            <div className="flex items-center gap-2">
              <Skeleton variant="circular" width={16} height={16} />
              <Skeleton variant="text" width="80%" height={14} />
            </div>
          </div>
        </div>

        {/* Key Decisions section */}
        <div>
          <Skeleton variant="text" width={100} height={12} />
          <div className="mt-2 space-y-2">
            <div className="flex items-center gap-2">
              <Skeleton variant="circular" width={16} height={16} />
              <Skeleton variant="text" width="70%" height={14} />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton variant="circular" width={16} height={16} />
              <Skeleton variant="text" width="60%" height={14} />
            </div>
          </div>
        </div>

        {/* Related Issues */}
        <div className="flex items-center gap-2">
          <Skeleton variant="text" width={80} height={12} />
          <div className="flex gap-1">
            <Skeleton variant="rounded" width={40} height={20} />
            <Skeleton variant="rounded" width={40} height={20} />
            <Skeleton variant="rounded" width={40} height={20} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-zinc-200 px-4 py-2 dark:border-zinc-700">
        <Skeleton variant="text" width={120} height={12} />
        <Skeleton variant="text" width={80} height={12} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton loading state for when the AI is generating or updating the living summary.',
      },
    },
  },
}

export const LoadingCompact: Story = {
  name: 'Loading: Compact',
  render: () => (
    <div
      className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
      role="status"
      aria-label="Loading summary..."
    >
      <div className="flex items-center gap-2 mb-3">
        <Skeleton variant="circular" width={20} height={20} />
        <Skeleton variant="text" width={100} height={16} />
      </div>
      <Skeleton variant="text" lines={2} />
      <div className="mt-3 flex items-center gap-2">
        <Skeleton variant="text" width={80} height={12} />
        <Skeleton variant="text" width={60} height={12} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Compact skeleton for collapsed summary loading state.',
      },
    },
  },
}
