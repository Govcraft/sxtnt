import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  TriageQueue,
  type TriageIssue,
  type BulkAction,
  createDefaultBulkActions,
} from '@/src/components/organisms/triage-queue'

const meta: Meta<typeof TriageQueue> = {
  title: 'Organisms/TriageQueue',
  component: TriageQueue,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A queue of issues needing triage with bulk selection and actions. Features checkbox multi-select, bulk action bar, and empty/loading states.',
      },
    },
  },
  argTypes: {
    loading: { control: 'boolean' },
    emptyMessage: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof TriageQueue>

// Sample issues data
const sampleIssues: TriageIssue[] = [
  {
    id: '234',
    issueNumber: 234,
    title: 'Application becomes slow with large datasets',
    summary: 'Users report timeout when dataset exceeds 10k rows. Reproduction confirmed by 3 users.',
    demandSignal: 'high',
    issueType: 'bug',
    themeName: 'Performance',
    relatedCount: 3,
    timeAgo: '2d ago',
    reactionCount: 47,
    commentCount: 12,
    reporterUsername: 'johndoe',
  },
  {
    id: '231',
    issueNumber: 231,
    title: 'Windows: Path separator causes import failures',
    summary: 'Backslash in file paths breaks import on Windows. Affects all Windows users.',
    demandSignal: 'high',
    issueType: 'bug',
    themeName: 'Windows Support',
    relatedCount: 2,
    timeAgo: '3d ago',
    reactionCount: 23,
    commentCount: 8,
    reporterUsername: 'windowsdev',
  },
  {
    id: '228',
    issueNumber: 228,
    title: 'Add export to CSV functionality',
    summary: 'Feature request to export data as CSV for spreadsheet analysis.',
    demandSignal: 'medium',
    issueType: 'feature',
    relatedCount: 0,
    timeAgo: '4d ago',
    reactionCount: 15,
    commentCount: 5,
    reporterUsername: 'analyst',
  },
  {
    id: '225',
    issueNumber: 225,
    title: 'Documentation for batch processing unclear',
    summary: 'Several users confused about how to configure batch size. Needs clarification.',
    demandSignal: 'medium',
    issueType: 'question',
    themeName: 'Documentation',
    relatedCount: 1,
    timeAgo: '5d ago',
    reactionCount: 8,
    commentCount: 3,
    reporterUsername: 'newuser',
  },
  {
    id: '220',
    issueNumber: 220,
    title: 'Consider adding dark mode support',
    summary: 'Low-priority enhancement request for dark mode.',
    demandSignal: 'low',
    issueType: 'feature',
    relatedCount: 0,
    timeAgo: '1w ago',
    reactionCount: 5,
    commentCount: 2,
    reporterUsername: 'darkmodefan',
  },
]

// Interactive wrapper component
function TriageQueueWrapper(props: {
  issues?: TriageIssue[]
  totalCount?: number
  title?: string
  loading?: boolean
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const issues = props.issues ?? sampleIssues

  const bulkActions = createDefaultBulkActions({
    onMarkTriaged: (ids) => {
      console.log('Mark triaged:', ids)
      setSelectedIds([])
    },
    onAddToTheme: (ids) => {
      console.log('Add to theme:', ids)
    },
    onArchive: (ids) => {
      console.log('Archive:', ids)
      setSelectedIds([])
    },
  })

  return (
    <div className="mx-auto max-w-4xl">
      <TriageQueue
        title={props.title ?? 'Triage Queue'}
        totalCount={props.totalCount ?? 12}
        issues={issues}
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        onIssueClick={(issue) => console.log('Clicked issue:', issue.id)}
        onShowAll={() => console.log('Show all clicked')}
        bulkActions={bulkActions}
        loading={props.loading}
      />
    </div>
  )
}

/**
 * Default triage queue with issues
 */
export const Default: Story = {
  render: () => <TriageQueueWrapper />,
}

/**
 * With some issues selected
 */
export const WithSelection: Story = {
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>(['234', '231'])

    const bulkActions = createDefaultBulkActions({
      onMarkTriaged: (ids) => {
        console.log('Mark triaged:', ids)
        setSelectedIds([])
      },
      onAddToTheme: (ids) => {
        console.log('Add to theme:', ids)
      },
    })

    return (
      <div className="mx-auto max-w-4xl">
        <TriageQueue
          title="Triage Queue"
          totalCount={12}
          issues={sampleIssues}
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          onIssueClick={(issue) => console.log('Clicked:', issue.id)}
          onShowAll={() => console.log('Show all')}
          bulkActions={bulkActions}
        />
      </div>
    )
  },
}

/**
 * All issues selected
 */
export const AllSelected: Story = {
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>(
      sampleIssues.map((i) => i.id)
    )

    const bulkActions = createDefaultBulkActions({
      onMarkTriaged: (ids) => {
        console.log('Mark triaged:', ids)
        setSelectedIds([])
      },
      onAddToTheme: (ids) => console.log('Add to theme:', ids),
      onArchive: (ids) => {
        console.log('Archive:', ids)
        setSelectedIds([])
      },
    })

    return (
      <div className="mx-auto max-w-4xl">
        <TriageQueue
          title="Triage Queue"
          totalCount={5}
          issues={sampleIssues}
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          onIssueClick={(issue) => console.log('Clicked:', issue.id)}
          bulkActions={bulkActions}
        />
      </div>
    )
  },
}

