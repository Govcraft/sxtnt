import type { Meta, StoryObj } from '@storybook/react'
import {
  RelatedIssuesPanel,
  RelatedIssuesCompact,
  RelatedIssuesPanelSkeleton,
  sortByMatchPercentage,
  filterByMinMatch,
  type RelatedIssue,
} from '@/src/components/molecules/related-issues-panel'

const meta: Meta<typeof RelatedIssuesPanel> = {
  title: 'Molecules/RelatedIssuesPanel',
  component: RelatedIssuesPanel,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Related Issues Panel molecule component for displaying similar issues with match percentages.

**Design Specs:**
- Per \`screen-mockups-sxtnt.md\` §3.1 (Issue Detail Page - Related Issues section)
- Per \`wireframes WF-3\` (Issue Detail Page - Similar Issues section)

**Features:**
- Match percentage badges with color coding (>=80% green, >=60% yellow, <60% gray)
- Issue status badges (OPEN/CLOSED)
- Compare action for all issues
- "Merge as Duplicate" action for open issues
- "View Resolution" action for closed issues
- Compact variant for triage sidebar
- Loading skeleton states
- Utility functions for sorting and filtering

**Issue Data:**
- Issue number (e.g., #189)
- Title (may be truncated)
- Match percentage (0-100%)
- Status (open/closed)
- Days old (optional)
- Reactions count (optional)

**Usage:**
\`\`\`tsx
<RelatedIssuesPanel
  issues={[
    { number: 189, title: "Timeout on import...", matchPercentage: 87, status: "open" },
    { number: 203, title: "Memory spike when...", matchPercentage: 72, status: "open" },
    { number: 156, title: "Slow startup time", matchPercentage: 65, status: "closed" },
  ]}
  onCompare={(num) => console.log('Compare', num)}
  onMergeDuplicate={(num) => console.log('Merge', num)}
  onViewResolution={(num) => console.log('View Resolution', num)}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    maxDisplay: {
      control: { type: 'range', min: 1, max: 10, step: 1 },
    },
  },
}

export default meta
type Story = StoryObj<typeof RelatedIssuesPanel>

// =============================================================================
// Sample Data
// =============================================================================

const sampleIssues: RelatedIssue[] = [
  {
    number: 1198,
    title: 'Safari OAuth flow broken - authentication fails silently',
    matchPercentage: 92,
    status: 'open',
    daysOld: 12,
    reactions: 34,
  },
  {
    number: 1156,
    title: 'Cookie issues on Safari cause intermittent login failures',
    matchPercentage: 87,
    status: 'closed',
    daysOld: 45,
    reactions: 23,
  },
  {
    number: 989,
    title: 'Login fails intermittently on WebKit browsers',
    matchPercentage: 71,
    status: 'open',
    daysOld: 90,
    reactions: 12,
  },
]

const extendedIssues: RelatedIssue[] = [
  ...sampleIssues,
  {
    number: 876,
    title: 'Session timeout not working correctly on Safari',
    matchPercentage: 65,
    status: 'open',
    daysOld: 120,
    reactions: 8,
  },
  {
    number: 734,
    title: 'Cross-origin cookie issues in Safari 15+',
    matchPercentage: 58,
    status: 'closed',
    daysOld: 180,
    reactions: 45,
  },
  {
    number: 621,
    title: 'SameSite cookie attribute breaks authentication flow',
    matchPercentage: 52,
    status: 'closed',
    daysOld: 200,
    reactions: 67,
  },
]

// =============================================================================
// Basic Stories
// =============================================================================

export const Default: Story = {
  args: {
    issues: sampleIssues,
    onCompare: (num) => console.log('Compare issue #' + num),
    onMergeDuplicate: (num) => console.log('Merge issue #' + num),
    onViewResolution: (num) => console.log('View resolution for #' + num),
    onIssueClick: (num) => console.log('Navigate to issue #' + num),
    onSeeAllClick: () => console.log('See all related issues'),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const ThreeIssues: Story = {
  name: 'Standard: 3 Issues',
  args: {
    issues: sampleIssues,
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
    onViewResolution: (num) => console.log('View', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const SingleIssue: Story = {
  name: 'Single Issue',
  args: {
    issues: [sampleIssues[0]],
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const NoIssues: Story = {
  name: 'No Related Issues',
  args: {
    issues: [],
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

// =============================================================================
// With More Issues
// =============================================================================

export const WithMoreIssues: Story = {
  name: 'With "See All" (6 Issues)',
  args: {
    issues: extendedIssues,
    maxDisplay: 3,
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
    onViewResolution: (num) => console.log('View', num),
    onSeeAllClick: () => alert('Opening full related issues list...'),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const ShowFiveMax: Story = {
  name: 'Show 5 Issues Max',
  args: {
    issues: extendedIssues,
    maxDisplay: 5,
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
    onViewResolution: (num) => console.log('View', num),
    onSeeAllClick: () => console.log('See all'),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Match Percentage Levels
// =============================================================================

export const HighMatchIssues: Story = {
  name: 'High Match (>=80%)',
  args: {
    issues: [
      {
        number: 1198,
        title: 'Safari OAuth flow broken',
        matchPercentage: 92,
        status: 'open',
        daysOld: 5,
        reactions: 34,
      },
      {
        number: 1156,
        title: 'Cookie issues on Safari',
        matchPercentage: 87,
        status: 'open',
        daysOld: 10,
        reactions: 28,
      },
      {
        number: 1134,
        title: 'Auth fails on Safari 16',
        matchPercentage: 84,
        status: 'open',
        daysOld: 3,
        reactions: 45,
      },
    ],
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const MixedMatchLevels: Story = {
  name: 'Mixed Match Levels',
  args: {
    issues: [
      { number: 1198, title: 'Very similar issue (high match)', matchPercentage: 92, status: 'open' },
      { number: 1156, title: 'Moderately similar issue', matchPercentage: 67, status: 'open' },
      { number: 989, title: 'Somewhat related issue', matchPercentage: 45, status: 'closed' },
    ],
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
    onViewResolution: (num) => console.log('View', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const LowMatchIssues: Story = {
  name: 'Low Match (<60%)',
  args: {
    issues: [
      { number: 456, title: 'Potentially related authentication issue', matchPercentage: 55, status: 'open' },
      { number: 389, title: 'Browser compatibility problem', matchPercentage: 48, status: 'closed' },
      { number: 234, title: 'Login flow needs review', matchPercentage: 42, status: 'open' },
    ],
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
    onViewResolution: (num) => console.log('View', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Issue Status Variations
// =============================================================================

export const AllOpenIssues: Story = {
  name: 'All Open Issues',
  args: {
    issues: [
      { number: 1234, title: 'Performance degrades with large datasets', matchPercentage: 85, status: 'open', daysOld: 2, reactions: 47 },
      { number: 1189, title: 'Memory leak on file import', matchPercentage: 78, status: 'open', daysOld: 15, reactions: 23 },
      { number: 1156, title: 'Slow startup time on Windows', matchPercentage: 72, status: 'open', daysOld: 30, reactions: 18 },
    ],
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const AllClosedIssues: Story = {
  name: 'All Closed Issues',
  args: {
    issues: [
      { number: 1098, title: 'Fixed: Performance issue with queries', matchPercentage: 88, status: 'closed', daysOld: 45, reactions: 56 },
      { number: 987, title: 'Resolved: Memory consumption high', matchPercentage: 76, status: 'closed', daysOld: 90, reactions: 34 },
      { number: 876, title: 'Fixed: Slow rendering with lists', matchPercentage: 71, status: 'closed', daysOld: 120, reactions: 29 },
    ],
    onCompare: (num) => console.log('Compare', num),
    onViewResolution: (num) => alert(`Viewing resolution for issue #${num}`),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const MixedStatus: Story = {
  name: 'Mixed Status (Open & Closed)',
  args: {
    issues: sampleIssues,
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
    onViewResolution: (num) => console.log('View Resolution', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Interactive Actions
// =============================================================================

export const WithAllActions: Story = {
  name: 'With All Actions',
  args: {
    issues: sampleIssues,
    onCompare: (num) => alert(`Opening comparison view for #${num}`),
    onMergeDuplicate: (num) => alert(`Merging #${num} as duplicate`),
    onViewResolution: (num) => alert(`Viewing resolution for #${num}`),
    onIssueClick: (num) => alert(`Navigating to issue #${num}`),
    onSeeAllClick: () => alert('Opening full related issues modal'),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const CompareOnly: Story = {
  name: 'Compare Action Only',
  args: {
    issues: sampleIssues,
    onCompare: (num) => alert(`Comparing #${num}`),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const NoActions: Story = {
  name: 'No Actions (Read-only)',
  args: {
    issues: sampleIssues,
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Edge Cases
// =============================================================================

export const LongTitles: Story = {
  name: 'Edge: Long Issue Titles',
  args: {
    issues: [
      {
        number: 1234,
        title: 'Authentication fails with extremely long error message that needs to be truncated properly in the UI to prevent layout issues',
        matchPercentage: 92,
        status: 'open',
        daysOld: 5,
      },
      {
        number: 1156,
        title: 'Safari browser version 16.0 and above shows a blank screen when trying to authenticate using OAuth 2.0 flow with PKCE',
        matchPercentage: 85,
        status: 'open',
        daysOld: 10,
      },
    ],
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const HighIssueNumbers: Story = {
  name: 'Edge: High Issue Numbers',
  args: {
    issues: [
      { number: 12345, title: 'Issue with 5-digit number', matchPercentage: 88, status: 'open' },
      { number: 9876, title: 'Another high number issue', matchPercentage: 75, status: 'closed' },
      { number: 54321, title: 'Maximum digit issue number', matchPercentage: 62, status: 'open' },
    ],
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
    onViewResolution: (num) => console.log('View', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const PerfectMatch: Story = {
  name: 'Edge: 100% Match (Likely Duplicate)',
  args: {
    issues: [
      {
        number: 1199,
        title: 'Safari OAuth flow broken - exact duplicate detected',
        matchPercentage: 100,
        status: 'open',
        daysOld: 1,
        reactions: 5,
      },
    ],
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => alert(`Issue #${num} is a likely duplicate - merge recommended!`),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const HighReactionCounts: Story = {
  name: 'Edge: High Reaction Counts',
  args: {
    issues: [
      { number: 1234, title: 'Viral performance issue', matchPercentage: 90, status: 'open', daysOld: 30, reactions: 1247 },
      { number: 987, title: 'Popular feature request', matchPercentage: 78, status: 'open', daysOld: 60, reactions: 892 },
    ],
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

export const NoMetadata: Story = {
  name: 'Edge: No Optional Metadata',
  args: {
    issues: [
      { number: 1234, title: 'Issue without days or reactions', matchPercentage: 85, status: 'open' },
      { number: 1156, title: 'Another minimal issue', matchPercentage: 72, status: 'closed' },
    ],
    onCompare: (num) => console.log('Compare', num),
    onMergeDuplicate: (num) => console.log('Merge', num),
    onViewResolution: (num) => console.log('View', num),
  },
  render: (args) => (
    <div className="w-80">
      <RelatedIssuesPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Compact Variant
// =============================================================================

export const Compact: Story = {
  name: 'Compact Variant',
  render: () => (
    <RelatedIssuesCompact
      count={3}
      topMatchPercentage={92}
      onClick={() => alert('Showing related issues panel')}
    />
  ),
}

export const CompactWithClick: Story = {
  name: 'Compact: Clickable',
  render: () => (
    <RelatedIssuesCompact
      count={5}
      topMatchPercentage={87}
      onClick={() => console.log('Clicked!')}
    />
  ),
}

export const CompactNoClick: Story = {
  name: 'Compact: Non-Interactive',
  render: () => <RelatedIssuesCompact count={3} topMatchPercentage={71} />,
}

export const CompactNoTopMatch: Story = {
  name: 'Compact: Without Top Match %',
  render: () => <RelatedIssuesCompact count={2} onClick={() => console.log('Clicked')} />,
}

export const CompactSingleIssue: Story = {
  name: 'Compact: Single Issue',
  render: () => <RelatedIssuesCompact count={1} topMatchPercentage={95} />,
}

export const CompactAllVariants: Story = {
  name: 'Compact: All Variants',
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">With Top Match</p>
        <RelatedIssuesCompact count={5} topMatchPercentage={92} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Without Top Match</p>
        <RelatedIssuesCompact count={3} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Single Issue</p>
        <RelatedIssuesCompact count={1} topMatchPercentage={85} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Clickable</p>
        <RelatedIssuesCompact count={7} topMatchPercentage={78} onClick={() => alert('Clicked!')} />
      </div>
    </div>
  ),
}

// =============================================================================
// Loading States
// =============================================================================

export const Loading: Story = {
  name: 'Loading: Panel',
  render: () => (
    <div className="w-80">
      <RelatedIssuesPanelSkeleton />
    </div>
  ),
}

export const LoadingCompact: Story = {
  name: 'Loading: Compact',
  render: () => <RelatedIssuesPanelSkeleton compact />,
}

export const LoadingFiveRows: Story = {
  name: 'Loading: 5 Rows',
  render: () => (
    <div className="w-80">
      <RelatedIssuesPanelSkeleton rows={5} />
    </div>
  ),
}

export const LoadingAllVariants: Story = {
  name: 'Loading: All Variants',
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Panel (3 rows)</p>
        <div className="w-80">
          <RelatedIssuesPanelSkeleton rows={3} />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Panel (5 rows)</p>
        <div className="w-80">
          <RelatedIssuesPanelSkeleton rows={5} />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Compact</p>
        <RelatedIssuesPanelSkeleton compact />
      </div>
    </div>
  ),
}

// =============================================================================
// Utility Functions Demo
// =============================================================================

export const SortByMatchDemo: Story = {
  name: 'Utility: sortByMatchPercentage',
  parameters: {
    docs: {
      description: {
        story: `
The \`sortByMatchPercentage\` utility function sorts issues by match percentage in descending order.

\`\`\`tsx
import { sortByMatchPercentage } from '@/src/components/molecules/related-issues-panel'

const sorted = sortByMatchPercentage(issues)
// Returns issues sorted by matchPercentage (highest first)
\`\`\`
        `,
      },
    },
  },
  render: () => {
    const unsorted: RelatedIssue[] = [
      { number: 100, title: 'Low match issue', matchPercentage: 45, status: 'open' },
      { number: 200, title: 'High match issue', matchPercentage: 92, status: 'open' },
      { number: 300, title: 'Medium match issue', matchPercentage: 71, status: 'closed' },
    ]
    const sorted = sortByMatchPercentage(unsorted)

    return (
      <div className="space-y-6">
        <div>
          <p className="mb-2 text-sm font-medium text-zinc-700">Before sorting:</p>
          <div className="w-80">
            <RelatedIssuesPanel issues={unsorted} />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-zinc-700">After sorting:</p>
          <div className="w-80">
            <RelatedIssuesPanel issues={sorted} />
          </div>
        </div>
      </div>
    )
  },
}

export const FilterByMinMatchDemo: Story = {
  name: 'Utility: filterByMinMatch',
  parameters: {
    docs: {
      description: {
        story: `
The \`filterByMinMatch\` utility function filters out issues below a minimum match threshold.

\`\`\`tsx
import { filterByMinMatch } from '@/src/components/molecules/related-issues-panel'

const highConfidence = filterByMinMatch(issues, 70) // Only issues >= 70% match
\`\`\`
        `,
      },
    },
  },
  render: () => {
    const allIssues: RelatedIssue[] = [
      { number: 100, title: 'Very high match (92%)', matchPercentage: 92, status: 'open' },
      { number: 200, title: 'High match (78%)', matchPercentage: 78, status: 'open' },
      { number: 300, title: 'Medium match (65%)', matchPercentage: 65, status: 'closed' },
      { number: 400, title: 'Low match (45%)', matchPercentage: 45, status: 'open' },
      { number: 500, title: 'Very low match (32%)', matchPercentage: 32, status: 'closed' },
    ]
    const filtered70 = filterByMinMatch(allIssues, 70)
    const filtered60 = filterByMinMatch(allIssues, 60)

    return (
      <div className="space-y-6">
        <div>
          <p className="mb-2 text-sm font-medium text-zinc-700">All issues (no filter):</p>
          <div className="w-80">
            <RelatedIssuesPanel issues={allIssues} maxDisplay={5} />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-zinc-700">Filtered: ≥70% match</p>
          <div className="w-80">
            <RelatedIssuesPanel issues={filtered70} />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-zinc-700">Filtered: ≥60% match</p>
          <div className="w-80">
            <RelatedIssuesPanel issues={filtered60} />
          </div>
        </div>
      </div>
    )
  },
}

// =============================================================================
// sxtnt-specific Examples
// =============================================================================

export const SxtntIssueDetailPage: Story = {
  name: 'sxtnt: Issue Detail Page',
  parameters: {
    docs: {
      description: {
        story: `
Per screen-mockups-sxtnt.md §3.1 and wireframes WF-3, the Issue Detail page displays Related Issues in the right sidebar with:
- Issue number and match percentage badge
- Issue title (truncated if needed)
- Status badge (OPEN/CLOSED)
- Compare action for all issues
- "Merge as Duplicate" for open issues
- "View Resolution" for closed issues
- "See all related" link
        `,
      },
    },
  },
  render: () => (
    <div className="w-80">
      <RelatedIssuesPanel
        issues={sampleIssues}
        onCompare={(num) => console.log('Opening comparison modal for #' + num)}
        onMergeDuplicate={(num) => console.log('Opening merge dialog for #' + num)}
        onViewResolution={(num) => console.log('Showing resolution for #' + num)}
        onIssueClick={(num) => console.log('Navigating to #' + num)}
        onSeeAllClick={() => console.log('Opening all related issues')}
      />
    </div>
  ),
}

export const SxtntTriageView: Story = {
  name: 'sxtnt: Triage View (Compact)',
  parameters: {
    docs: {
      description: {
        story: `
The compact variant fits in the triage view issue detail pane, showing:
- Related: 3 issues (92% top match)
        `,
      },
    },
  },
  render: () => (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        #1234 Auth fails on Safari
      </h3>
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-zinc-500">Priority:</span>
          <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">HIGH</span>
        </div>
        <RelatedIssuesCompact
          count={3}
          topMatchPercentage={92}
          onClick={() => console.log('Showing related issues')}
        />
      </div>
    </div>
  ),
}

export const SxtntDuplicateDetection: Story = {
  name: 'sxtnt: Duplicate Detection Alert',
  parameters: {
    docs: {
      description: {
        story: 'When a very high match (>=90%) is detected, it indicates a likely duplicate that should be merged.',
      },
    },
  },
  render: () => (
    <div className="w-80 space-y-4">
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-700 dark:bg-amber-900/20">
        <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
          ⚠️ Potential duplicate detected (92% match)
        </p>
        <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">
          Review related issues below to confirm
        </p>
      </div>
      <RelatedIssuesPanel
        issues={[
          {
            number: 1198,
            title: 'Safari OAuth flow broken - authentication fails',
            matchPercentage: 92,
            status: 'open',
            daysOld: 5,
            reactions: 34,
          },
        ]}
        onCompare={(num) => console.log('Compare', num)}
        onMergeDuplicate={(num) => alert(`Merging as duplicate of #${num}`)}
      />
    </div>
  ),
}

export const SxtntFindingSolutions: Story = {
  name: 'sxtnt: Finding Solutions (Closed Issues)',
  parameters: {
    docs: {
      description: {
        story: 'Related closed issues may contain solutions that apply to the current issue.',
      },
    },
  },
  render: () => (
    <div className="w-80 space-y-4">
      <div className="rounded-lg border border-green-200 bg-green-50 p-3 dark:border-green-700 dark:bg-green-900/20">
        <p className="text-sm font-medium text-green-800 dark:text-green-200">
          ✓ Similar issues have been resolved
        </p>
        <p className="mt-1 text-xs text-green-700 dark:text-green-300">
          Check their resolutions for potential solutions
        </p>
      </div>
      <RelatedIssuesPanel
        issues={[
          {
            number: 1156,
            title: 'Cookie issues on Safari - Fixed by updating SameSite attribute',
            matchPercentage: 87,
            status: 'closed',
            daysOld: 45,
            reactions: 23,
          },
          {
            number: 1098,
            title: 'OAuth token refresh failing on Safari',
            matchPercentage: 76,
            status: 'closed',
            daysOld: 60,
            reactions: 18,
          },
        ]}
        onCompare={(num) => console.log('Compare', num)}
        onViewResolution={(num) => alert(`Viewing how #${num} was resolved`)}
      />
    </div>
  ),
}

export const SxtntThemeCluster: Story = {
  name: 'sxtnt: Theme Cluster Issues',
  parameters: {
    docs: {
      description: {
        story: 'Issues within the same theme often show up as related, helping track patterns.',
      },
    },
  },
  render: () => (
    <div className="w-80">
      <p className="mb-3 text-xs font-medium text-zinc-500">
        Theme: Performance • 28 related issues
      </p>
      <RelatedIssuesPanel
        issues={[
          { number: 1234, title: 'Performance degrades with large datasets', matchPercentage: 85, status: 'open', reactions: 47 },
          { number: 1189, title: 'Memory leak during file import', matchPercentage: 78, status: 'open', reactions: 23 },
          { number: 1156, title: 'Slow startup time after upgrade', matchPercentage: 72, status: 'open', reactions: 18 },
          { number: 1098, title: 'Query optimization needed for reports', matchPercentage: 68, status: 'closed', reactions: 34 },
          { number: 987, title: 'Cache invalidation causing slowdowns', matchPercentage: 65, status: 'closed', reactions: 29 },
        ]}
        maxDisplay={3}
        onCompare={(num) => console.log('Compare', num)}
        onMergeDuplicate={(num) => console.log('Merge', num)}
        onViewResolution={(num) => console.log('View', num)}
        onSeeAllClick={() => console.log('See all theme issues')}
      />
    </div>
  ),
}

// =============================================================================
// Dark Mode
// =============================================================================

export const DarkMode: Story = {
  name: 'Dark Mode',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark rounded-lg bg-zinc-900 p-6">
      <div className="w-80">
        <RelatedIssuesPanel
          issues={sampleIssues}
          onCompare={(num) => console.log('Compare', num)}
          onMergeDuplicate={(num) => console.log('Merge', num)}
          onViewResolution={(num) => console.log('View', num)}
          onSeeAllClick={() => console.log('See all')}
        />
      </div>
    </div>
  ),
}

export const DarkModeCompact: Story = {
  name: 'Dark Mode: Compact',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark flex flex-col gap-4 rounded-lg bg-zinc-900 p-6">
      <RelatedIssuesCompact count={5} topMatchPercentage={92} />
      <RelatedIssuesCompact count={2} topMatchPercentage={71} />
      <RelatedIssuesCompact count={1} />
    </div>
  ),
}

export const DarkModeLoading: Story = {
  name: 'Dark Mode: Loading',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark flex flex-col gap-6 rounded-lg bg-zinc-900 p-6">
      <div className="w-80">
        <RelatedIssuesPanelSkeleton />
      </div>
      <RelatedIssuesPanelSkeleton compact />
    </div>
  ),
}

export const DarkModeNoIssues: Story = {
  name: 'Dark Mode: No Issues',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark rounded-lg bg-zinc-900 p-6">
      <div className="w-80">
        <RelatedIssuesPanel issues={[]} />
      </div>
    </div>
  ),
}

// =============================================================================
// Accessibility
// =============================================================================

export const Accessibility: Story = {
  name: 'Accessibility',
  parameters: {
    docs: {
      description: {
        story: `
Related Issues Panel components are accessible by default:

- Issue links are keyboard navigable
- Action buttons have clear labels
- Loading skeletons use \`aria-busy="true"\` and \`aria-label\`
- Status badges communicate state via text (not color alone)
- Match percentages are displayed as text
- Compact variant has comprehensive \`aria-label\`
- Color contrast meets WCAG AA standards
        `,
      },
    },
  },
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-zinc-700">Accessibility features in Related Issues Panel:</p>
        <ul className="list-inside list-disc text-sm text-zinc-600">
          <li>All interactive elements are keyboard accessible</li>
          <li>Issue status communicated via text badges, not color alone</li>
          <li>Match percentages shown as numerical values</li>
          <li>Reaction emojis have aria-labels</li>
          <li>Loading states announce their purpose</li>
          <li>Links and buttons have clear, descriptive text</li>
        </ul>
      </div>
      <div className="w-80">
        <RelatedIssuesPanel
          issues={sampleIssues}
          onCompare={(num) => console.log('Compare', num)}
          onMergeDuplicate={(num) => console.log('Merge', num)}
          onViewResolution={(num) => console.log('View', num)}
          onSeeAllClick={() => console.log('See all')}
        />
      </div>
    </div>
  ),
}

// =============================================================================
// Layout: Side by Side in Issue Detail
// =============================================================================

export const SideBySideWithOtherPanels: Story = {
  name: 'Layout: Issue Detail Sidebar',
  parameters: {
    docs: {
      description: {
        story: `
Shows how Related Issues Panel fits alongside other sidebar panels in the Issue Detail page layout.
        `,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-zinc-500">
        These panels appear stacked in the Issue Detail sidebar (per screen-mockups §3.1)
      </p>

      {/* Demand Signal Panel placeholder */}
      <div className="w-80">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Demand Signal
          </h3>
          <p className="text-sm text-zinc-500">Overall: HIGH 🔥 (47 👍 12 💬)</p>
        </div>
      </div>

      {/* Related Issues Panel */}
      <div className="w-80">
        <RelatedIssuesPanel
          issues={sampleIssues}
          onCompare={(num) => console.log('Compare', num)}
          onMergeDuplicate={(num) => console.log('Merge', num)}
          onViewResolution={(num) => console.log('View', num)}
          onSeeAllClick={() => console.log('See all')}
        />
      </div>

      {/* Belongs To Panel placeholder */}
      <div className="w-80">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Belongs To
          </h3>
          <p className="text-sm text-zinc-500">Theme: Performance</p>
          <p className="text-sm text-zinc-500">Goal: Improve data handling...</p>
        </div>
      </div>
    </div>
  ),
}
