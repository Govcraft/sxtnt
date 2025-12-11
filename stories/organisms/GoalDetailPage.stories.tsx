import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  GoalDetailPage,
  GoalDetailPageSkeleton,
  type LinkedIssue,
  type LinkedPullRequest,
  type Blocker,
  type SuggestedIssue,
  type ActivityEntry,
} from '@/src/components/organisms/goal-detail-page'
import { type GoalStatus } from '@/src/components/molecules/goal-card'

const meta: Meta<typeof GoalDetailPage> = {
  title: 'Organisms/GoalDetailPage',
  component: GoalDetailPage,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Goal Detail Page displays comprehensive information about a project goal including linked issues, pull requests, blockers, and AI-suggested additions. Per wireframes WF-7, features tabs for different content sections, progress visualization, and action buttons.',
      },
    },
  },
  argTypes: {
    status: {
      control: 'select',
      options: ['planned', 'in_progress', 'completed', 'deferred'],
    },
    activeTab: {
      control: 'select',
      options: ['issues', 'pull-requests', 'blockers', 'activity'],
    },
    progress: {
      control: { type: 'range', min: 0, max: 100 },
    },
    loading: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof GoalDetailPage>

// =============================================================================
// Sample Data
// =============================================================================

const sampleLinkedIssues: LinkedIssue[] = [
  { number: 1098, title: 'CPU spike during sync', resolved: true, priority: 'high', demand: 12 },
  { number: 1089, title: 'Memory leak on large files', resolved: true, priority: 'high', demand: 23 },
  { number: 1045, title: 'Slow initial render', resolved: true, demand: 18 },
  { number: 1023, title: 'Batch processing timeout', resolved: true, demand: 15 },
  { number: 998, title: 'Startup time regression', resolved: true, demand: 8 },
  { number: 987, title: 'Cache invalidation', resolved: true, demand: 5 },
  { number: 956, title: 'Query optimization', resolved: true, demand: 7 },
  { number: 923, title: 'Index performance', resolved: true, demand: 4 },
  { number: 1235, title: 'Memory leak on v2.8', resolved: false, priority: 'high', demand: 23 },
  { number: 1189, title: 'Slow startup time', resolved: false, priority: 'medium', demand: 18 },
  { number: 1156, title: 'Timeout on large data', resolved: false, demand: 15 },
  { number: 1134, title: 'Memory pressure alerts', resolved: false, demand: 9 },
]

const samplePullRequests: LinkedPullRequest[] = [
  { number: 245, title: 'Fix memory leak in sync handler', status: 'merged', author: 'priya' },
  { number: 238, title: 'Optimize startup sequence', status: 'merged', author: 'jamie' },
  { number: 232, title: 'Add query caching layer', status: 'merged', author: 'priya' },
  { number: 251, title: 'Batch processing improvements', status: 'open', author: 'dev123' },
  { number: 248, title: 'Memory pool implementation', status: 'open', author: 'priya' },
]

const sampleBlockers: Blocker[] = [
  {
    issueNumber: 1235,
    title: 'Memory leak on v2.8',
    reason: 'Requires upstream fix in dependency',
  },
  {
    issueNumber: 1189,
    title: 'Slow startup time',
    reason: 'Waiting on profiling results',
  },
  {
    issueNumber: 1156,
    title: 'Timeout on large data',
    reason: 'Need architecture review',
  },
]

const sampleSuggestedIssues: SuggestedIssue[] = [
  { number: 1234, title: 'Auth fails on Safari', matchPercentage: 89 },
  { number: 1198, title: 'Safari OAuth broken', matchPercentage: 82 },
  { number: 1176, title: 'Cookie issues Safari', matchPercentage: 76 },
]

const sampleActivity: ActivityEntry[] = [
  {
    id: '1',
    type: 'issue_resolved',
    description: 'Resolved #1098 CPU spike during sync',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    user: 'priya',
  },
  {
    id: '2',
    type: 'pr_merged',
    description: 'Merged PR #245 Fix memory leak in sync handler',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    user: 'jamie',
  },
  {
    id: '3',
    type: 'issue_linked',
    description: 'Linked #1134 Memory pressure alerts',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    user: 'priya',
  },
  {
    id: '4',
    type: 'status_changed',
    description: 'Changed status from Planned to In Progress',
    timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    user: 'priya',
  },
  {
    id: '5',
    type: 'goal_updated',
    description: 'Updated goal description',
    timestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    user: 'jamie',
  },
]

// =============================================================================
// Interactive Wrapper
// =============================================================================

function GoalDetailPageWrapper(props: Partial<React.ComponentProps<typeof GoalDetailPage>>) {
  const [activeTab, setActiveTab] = useState<'issues' | 'pull-requests' | 'blockers' | 'activity'>('issues')

  return (
    <div className="mx-auto max-w-6xl">
      <GoalDetailPage
        id="goal-1"
        title="v2.1 Performance Improvements"
        description="Improve application performance for users with large datasets. Focus on memory optimization and startup time."
        status="in_progress"
        targetRelease="January 2025"
        owner="priya"
        progress={67}
        linkedIssueCount={12}
        resolvedIssueCount={8}
        linkedIssues={sampleLinkedIssues}
        linkedPullRequests={samplePullRequests}
        blockers={sampleBlockers}
        suggestedIssues={sampleSuggestedIssues}
        activity={sampleActivity}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onIssueClick={(num) => console.log('Issue clicked:', num)}
        onPullRequestClick={(num) => console.log('PR clicked:', num)}
        onAddIssue={() => console.log('Add issue')}
        onSearchIssues={() => console.log('Search issues')}
        onLinkFromTheme={() => console.log('Link from theme')}
        onLinkSuggested={(nums) => console.log('Link suggested:', nums)}
        onEditGoal={() => console.log('Edit goal')}
        onChangeStatus={() => console.log('Change status')}
        onShareExport={() => console.log('Share/export')}
        onArchiveGoal={() => console.log('Archive goal')}
        {...props}
      />
    </div>
  )
}

// =============================================================================
// Stories
// =============================================================================

/**
 * Default Goal Detail Page with all features
 */
export const Default: Story = {
  render: () => <GoalDetailPageWrapper />,
}

/**
 * Goal in Planned status (not started)
 */
export const PlannedStatus: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <GoalDetailPage
        id="goal-2"
        title="v3.0 Major Rewrite"
        description="Complete architecture overhaul with new plugin system and improved modularity."
        status="planned"
        targetRelease="Q2 2025"
        owner="jamie"
        progress={0}
        linkedIssueCount={0}
        resolvedIssueCount={0}
        linkedIssues={[]}
        linkedPullRequests={[]}
        blockers={[]}
        suggestedIssues={[
          { number: 1301, title: 'Plugin architecture RFC', matchPercentage: 95 },
          { number: 1288, title: 'Modular build system', matchPercentage: 88 },
          { number: 1276, title: 'Core API redesign', matchPercentage: 82 },
        ]}
        activity={[]}
        onIssueClick={(num) => console.log('Issue clicked:', num)}
        onAddIssue={() => console.log('Add issue')}
        onSearchIssues={() => console.log('Search issues')}
        onLinkFromTheme={() => console.log('Link from theme')}
        onLinkSuggested={(nums) => console.log('Link suggested:', nums)}
        onEditGoal={() => console.log('Edit goal')}
        onChangeStatus={() => console.log('Change status')}
      />
    </div>
  ),
}

