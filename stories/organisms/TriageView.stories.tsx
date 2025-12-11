import type { Meta, StoryObj } from '@storybook/react'
import { useState, useCallback } from 'react'
import {
  TriageView,
  TriageViewSkeleton,
  type TriageViewIssue,
  type TriageViewIssueDetail,
  type TriageViewFilter,
  type TriageViewSort,
} from '@/src/components/organisms/triage-view'
import type { KeyDecision } from '@/src/components/molecules/living-summary'
import type { RelatedIssue } from '@/src/components/molecules/related-issues-panel'

const meta: Meta<typeof TriageView> = {
  title: 'Organisms/TriageView',
  component: TriageView,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Triage View (Split Pane)

The Triage View is a split-pane interface for efficient issue processing. Per wireframes WF-2, it provides:

- **Left Panel**: Scrollable queue of issues with checkboxes for bulk selection
- **Right Panel**: Detailed view of selected issue with Living Summary
- **Keyboard Navigation**: j/k to navigate, l for label, a for assign, d for defer, c for close
- **Bulk Actions**: Select multiple issues for batch operations

## Features

- Real-time issue selection and detail loading
- Filter and sort controls for the queue
- Priority display with "Why?" explanation and override capability
- Living Summary integration with blockers and key decisions
- Related issues with match percentages
- Theme and reporter context
- Action buttons for Label, Assign, Link to Goal, Close
- Keyboard shortcuts bar for power users

## Usage

\`\`\`tsx
<TriageView
  issues={issues}
  selectedIssueId="123"
  selectedIssueDetail={issueDetail}
  progress={{ done: 5, total: 34 }}
  onIssueSelect={(id) => setSelectedId(id)}
  onBack={() => navigate('/dashboard')}
/>
\`\`\`
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof TriageView>

// =============================================================================
// Sample Data
// =============================================================================

const sampleIssues: TriageViewIssue[] = [
  {
    id: '1234',
    issueNumber: 1234,
    title: 'Auth fails on Safari 16+',
    priority: 'high',
    priorityScore: 78,
    demandSignal: 'high',
    daysOld: 2,
    reactionCount: 47,
  },
  {
    id: '1235',
    issueNumber: 1235,
    title: 'Memory leak on v2.8',
    priority: 'high',
    priorityScore: 72,
    demandSignal: 'high',
    daysOld: 1,
    reactionCount: 23,
  },
  {
    id: '1236',
    issueNumber: 1236,
    title: 'Feature: dark mode support',
    priority: 'medium',
    priorityScore: 55,
    demandSignal: 'medium',
    daysOld: 5,
    reactionCount: 12,
  },
  {
    id: '1237',
    issueNumber: 1237,
    title: 'Docs: API examples unclear',
    priority: 'medium',
    priorityScore: 48,
    demandSignal: 'medium',
    daysOld: 3,
    reactionCount: 5,
  },
  {
    id: '1238',
    issueNumber: 1238,
    title: 'Typo in README',
    priority: 'low',
    priorityScore: 22,
    demandSignal: 'low',
    daysOld: 7,
    reactionCount: 1,
  },
  {
    id: '1239',
    issueNumber: 1239,
    title: 'Export to CSV feature request',
    priority: 'medium',
    priorityScore: 45,
    demandSignal: 'medium',
    daysOld: 0,
    reactionCount: 0,
  },
  {
    id: '1240',
    issueNumber: 1240,
    title: 'Windows path separator issue',
    priority: 'low',
    priorityScore: 35,
    demandSignal: 'low',
    daysOld: 2,
    reactionCount: 3,
  },
]

const sampleKeyDecisions: KeyDecision[] = [
  {
    text: 'Confirmed reproducible on Safari 16.0 and 16.1',
    commentNumber: 5,
  },
  {
    text: 'Root cause: SameSite cookie attribute changes',
    commentNumber: 12,
  },
  {
    text: 'Waiting for Safari 16.2 to test proposed fix',
    commentNumber: 18,
  },
]

const sampleRelatedIssues: RelatedIssue[] = [
  {
    number: 1198,
    title: 'Safari OAuth broken after update',
    matchPercentage: 92,
    status: 'open',
    daysOld: 12,
    reactions: 34,
  },
  {
    number: 1156,
    title: 'Cookie issues on Safari',
    matchPercentage: 87,
    status: 'closed',
    daysOld: 45,
    reactions: 23,
  },
  {
    number: 989,
    title: 'Login fails intermittently',
    matchPercentage: 71,
    status: 'open',
    daysOld: 90,
    reactions: 12,
  },
]

const createIssueDetail = (issue: TriageViewIssue): TriageViewIssueDetail => ({
  issueNumber: issue.issueNumber,
  title: issue.title,
  priority: issue.priority,
  priorityScore: issue.priorityScore ?? 50,
  priorityConfidence: 92,
  summary: `Users on Safari 16+ experience authentication failures during the OAuth flow. This affects approximately 15% of users based on browser statistics. The issue was first reported ${issue.daysOld} days ago and has been confirmed by multiple independent users across different environments. A workaround exists: use Firefox or Chrome. The root cause is likely related to SameSite cookie attribute changes introduced in Safari 16.`,
  blockers: [
    'Waiting on profiling results from @performanceTeam',
    'Need to benchmark against Safari 16.2 beta',
  ],
  keyDecisions: sampleKeyDecisions,
  summaryUpdatedAt: '2h ago',
  summaryConfidence: 87,
  relatedIssues: sampleRelatedIssues,
  themeName: 'Performance',
  themeIssueCount: 28,
  themeTrend: 'up',
  reporterUsername: 'jsmith',
  reporterIssueCount: 3,
  reporterPrCount: 2,
  reporterContributorSince: '2023',
  githubUrl: 'https://github.com/owner/repo/issues/1234',
  availableLabels: ['bug', 'enhancement', 'documentation', 'help wanted', 'good first issue'],
  availableAssignees: [
    { username: 'alice', name: 'Alice Smith' },
    { username: 'bob', name: 'Bob Johnson' },
    { username: 'charlie', name: 'Charlie Brown' },
  ],
  availableGoals: [
    { id: 'goal-1', name: 'v2.1 Performance Release' },
    { id: 'goal-2', name: 'Safari Compatibility' },
    { id: 'goal-3', name: 'Q1 Bug Bash' },
  ],
})

const sampleFilters: TriageViewFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'high', label: 'High Priority' },
  { id: 'bugs', label: 'Bugs Only' },
  { id: 'features', label: 'Features Only' },
]

const sampleSorts: TriageViewSort[] = [
  { id: 'priority', label: 'Priority' },
  { id: 'newest', label: 'Newest First' },
  { id: 'oldest', label: 'Oldest First' },
  { id: 'reactions', label: 'Most Reactions' },
]

// =============================================================================
// Interactive Wrapper
// =============================================================================

function InteractiveTriageView(props: {
  issues?: TriageViewIssue[]
  loadingQueue?: boolean
  loadingDetail?: boolean
}) {
  const issues = props.issues ?? sampleIssues
  const [selectedIssueId, setSelectedIssueId] = useState<string | undefined>(issues[0]?.id)
  const [checkedIssueIds, setCheckedIssueIds] = useState<string[]>([])
  const [currentFilter, setCurrentFilter] = useState('all')
  const [currentSort, setCurrentSort] = useState('priority')

  const selectedIssue = issues.find((i) => i.id === selectedIssueId)
  const selectedIssueDetail = selectedIssue ? createIssueDetail(selectedIssue) : undefined

  const handleIssueCheck = useCallback((issueId: string, checked: boolean) => {
    setCheckedIssueIds((prev) =>
      checked ? [...prev, issueId] : prev.filter((id) => id !== issueId)
    )
  }, [])

  const handleSelectAllToggle = useCallback(
    (checked: boolean) => {
      setCheckedIssueIds(checked ? issues.map((i) => i.id) : [])
    },
    [issues]
  )

  return (
    <div className="h-screen">
      <TriageView
        issues={issues}
        selectedIssueId={selectedIssueId}
        selectedIssueDetail={selectedIssueDetail}
        progress={{ done: 12, total: 34 }}
        checkedIssueIds={checkedIssueIds}
        filters={sampleFilters}
        currentFilter={currentFilter}
        sorts={sampleSorts}
        currentSort={currentSort}
        loadingQueue={props.loadingQueue}
        loadingDetail={props.loadingDetail}
        onIssueSelect={setSelectedIssueId}
        onIssueCheck={handleIssueCheck}
        onSelectAllToggle={handleSelectAllToggle}
        onFilterChange={setCurrentFilter}
        onSortChange={setCurrentSort}
        onBack={() => console.log('Back clicked')}
        onPriorityExplain={() => console.log('Priority explain clicked')}
        onPriorityOverride={(p) => console.log('Priority override:', p)}
        onRelatedIssueClick={(n) => console.log('Related issue clicked:', n)}
        onRelatedIssueCompare={(n) => console.log('Compare issue:', n)}
        onThemeClick={() => console.log('Theme clicked')}
        onLabelAction={(l) => console.log('Label action:', l)}
        onAssignAction={(u) => console.log('Assign action:', u)}
        onLinkToGoalAction={(g) => console.log('Link to goal:', g)}
        onCloseAction={() => console.log('Close action')}
        onViewOnGitHub={() => console.log('View on GitHub')}
      />
    </div>
  )
}

// =============================================================================
// Stories
// =============================================================================

/**
 * Default triage view with issue selected
 */
export const Default: Story = {
  render: () => <InteractiveTriageView />,
}

/**
 * High priority issues only
 */
export const HighPriorityOnly: Story = {
  name: 'High Priority Only',
  render: () => (
    <InteractiveTriageView
      issues={sampleIssues.filter((i) => i.priority === 'high')}
    />
  ),
}

/**
 * With some issues checked for bulk action
 */
export const WithSelection: Story = {
  name: 'With Selection',
  render: () => {
    const issues = sampleIssues
    const [selectedIssueId, setSelectedIssueId] = useState<string>(issues[0].id)
    const [checkedIssueIds, setCheckedIssueIds] = useState<string[]>([
      issues[0].id,
      issues[1].id,
    ])

    const selectedIssue = issues.find((i) => i.id === selectedIssueId)
    const selectedIssueDetail = selectedIssue ? createIssueDetail(selectedIssue) : undefined

    return (
      <div className="h-screen">
        <TriageView
          issues={issues}
          selectedIssueId={selectedIssueId}
          selectedIssueDetail={selectedIssueDetail}
          progress={{ done: 12, total: 34 }}
          checkedIssueIds={checkedIssueIds}
          filters={sampleFilters}
          currentFilter="all"
          sorts={sampleSorts}
          currentSort="priority"
          onIssueSelect={setSelectedIssueId}
          onIssueCheck={(id, checked) => {
            setCheckedIssueIds((prev) =>
              checked ? [...prev, id] : prev.filter((i) => i !== id)
            )
          }}
          onSelectAllToggle={(checked) => {
            setCheckedIssueIds(checked ? issues.map((i) => i.id) : [])
          }}
          onBack={() => console.log('Back')}
        />
      </div>
    )
  },
}

/**
 * All issues selected
 */
export const AllSelected: Story = {
  name: 'All Selected',
  render: () => {
    const issues = sampleIssues
    const [selectedIssueId, setSelectedIssueId] = useState<string>(issues[0].id)
    const [checkedIssueIds, setCheckedIssueIds] = useState<string[]>(
      issues.map((i) => i.id)
    )

    const selectedIssue = issues.find((i) => i.id === selectedIssueId)
    const selectedIssueDetail = selectedIssue ? createIssueDetail(selectedIssue) : undefined

    return (
      <div className="h-screen">
        <TriageView
          issues={issues}
          selectedIssueId={selectedIssueId}
          selectedIssueDetail={selectedIssueDetail}
          progress={{ done: 12, total: 34 }}
          checkedIssueIds={checkedIssueIds}
          filters={sampleFilters}
          currentFilter="all"
          sorts={sampleSorts}
          currentSort="priority"
          onIssueSelect={setSelectedIssueId}
          onIssueCheck={(id, checked) => {
            setCheckedIssueIds((prev) =>
              checked ? [...prev, id] : prev.filter((i) => i !== id)
            )
          }}
          onSelectAllToggle={(checked) => {
            setCheckedIssueIds(checked ? issues.map((i) => i.id) : [])
          }}
          onBack={() => console.log('Back')}
        />
      </div>
    )
  },
}

/**
 * Loading state for queue
 */
export const LoadingQueue: Story = {
  name: 'Loading Queue',
  render: () => (
    <div className="h-screen">
      <TriageView
        issues={[]}
        loadingQueue
        progress={{ done: 0, total: 0 }}
        onBack={() => console.log('Back')}
      />
    </div>
  ),
}

/**
 * Loading state for detail panel
 */
export const LoadingDetail: Story = {
  name: 'Loading Detail',
  render: () => {
    const [selectedIssueId, setSelectedIssueId] = useState<string>(sampleIssues[0].id)

    return (
      <div className="h-screen">
        <TriageView
          issues={sampleIssues}
          selectedIssueId={selectedIssueId}
          loadingDetail
          progress={{ done: 12, total: 34 }}
          onIssueSelect={setSelectedIssueId}
          onBack={() => console.log('Back')}
        />
      </div>
    )
  },
}

/**
 * Empty queue state
 */
export const EmptyQueue: Story = {
  name: 'Empty Queue',
  render: () => (
    <div className="h-screen">
      <TriageView
        issues={[]}
        progress={{ done: 34, total: 34 }}
        onBack={() => console.log('Back')}
      />
    </div>
  ),
}

/**
 * No issue selected state
 */
export const NoSelection: Story = {
  name: 'No Selection',
  render: () => {
    const [selectedIssueId, setSelectedIssueId] = useState<string | undefined>(undefined)

    return (
      <div className="h-screen">
        <TriageView
          issues={sampleIssues}
          selectedIssueId={selectedIssueId}
          progress={{ done: 12, total: 34 }}
          filters={sampleFilters}
          currentFilter="all"
          sorts={sampleSorts}
          currentSort="priority"
          onIssueSelect={setSelectedIssueId}
          onBack={() => console.log('Back')}
        />
      </div>
    )
  },
}

/**
 * Single issue in queue
 */
export const SingleIssue: Story = {
  name: 'Single Issue',
  render: () => <InteractiveTriageView issues={[sampleIssues[0]]} />,
}

/**
 * Session progress complete
 */
export const SessionComplete: Story = {
  name: 'Session Complete',
  render: () => {
    const [selectedIssueId, setSelectedIssueId] = useState<string>(sampleIssues[0].id)
    const selectedIssue = sampleIssues.find((i) => i.id === selectedIssueId)
    const selectedIssueDetail = selectedIssue ? createIssueDetail(selectedIssue) : undefined

    return (
      <div className="h-screen">
        <TriageView
          issues={sampleIssues.slice(0, 2)}
          selectedIssueId={selectedIssueId}
          selectedIssueDetail={selectedIssueDetail}
          progress={{ done: 32, total: 34 }}
          onIssueSelect={setSelectedIssueId}
          onBack={() => console.log('Back')}
        />
      </div>
    )
  },
}

/**
 * Without filters and sorts
 */
export const MinimalControls: Story = {
  name: 'Minimal Controls',
  render: () => {
    const [selectedIssueId, setSelectedIssueId] = useState<string>(sampleIssues[0].id)
    const selectedIssue = sampleIssues.find((i) => i.id === selectedIssueId)
    const selectedIssueDetail = selectedIssue ? createIssueDetail(selectedIssue) : undefined

    return (
      <div className="h-screen">
        <TriageView
          issues={sampleIssues}
          selectedIssueId={selectedIssueId}
          selectedIssueDetail={selectedIssueDetail}
          progress={{ done: 12, total: 34 }}
          onIssueSelect={setSelectedIssueId}
          onBack={() => console.log('Back')}
        />
      </div>
    )
  },
}

/**
 * Issue without theme or reporter context
 */
export const MinimalIssueDetail: Story = {
  name: 'Minimal Issue Detail',
  render: () => {
    const issue = sampleIssues[4] // Low priority issue
    const minimalDetail: TriageViewIssueDetail = {
      issueNumber: issue.issueNumber,
      title: issue.title,
      priority: issue.priority,
      priorityScore: issue.priorityScore ?? 22,
      summary: 'A minor typo was found in the README documentation. The word "teh" should be "the".',
      summaryUpdatedAt: '1d ago',
      summaryConfidence: 95,
      githubUrl: 'https://github.com/owner/repo/issues/1238',
    }

    return (
      <div className="h-screen">
        <TriageView
          issues={[issue]}
          selectedIssueId={issue.id}
          selectedIssueDetail={minimalDetail}
          progress={{ done: 33, total: 34 }}
          onBack={() => console.log('Back')}
        />
      </div>
    )
  },
}

/**
 * Issue with many related issues
 */
export const ManyRelatedIssues: Story = {
  name: 'Many Related Issues',
  render: () => {
    const issue = sampleIssues[0]
    const detailWithManyRelated: TriageViewIssueDetail = {
      ...createIssueDetail(issue),
      relatedIssues: [
        ...sampleRelatedIssues,
        { number: 1100, title: 'OAuth flow timing out', matchPercentage: 68, status: 'open' },
        { number: 1050, title: 'Session expires too quickly', matchPercentage: 55, status: 'closed' },
        { number: 1020, title: 'Auth cookies not persisting', matchPercentage: 52, status: 'open' },
      ],
    }

    return (
      <div className="h-screen">
        <TriageView
          issues={sampleIssues}
          selectedIssueId={issue.id}
          selectedIssueDetail={detailWithManyRelated}
          progress={{ done: 12, total: 34 }}
          filters={sampleFilters}
          currentFilter="all"
          sorts={sampleSorts}
          currentSort="priority"
          onBack={() => console.log('Back')}
        />
      </div>
    )
  },
}

/**
 * Full skeleton loading state
 */
export const Skeleton: Story = {
  render: () => (
    <div className="h-screen">
      <TriageViewSkeleton />
    </div>
  ),
}

/**
 * Real-world example: Bug triage session
 */
export const RealWorldBugTriage: Story = {
  name: 'Real World: Bug Triage',
  render: () => {
    const bugIssues: TriageViewIssue[] = [
      {
        id: 'bug-1',
        issueNumber: 2341,
        title: 'API returns 500 on large payloads',
        priority: 'high',
        priorityScore: 85,
        daysOld: 1,
        reactionCount: 67,
      },
      {
        id: 'bug-2',
        issueNumber: 2339,
        title: 'Memory leak in websocket handler',
        priority: 'high',
        priorityScore: 78,
        daysOld: 2,
        reactionCount: 34,
      },
      {
        id: 'bug-3',
        issueNumber: 2335,
        title: 'Race condition in cache invalidation',
        priority: 'medium',
        priorityScore: 62,
        daysOld: 3,
        reactionCount: 12,
      },
      {
        id: 'bug-4',
        issueNumber: 2330,
        title: 'Incorrect timezone handling',
        priority: 'medium',
        priorityScore: 45,
        daysOld: 5,
        reactionCount: 8,
      },
    ]

    const [selectedIssueId, setSelectedIssueId] = useState<string>(bugIssues[0].id)
    const selectedIssue = bugIssues.find((i) => i.id === selectedIssueId)

    const bugDetail: TriageViewIssueDetail | undefined = selectedIssue
      ? {
          issueNumber: selectedIssue.issueNumber,
          title: selectedIssue.title,
          priority: selectedIssue.priority,
          priorityScore: selectedIssue.priorityScore ?? 50,
          priorityConfidence: 88,
          summary:
            'The API returns HTTP 500 errors when request payloads exceed 10MB. This is causing issues for enterprise customers who need to upload large datasets. The error occurs in the request parsing middleware before reaching the handler. A workaround of chunking requests has been documented but is not ideal.',
          blockers: [
            'Need to identify memory constraints on production servers',
            'Awaiting approval for infrastructure changes',
          ],
          keyDecisions: [
            { text: 'Will implement streaming upload support', commentNumber: 8 },
            { text: 'Target fix for v2.3 release', commentNumber: 15 },
          ],
          summaryUpdatedAt: '30m ago',
          summaryConfidence: 91,
          relatedIssues: [
            { number: 2100, title: 'File upload fails for large files', matchPercentage: 89, status: 'closed' },
            { number: 1980, title: 'Request timeout on batch operations', matchPercentage: 76, status: 'open' },
          ],
          themeName: 'Performance & Scalability',
          themeIssueCount: 15,
          themeTrend: 'up',
          reporterUsername: 'enterprise-customer',
          reporterIssueCount: 5,
          reporterPrCount: 0,
          githubUrl: 'https://github.com/owner/repo/issues/2341',
          availableLabels: ['bug', 'critical', 'performance', 'enterprise'],
          availableAssignees: [
            { username: 'senior-dev', name: 'Senior Developer' },
            { username: 'backend-lead', name: 'Backend Lead' },
          ],
          availableGoals: [
            { id: 'g1', name: 'v2.3 Stability Release' },
            { id: 'g2', name: 'Enterprise Support' },
          ],
        }
      : undefined

    return (
      <div className="h-screen">
        <TriageView
          issues={bugIssues}
          selectedIssueId={selectedIssueId}
          selectedIssueDetail={bugDetail}
          progress={{ done: 8, total: 15 }}
          filters={[
            { id: 'all', label: 'All Bugs' },
            { id: 'critical', label: 'Critical' },
            { id: 'regression', label: 'Regressions' },
          ]}
          currentFilter="all"
          sorts={sampleSorts}
          currentSort="priority"
          onIssueSelect={setSelectedIssueId}
          onBack={() => console.log('Back to dashboard')}
          onPriorityExplain={() => console.log('Show priority explanation modal')}
          onPriorityOverride={(p) => console.log('Override priority to:', p)}
          onLabelAction={(l) => console.log('Add label:', l)}
          onAssignAction={(u) => console.log('Assign to:', u)}
          onCloseAction={() => console.log('Close issue')}
        />
      </div>
    )
  },
}

/**
 * Real-world example: Feature request review
 */
export const RealWorldFeatureReview: Story = {
  name: 'Real World: Feature Review',
  render: () => {
    const featureIssues: TriageViewIssue[] = [
      {
        id: 'feat-1',
        issueNumber: 1500,
        title: 'Add dark mode support',
        priority: 'medium',
        priorityScore: 68,
        daysOld: 14,
        reactionCount: 128,
      },
      {
        id: 'feat-2',
        issueNumber: 1495,
        title: 'Export data to CSV/Excel',
        priority: 'medium',
        priorityScore: 55,
        daysOld: 21,
        reactionCount: 67,
      },
      {
        id: 'feat-3',
        issueNumber: 1490,
        title: 'Keyboard shortcuts for power users',
        priority: 'low',
        priorityScore: 42,
        daysOld: 30,
        reactionCount: 45,
      },
      {
        id: 'feat-4',
        issueNumber: 1485,
        title: 'Integration with Slack',
        priority: 'low',
        priorityScore: 38,
        daysOld: 35,
        reactionCount: 34,
      },
    ]

    const [selectedIssueId, setSelectedIssueId] = useState<string>(featureIssues[0].id)
    const selectedIssue = featureIssues.find((i) => i.id === selectedIssueId)

    const featureDetail: TriageViewIssueDetail | undefined = selectedIssue
      ? {
          issueNumber: selectedIssue.issueNumber,
          title: selectedIssue.title,
          priority: selectedIssue.priority,
          priorityScore: selectedIssue.priorityScore ?? 50,
          priorityConfidence: 75,
          summary:
            'Popular feature request for dark mode support. Users cite eye strain during extended use, especially at night. The request has significant community support with 128 reactions. Implementation would require theming infrastructure and updates to all components.',
          keyDecisions: [
            { text: 'Agreed on CSS custom properties approach', commentNumber: 12 },
            { text: 'Will support system preference detection', commentNumber: 25 },
          ],
          summaryUpdatedAt: '3d ago',
          summaryConfidence: 82,
          relatedIssues: [
            { number: 1200, title: 'High contrast mode accessibility', matchPercentage: 65, status: 'open' },
          ],
          themeName: 'User Experience',
          themeIssueCount: 22,
          themeTrend: 'stable',
          reporterUsername: 'community-member',
          reporterIssueCount: 8,
          reporterPrCount: 1,
          reporterContributorSince: '2022',
          githubUrl: 'https://github.com/owner/repo/issues/1500',
          availableLabels: ['enhancement', 'ui', 'accessibility', 'good first issue'],
          availableAssignees: [
            { username: 'ui-designer', name: 'UI Designer' },
            { username: 'frontend-dev', name: 'Frontend Developer' },
          ],
          availableGoals: [
            { id: 'g1', name: 'v3.0 UI Refresh' },
            { id: 'g2', name: 'Accessibility Improvements' },
          ],
        }
      : undefined

    return (
      <div className="h-screen">
        <TriageView
          issues={featureIssues}
          selectedIssueId={selectedIssueId}
          selectedIssueDetail={featureDetail}
          progress={{ done: 3, total: 12 }}
          filters={[
            { id: 'all', label: 'All Features' },
            { id: 'popular', label: 'Most Requested' },
            { id: 'roadmap', label: 'On Roadmap' },
          ]}
          currentFilter="all"
          sorts={[
            { id: 'reactions', label: 'Most Reactions' },
            { id: 'newest', label: 'Newest' },
            { id: 'oldest', label: 'Oldest' },
          ]}
          currentSort="reactions"
          onIssueSelect={setSelectedIssueId}
          onBack={() => console.log('Back to dashboard')}
          onLinkToGoalAction={(g) => console.log('Link to goal:', g)}
        />
      </div>
    )
  },
}