/**
 * Loading state
 */
export const Loading: Story = {
  render: () => (
    <div className="mx-auto max-w-4xl">
      <TriageQueue
        title="Triage Queue"
        issues={[]}
        loading
        loadingCount={5}
        onIssueClick={() => {}}
      />
    </div>
  ),
}

/**
 * Empty state - no issues to triage
 */
export const Empty: Story = {
  render: () => (
    <div className="mx-auto max-w-4xl">
      <TriageQueue
        title="Triage Queue"
        issues={[]}
        emptyMessage="No issues need triage"
        emptyAction={{
          label: 'View all issues',
          onClick: () => console.log('View all clicked'),
        }}
        onIssueClick={() => {}}
      />
    </div>
  ),
}

/**
 * Without selection (read-only)
 */
export const ReadOnly: Story = {
  render: () => (
    <div className="mx-auto max-w-4xl">
      <TriageQueue
        title="Recent Issues"
        totalCount={47}
        issues={sampleIssues.slice(0, 3)}
        onIssueClick={(issue) => console.log('Clicked:', issue.id)}
        onShowAll={() => console.log('Show all')}
        showAllLabel="View all 47 issues"
      />
    </div>
  ),
}

/**
 * High priority only
 */
export const HighPriorityOnly: Story = {
  render: () => (
    <TriageQueueWrapper
      title="High Priority"
      issues={sampleIssues.filter((i) => i.demandSignal === 'high')}
      totalCount={2}
    />
  ),
}

/**
 * Custom bulk actions
 */
export const CustomBulkActions: Story = {
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>(['234'])

    const customBulkActions: BulkAction[] = [
      {
        id: 'assign',
        label: 'Assign to me',
        onAction: (ids) => console.log('Assign:', ids),
      },
      {
        id: 'label',
        label: 'Add label',
        onAction: (ids) => console.log('Add label:', ids),
      },
      {
        id: 'close',
        label: 'Close',
        onAction: (ids) => {
          console.log('Close:', ids)
          setSelectedIds([])
        },
        destructive: true,
      },
    ]

    return (
      <div className="mx-auto max-w-4xl">
        <TriageQueue
          title="Triage Queue"
          issues={sampleIssues}
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          onIssueClick={(issue) => console.log('Clicked:', issue.id)}
          bulkActions={customBulkActions}
        />
      </div>
    )
  },
}

/**
 * Single issue
 */
export const SingleIssue: Story = {
  render: () => (
    <TriageQueueWrapper
      title="Needs Attention"
      issues={[sampleIssues[0]]}
      totalCount={1}
    />
  ),
}