/**
 * Goal in Completed status (100% done)
 */
export const CompletedStatus: Story = {
  render: () => {
    const completedIssues: LinkedIssue[] = [
      { number: 856, title: 'Theme detection algorithm', resolved: true, demand: 45 },
      { number: 842, title: 'Priority scoring model', resolved: true, demand: 38 },
      { number: 831, title: 'Living summaries feature', resolved: true, demand: 31 },
      { number: 819, title: 'Semantic search integration', resolved: true, demand: 28 },
      { number: 805, title: 'Dashboard redesign', resolved: true, demand: 22 },
    ]

    const completedPRs: LinkedPullRequest[] = [
      { number: 198, title: 'Implement theme detection', status: 'merged', author: 'priya' },
      { number: 192, title: 'Add priority scoring', status: 'merged', author: 'jamie' },
      { number: 185, title: 'Living summaries MVP', status: 'merged', author: 'priya' },
      { number: 178, title: 'Semantic search backend', status: 'merged', author: 'dev123' },
    ]

    const completedActivity: ActivityEntry[] = [
      {
        id: '1',
        type: 'status_changed',
        description: 'Changed status to Completed',
        timestamp: new Date('2024-11-15'),
        user: 'priya',
      },
      {
        id: '2',
        type: 'issue_resolved',
        description: 'All issues resolved',
        timestamp: new Date('2024-11-14'),
        user: 'jamie',
      },
    ]

    return (
      <div className="mx-auto max-w-6xl">
        <GoalDetailPage
          id="goal-3"
          title="v2.0 Release"
          description="Major release with theme detection, priority scoring, and living summaries."
          status="completed"
          targetRelease="November 2024"
          owner="priya"
          progress={100}
          linkedIssueCount={5}
          resolvedIssueCount={5}
          linkedIssues={completedIssues}
          linkedPullRequests={completedPRs}
          blockers={[]}
          suggestedIssues={[]}
          activity={completedActivity}
          onIssueClick={(num) => console.log('Issue clicked:', num)}
          onPullRequestClick={(num) => console.log('PR clicked:', num)}
        />
      </div>
    )
  },
}

/**
 * Goal in Deferred status
 */
export const DeferredStatus: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <GoalDetailPage
        id="goal-4"
        title="GraphQL API"
        description="Add GraphQL API alongside REST API for more flexible data queries."
        status="deferred"
        targetRelease="TBD"
        owner="jamie"
        progress={15}
        linkedIssueCount={7}
        resolvedIssueCount={1}
        linkedIssues={[
          { number: 945, title: 'GraphQL schema design', resolved: true, demand: 12 },
          { number: 938, title: 'Resolver implementation', resolved: false, demand: 8 },
          { number: 931, title: 'Subscription support', resolved: false, demand: 15 },
        ]}
        linkedPullRequests={[
          { number: 156, title: 'Initial GraphQL setup', status: 'closed', author: 'dev123' },
        ]}
        blockers={[]}
        suggestedIssues={[]}
        activity={[
          {
            id: '1',
            type: 'status_changed',
            description: 'Deferred: Prioritizing performance improvements',
            timestamp: new Date('2024-05-01'),
            user: 'priya',
          },
        ]}
        onIssueClick={(num) => console.log('Issue clicked:', num)}
        onEditGoal={() => console.log('Edit goal')}
        onChangeStatus={() => console.log('Change status')}
      />
    </div>
  ),
}

/**
 * Goal with blockers
 */
export const WithBlockers: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'issues' | 'pull-requests' | 'blockers' | 'activity'>('blockers')

    return (
      <div className="mx-auto max-w-6xl">
        <GoalDetailPage
          id="goal-5"
          title="Accessibility Improvements"
          description="Achieve WCAG 2.1 AA compliance across all screens."
          status="in_progress"
          targetRelease="February 2025"
          owner="jamie"
          progress={45}
          linkedIssueCount={8}
          resolvedIssueCount={4}
          linkedIssues={[
            { number: 1267, title: 'Screen reader support for tables', resolved: true },
            { number: 1254, title: 'Keyboard navigation improvements', resolved: true },
            { number: 1241, title: 'Color contrast fixes', resolved: true },
            { number: 1228, title: 'Focus indicator styling', resolved: true },
            { number: 1215, title: 'ARIA labels audit', resolved: false },
            { number: 1202, title: 'Skip links implementation', resolved: false },
          ]}
          linkedPullRequests={[
            { number: 267, title: 'Add screen reader labels', status: 'merged', author: 'jamie' },
            { number: 259, title: 'Keyboard nav fix', status: 'open', author: 'dev123' },
          ]}
          blockers={[
            {
              issueNumber: 1215,
              title: 'ARIA labels audit',
              reason: 'Waiting for accessibility consultant review',
            },
            {
              issueNumber: 1202,
              title: 'Skip links implementation',
              reason: 'Blocked by navigation refactor',
            },
          ]}
          suggestedIssues={[]}
          activity={[]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onIssueClick={(num) => console.log('Issue clicked:', num)}
          onEditGoal={() => console.log('Edit goal')}
          onChangeStatus={() => console.log('Change status')}
        />
      </div>
    )
  },
}

/**
 * Goal with no blockers (showing success state)
 */
export const NoBlockers: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'issues' | 'pull-requests' | 'blockers' | 'activity'>('blockers')

    return (
      <div className="mx-auto max-w-6xl">
        <GoalDetailPage
          id="goal-6"
          title="Documentation Overhaul"
          description="Comprehensive documentation update with tutorials and API reference."
          status="in_progress"
          targetRelease="March 2025"
          owner="jamie"
          progress={30}
          linkedIssueCount={5}
          resolvedIssueCount={2}
          linkedIssues={[
            { number: 1312, title: 'Update README', resolved: true },
            { number: 1305, title: 'API reference docs', resolved: true },
            { number: 1298, title: 'Getting started guide', resolved: false },
            { number: 1291, title: 'Tutorial videos', resolved: false },
            { number: 1284, title: 'Migration guide', resolved: false },
          ]}
          linkedPullRequests={[
            { number: 289, title: 'Updated README', status: 'merged', author: 'jamie' },
          ]}
          blockers={[]}
          suggestedIssues={[]}
          activity={[]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onIssueClick={(num) => console.log('Issue clicked:', num)}
          onEditGoal={() => console.log('Edit goal')}
        />
      </div>
    )
  },
}

/**
 * Empty state (new goal with no linked items)
 */
export const EmptyState: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <GoalDetailPage
        id="goal-7"
        title="Mobile App"
        description="Native mobile applications for iOS and Android."
        status="planned"
        targetRelease="Q3 2025"
        progress={0}
        linkedIssueCount={0}
        resolvedIssueCount={0}
        linkedIssues={[]}
        linkedPullRequests={[]}
        blockers={[]}
        suggestedIssues={[
          { number: 1350, title: 'React Native setup', matchPercentage: 92 },
          { number: 1343, title: 'Mobile auth flow', matchPercentage: 85 },
          { number: 1336, title: 'Push notifications', matchPercentage: 78 },
        ]}
        activity={[]}
        onIssueClick={(num) => console.log('Issue clicked:', num)}
        onAddIssue={() => console.log('Add issue')}
        onSearchIssues={() => console.log('Search issues')}
        onLinkFromTheme={() => console.log('Link from theme')}
        onLinkSuggested={(nums) => console.log('Link suggested:', nums)}
        onEditGoal={() => console.log('Edit goal')}
      />
    </div>
  ),
}

/**
 * Loading state
 */
export const Loading: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <GoalDetailPage
        id="goal-8"
        title=""
        description=""
        status="planned"
        progress={0}
        linkedIssueCount={0}
        resolvedIssueCount={0}
        loading
      />
    </div>
  ),
}

/**
 * Pull Requests tab view
 */
export const PullRequestsTab: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'issues' | 'pull-requests' | 'blockers' | 'activity'>('pull-requests')

    return (
      <div className="mx-auto max-w-6xl">
        <GoalDetailPage
          id="goal-1"
          title="v2.1 Performance Improvements"
          description="Improve application performance for users with large datasets."
          status="in_progress"
          targetRelease="January 2025"
          owner="priya"
          progress={67}
          linkedIssueCount={12}
          resolvedIssueCount={8}
          linkedIssues={sampleLinkedIssues}
          linkedPullRequests={samplePullRequests}
          blockers={sampleBlockers}
          suggestedIssues={sampleSuggestedIssues}
          activity={sampleActivity}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onIssueClick={(num) => console.log('Issue clicked:', num)}
          onPullRequestClick={(num) => console.log('PR clicked:', num)}
        />
      </div>
    )
  },
}

/**
 * Activity tab view
 */
export const ActivityTab: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState<'issues' | 'pull-requests' | 'blockers' | 'activity'>('activity')

    return (
      <div className="mx-auto max-w-6xl">
        <GoalDetailPage
          id="goal-1"
          title="v2.1 Performance Improvements"
          description="Improve application performance for users with large datasets."
          status="in_progress"
          targetRelease="January 2025"
          owner="priya"
          progress={67}
          linkedIssueCount={12}
          resolvedIssueCount={8}
          linkedIssues={sampleLinkedIssues}
          linkedPullRequests={samplePullRequests}
          blockers={sampleBlockers}
          suggestedIssues={sampleSuggestedIssues}
          activity={sampleActivity}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onIssueClick={(num) => console.log('Issue clicked:', num)}
        />
      </div>
    )
  },
}

/**
 * Without owner (minimal metadata)
 */
export const WithoutOwner: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <GoalDetailPage
        id="goal-9"
        title="Security Improvements"
        description="Implement additional security measures and harden the application."
        status="in_progress"
        progress={25}
        linkedIssueCount={4}
        resolvedIssueCount={1}
        linkedIssues={[
          { number: 1401, title: 'CSP headers', resolved: true },
          { number: 1394, title: 'Rate limiting', resolved: false },
          { number: 1387, title: 'Input sanitization', resolved: false },
          { number: 1380, title: 'Dependency audit', resolved: false },
        ]}
        linkedPullRequests={[]}
        blockers={[]}
        suggestedIssues={[]}
        activity={[]}
        onIssueClick={(num) => console.log('Issue clicked:', num)}
      />
    </div>
  ),
}

/**
 * Without target release
 */
export const WithoutTargetRelease: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <GoalDetailPage
        id="goal-10"
        title="Technical Debt Reduction"
        description="Address accumulated technical debt across the codebase. Ongoing effort without specific deadline."
        status="in_progress"
        owner="jamie"
        progress={40}
        linkedIssueCount={15}
        resolvedIssueCount={6}
        linkedIssues={[
          { number: 1456, title: 'Remove deprecated API usage', resolved: true },
          { number: 1449, title: 'Update dependencies', resolved: true },
          { number: 1442, title: 'Refactor legacy code', resolved: false },
        ]}
        linkedPullRequests={[]}
        blockers={[]}
        suggestedIssues={[]}
        activity={[]}
        onIssueClick={(num) => console.log('Issue clicked:', num)}
        onEditGoal={() => console.log('Edit goal')}
      />
    </div>
  ),
}

// =============================================================================
// Skeleton Stories
// =============================================================================

/**
 * Standalone skeleton component
 */
export const Skeleton: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <GoalDetailPageSkeleton />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Loading skeleton for the Goal Detail Page. Use when fetching goal data.',
      },
    },
  },
}

/**
 * Skeleton without tabs
 */
export const SkeletonWithoutTabs: Story = {
  render: () => (
    <div className="mx-auto max-w-6xl">
      <GoalDetailPageSkeleton showTabs={false} />
    </div>
  ),
}

// =============================================================================
// Real World Examples
// =============================================================================

/**
 * Real-world: Sprint planning goal
 */
export const RealWorldSprint: Story = {
  name: 'Real World: Sprint Goal',
  render: () => {
    const sprintIssues: LinkedIssue[] = [
      { number: 1501, title: 'User profile page redesign', resolved: true, priority: 'high', demand: 34 },
      { number: 1498, title: 'Settings modal improvements', resolved: true, priority: 'medium', demand: 18 },
      { number: 1495, title: 'Notification preferences', resolved: false, priority: 'medium', demand: 12 },
      { number: 1492, title: 'Avatar upload feature', resolved: false, priority: 'low', demand: 8 },
    ]

    return (
      <div className="mx-auto max-w-6xl">
        <GoalDetailPage
          id="sprint-1"
          title="Sprint 23: User Experience"
          description="Focus on user profile and settings improvements based on user feedback."
          status="in_progress"
          targetRelease="Dec 20, 2024"
          owner="priya"
          progress={50}
          linkedIssueCount={4}
          resolvedIssueCount={2}
          linkedIssues={sprintIssues}
          linkedPullRequests={[
            { number: 312, title: 'Profile page redesign', status: 'merged', author: 'priya' },
            { number: 308, title: 'Settings modal refactor', status: 'open', author: 'jamie' },
          ]}
          blockers={[]}
          suggestedIssues={[
            { number: 1478, title: 'Dark mode for profile', matchPercentage: 72 },
          ]}
          activity={[
            {
              id: '1',
              type: 'pr_merged',
              description: 'Merged PR #312 Profile page redesign',
              timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
              user: 'priya',
            },
          ]}
          onIssueClick={(num) => console.log('Issue clicked:', num)}
          onPullRequestClick={(num) => console.log('PR clicked:', num)}
          onAddIssue={() => console.log('Add issue')}
          onEditGoal={() => console.log('Edit goal')}
        />
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Example of a sprint-based goal with time-boxed deliverables.',
      },
    },
  },
}

/**
 * Real-world: Major release goal
 */
export const RealWorldMajorRelease: Story = {
  name: 'Real World: Major Release',
  render: () => <GoalDetailPageWrapper />,
  parameters: {
    docs: {
      description: {
        story: 'Example of a major release goal with many linked issues and blockers.',
      },
    },
  },
}

/**
 * Interactive: Link suggestions
 */
export const InteractiveLinkSuggestions: Story = {
  name: 'Interactive: Link Suggestions',
  render: () => {
    const [linkedIssues, setLinkedIssues] = useState<LinkedIssue[]>([
      { number: 1601, title: 'Initial feature spec', resolved: true },
    ])
    const [suggestedIssues, setSuggestedIssues] = useState<SuggestedIssue[]>([
      { number: 1608, title: 'API endpoint design', matchPercentage: 91 },
      { number: 1615, title: 'Frontend component', matchPercentage: 85 },
      { number: 1622, title: 'Integration tests', matchPercentage: 78 },
      { number: 1629, title: 'Documentation update', matchPercentage: 65 },
    ])

    const handleLinkSuggested = (issueNumbers: number[]) => {
      const newIssues = issueNumbers.map((num) => {
        const suggested = suggestedIssues.find((s) => s.number === num)
        return {
          number: num,
          title: suggested?.title ?? `Issue #${num}`,
          resolved: false,
        }
      })
      setLinkedIssues([...linkedIssues, ...newIssues])
      setSuggestedIssues(suggestedIssues.filter((s) => !issueNumbers.includes(s.number)))
    }

    return (
      <div className="space-y-4">
        <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            <strong>Try it:</strong> Select suggested issues using the checkboxes and click "Link Selected" to add them to the goal.
          </p>
        </div>
        <div className="mx-auto max-w-6xl">
          <GoalDetailPage
            id="goal-interactive"
            title="New Feature Development"
            description="Build out the new analytics dashboard feature."
            status="in_progress"
            targetRelease="Q1 2025"
            owner="priya"
            progress={Math.round((linkedIssues.filter((i) => i.resolved).length / Math.max(linkedIssues.length, 1)) * 100)}
            linkedIssueCount={linkedIssues.length}
            resolvedIssueCount={linkedIssues.filter((i) => i.resolved).length}
            linkedIssues={linkedIssues}
            linkedPullRequests={[]}
            blockers={[]}
            suggestedIssues={suggestedIssues}
            activity={[]}
            onIssueClick={(num) => console.log('Issue clicked:', num)}
            onLinkSuggested={handleLinkSuggested}
            onAddIssue={() => console.log('Add issue manually')}
            onSearchIssues={() => console.log('Search issues')}
            onLinkFromTheme={() => console.log('Link from theme')}
          />
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive demo showing how to link suggested issues to a goal.',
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
        <h3 className="mb-2 text-sm font-medium text-zinc-500">Goal Detail (responsive layout)</h3>
        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <GoalDetailPage
            id="goal-responsive"
            title="v2.1 Performance Improvements"
            description="Improve application performance for users with large datasets."
            status="in_progress"
            targetRelease="January 2025"
            owner="priya"
            progress={67}
            linkedIssueCount={12}
            resolvedIssueCount={8}
            linkedIssues={sampleLinkedIssues.slice(0, 5)}
            linkedPullRequests={samplePullRequests.slice(0, 3)}
            blockers={[]}
            suggestedIssues={sampleSuggestedIssues}
            activity={[]}
            onIssueClick={(num) => console.log('Issue clicked:', num)}
          />
        </div>
      </div>
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        Resize the browser window to see responsive behavior:
        <br />
        Desktop: 2-column layout | Mobile: stacked single column
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the responsive layout behavior on different screen sizes.',
      },
    },
  },
}
