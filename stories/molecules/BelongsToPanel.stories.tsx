import type { Meta, StoryObj } from '@storybook/react'
import {
  BelongsToPanel,
  BelongsToCompact,
  BelongsToPanelSkeleton,
  type ThemeMembership,
  type GoalLink,
} from '@/src/components/molecules/belongs-to-panel'

const meta: Meta<typeof BelongsToPanel> = {
  title: 'Molecules/BelongsToPanel',
  component: BelongsToPanel,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Belongs To Panel molecule component for displaying issue organizational context.

**Design Specs:**
- Per \`screen-mockups-sxtnt.md\` §3.1 (Issue Detail Page - BELONGS TO section)
- Per \`wireframes WF-3\` (Issue Detail Page - CONTEXT panel)

**Features:**
- Theme membership display with issue counts and trend indicators
- Roadmap goals display with progress bars and targets
- Empty state actions (Add to Theme, Link to Goal)
- Compact variant for triage view
- Loading skeleton states
- Dark mode support

**Theme Data:**
- Theme ID and name
- Issue count within theme
- Trend direction (up/stable/down)

**Goal Data:**
- Goal ID and name
- Target milestone/release (optional)
- Progress percentage (optional)

**Usage:**
\`\`\`tsx
<BelongsToPanel
  themes={[
    { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
  ]}
  goals={[
    { id: 'v21', name: 'v2.1 Performance', target: 'Q1 2025', progress: 40 },
  ]}
  onThemeClick={(id) => console.log('Theme:', id)}
  onGoalClick={(id) => console.log('Goal:', id)}
  onLinkToGoal={() => console.log('Link to goal')}
/>
\`\`\`
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof BelongsToPanel>

// =============================================================================
// Sample Data
// =============================================================================

const sampleThemes: ThemeMembership[] = [
  { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
  { id: 'auth', name: 'Authentication', issueCount: 12, trend: 'stable' },
]

const sampleGoals: GoalLink[] = [
  { id: 'v21-perf', name: 'v2.1 Performance', target: 'Q1 2025', progress: 40 },
]

const extendedThemes: ThemeMembership[] = [
  { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
  { id: 'auth', name: 'Authentication', issueCount: 12, trend: 'stable' },
  { id: 'safari', name: 'Safari Compatibility', issueCount: 8, trend: 'down' },
]

const extendedGoals: GoalLink[] = [
  { id: 'v21-perf', name: 'v2.1 Performance', target: 'Q1 2025', progress: 40 },
  { id: 'v22-auth', name: 'v2.2 Auth Overhaul', target: 'Q2 2025', progress: 15 },
]

// =============================================================================
// Basic Stories
// =============================================================================

export const Default: Story = {
  args: {
    themes: sampleThemes,
    goals: sampleGoals,
    onThemeClick: (id) => console.log('Theme clicked:', id),
    onGoalClick: (id) => console.log('Goal clicked:', id),
    onLinkToGoal: () => console.log('Link to goal'),
    onAddToTheme: () => console.log('Add to theme'),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const SingleThemeAndGoal: Story = {
  name: 'Single Theme & Goal',
  args: {
    themes: [sampleThemes[0]],
    goals: [sampleGoals[0]],
    onThemeClick: (id) => console.log('Theme clicked:', id),
    onGoalClick: (id) => console.log('Goal clicked:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const MultipleThemesAndGoals: Story = {
  name: 'Multiple Themes & Goals',
  args: {
    themes: extendedThemes,
    goals: extendedGoals,
    onThemeClick: (id) => console.log('Theme clicked:', id),
    onGoalClick: (id) => console.log('Goal clicked:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Empty States
// =============================================================================

export const NoTheme: Story = {
  name: 'Empty: No Theme',
  args: {
    themes: [],
    goals: sampleGoals,
    onAddToTheme: () => alert('Opening theme selector modal...'),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const NoGoal: Story = {
  name: 'Empty: No Goal',
  args: {
    themes: sampleThemes,
    goals: [],
    onThemeClick: (id) => console.log('Theme:', id),
    onLinkToGoal: () => alert('Opening goal linker modal...'),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const NoThemeNoGoal: Story = {
  name: 'Empty: No Theme or Goal',
  args: {
    themes: [],
    goals: [],
    onAddToTheme: () => alert('Add to theme'),
    onLinkToGoal: () => alert('Link to goal'),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const EmptyNoActions: Story = {
  name: 'Empty: No Actions (Read-only)',
  args: {
    themes: [],
    goals: [],
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Trend Variations
// =============================================================================

export const AllTrendsUp: Story = {
  name: 'Trends: All Growing',
  args: {
    themes: [
      { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
      { id: 'mobile', name: 'Mobile Support', issueCount: 15, trend: 'up' },
      { id: 'api', name: 'API Issues', issueCount: 12, trend: 'up' },
    ],
    goals: [{ id: 'v21', name: 'v2.1 Release', progress: 65 }],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const AllTrendsStable: Story = {
  name: 'Trends: All Stable',
  args: {
    themes: [
      { id: 'perf', name: 'Performance', issueCount: 28, trend: 'stable' },
      { id: 'docs', name: 'Documentation', issueCount: 8, trend: 'stable' },
    ],
    goals: [{ id: 'v21', name: 'v2.1 Release', progress: 80 }],
    onThemeClick: (id) => console.log('Theme:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const AllTrendsDown: Story = {
  name: 'Trends: All Declining',
  args: {
    themes: [
      { id: 'legacy', name: 'Legacy Issues', issueCount: 5, trend: 'down' },
      { id: 'ie', name: 'IE Support', issueCount: 2, trend: 'down' },
    ],
    goals: [],
    onThemeClick: (id) => console.log('Theme:', id),
    onLinkToGoal: () => console.log('Link to goal'),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const MixedTrends: Story = {
  name: 'Trends: Mixed',
  args: {
    themes: [
      { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
      { id: 'auth', name: 'Authentication', issueCount: 12, trend: 'stable' },
      { id: 'legacy', name: 'Legacy Browser', issueCount: 3, trend: 'down' },
    ],
    goals: [{ id: 'v21', name: 'v2.1 Performance', progress: 45 }],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const NoTrends: Story = {
  name: 'Trends: None Specified',
  args: {
    themes: [
      { id: 'perf', name: 'Performance', issueCount: 28 },
      { id: 'auth', name: 'Authentication', issueCount: 12 },
    ],
    goals: [{ id: 'v21', name: 'v2.1 Release', progress: 60 }],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Goal Progress Variations
// =============================================================================

export const GoalProgressLow: Story = {
  name: 'Goals: Low Progress (<25%)',
  args: {
    themes: [{ id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' }],
    goals: [
      { id: 'v30', name: 'v3.0 Major Rewrite', target: 'Q4 2025', progress: 5 },
      { id: 'v25', name: 'v2.5 Alpha', target: 'Q3 2025', progress: 15 },
    ],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const GoalProgressMid: Story = {
  name: 'Goals: Mid Progress (25-75%)',
  args: {
    themes: [{ id: 'perf', name: 'Performance', issueCount: 28, trend: 'stable' }],
    goals: [
      { id: 'v21', name: 'v2.1 Performance', target: 'Q1 2025', progress: 40 },
      { id: 'v22', name: 'v2.2 Auth Revamp', target: 'Q2 2025', progress: 55 },
    ],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const GoalProgressHigh: Story = {
  name: 'Goals: High Progress (>75%)',
  args: {
    themes: [{ id: 'perf', name: 'Performance', issueCount: 28, trend: 'down' }],
    goals: [
      { id: 'v20', name: 'v2.0 Release', target: 'Dec 2024', progress: 95 },
      { id: 'v21', name: 'v2.1 Performance', target: 'Q1 2025', progress: 80 },
    ],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const GoalProgressComplete: Story = {
  name: 'Goals: Complete (100%)',
  args: {
    themes: [{ id: 'perf', name: 'Performance', issueCount: 3, trend: 'down' }],
    goals: [
      { id: 'v20', name: 'v2.0 Release', target: 'Nov 2024', progress: 100 },
    ],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const GoalsNoProgress: Story = {
  name: 'Goals: No Progress Specified',
  args: {
    themes: [{ id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' }],
    goals: [
      { id: 'v21', name: 'v2.1 Performance', target: 'Q1 2025' },
      { id: 'v22', name: 'v2.2 Auth', target: 'Q2 2025' },
    ],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const GoalsNoTarget: Story = {
  name: 'Goals: No Target Specified',
  args: {
    themes: [{ id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' }],
    goals: [
      { id: 'v21', name: 'v2.1 Performance', progress: 40 },
      { id: 'backlog', name: 'Backlog Reduction' },
    ],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Edge Cases
// =============================================================================

export const LongThemeNames: Story = {
  name: 'Edge: Long Theme Names',
  args: {
    themes: [
      { id: 'perf', name: 'Performance and Optimization Issues Affecting Large Datasets', issueCount: 28, trend: 'up' },
      { id: 'auth', name: 'Authentication and Authorization Security Concerns', issueCount: 12, trend: 'stable' },
    ],
    goals: [{ id: 'v21', name: 'v2.1 Performance and Database Optimization Release', target: 'Q1 2025', progress: 40 }],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const HighIssueCounts: Story = {
  name: 'Edge: High Issue Counts',
  args: {
    themes: [
      { id: 'perf', name: 'Performance', issueCount: 1247, trend: 'up' },
      { id: 'bugs', name: 'Bug Reports', issueCount: 892, trend: 'stable' },
    ],
    goals: [{ id: 'v21', name: 'Bug Bash Q1', target: 'Q1 2025', progress: 25 }],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const ManyThemes: Story = {
  name: 'Edge: Many Themes (5+)',
  args: {
    themes: [
      { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
      { id: 'auth', name: 'Authentication', issueCount: 12, trend: 'stable' },
      { id: 'safari', name: 'Safari', issueCount: 8, trend: 'down' },
      { id: 'mobile', name: 'Mobile', issueCount: 15, trend: 'up' },
      { id: 'api', name: 'API', issueCount: 6, trend: 'stable' },
      { id: 'docs', name: 'Documentation', issueCount: 4 },
    ],
    goals: [{ id: 'v21', name: 'v2.1 Release', progress: 60 }],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const ManyGoals: Story = {
  name: 'Edge: Many Goals (4+)',
  args: {
    themes: [{ id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' }],
    goals: [
      { id: 'v21', name: 'v2.1 Release', target: 'Q1 2025', progress: 80 },
      { id: 'v22', name: 'v2.2 Release', target: 'Q2 2025', progress: 35 },
      { id: 'v23', name: 'v2.3 Release', target: 'Q3 2025', progress: 10 },
      { id: 'v30', name: 'v3.0 Major', target: 'Q4 2025', progress: 5 },
    ],
    onThemeClick: (id) => console.log('Theme:', id),
    onGoalClick: (id) => console.log('Goal:', id),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Interactive Actions
// =============================================================================

export const WithAllActions: Story = {
  name: 'With All Actions',
  args: {
    themes: sampleThemes,
    goals: sampleGoals,
    onThemeClick: (id) => alert(`Navigating to theme: ${id}`),
    onGoalClick: (id) => alert(`Navigating to goal: ${id}`),
    onLinkToGoal: () => alert('Opening goal selector modal'),
    onAddToTheme: () => alert('Opening theme selector modal'),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const NavigationOnly: Story = {
  name: 'Navigation Only (No Add/Link)',
  args: {
    themes: sampleThemes,
    goals: sampleGoals,
    onThemeClick: (id) => alert(`Navigating to theme: ${id}`),
    onGoalClick: (id) => alert(`Navigating to goal: ${id}`),
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

export const ReadOnly: Story = {
  name: 'Read-only (No Actions)',
  args: {
    themes: sampleThemes,
    goals: sampleGoals,
  },
  render: (args) => (
    <div className="w-80">
      <BelongsToPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Compact Variant
// =============================================================================

export const Compact: Story = {
  name: 'Compact Variant',
  render: () => (
    <BelongsToCompact
      themeName="Performance"
      themeCount={2}
      goalName="v2.1 Release"
      goalCount={1}
      onClick={() => alert('Showing full Belongs To panel')}
    />
  ),
}

export const CompactWithClick: Story = {
  name: 'Compact: Clickable',
  render: () => (
    <BelongsToCompact
      themeName="Performance"
      goalName="v2.1 Performance"
      onClick={() => console.log('Clicked!')}
    />
  ),
}

export const CompactNoClick: Story = {
  name: 'Compact: Non-Interactive',
  render: () => (
    <BelongsToCompact
      themeName="Authentication"
      themeCount={1}
      goalName="v2.2 Auth Revamp"
    />
  ),
}

export const CompactMultipleThemes: Story = {
  name: 'Compact: Multiple Themes',
  render: () => (
    <BelongsToCompact
      themeName="Performance"
      themeCount={3}
      goalName="v2.1 Release"
    />
  ),
}

export const CompactMultipleGoals: Story = {
  name: 'Compact: Multiple Goals',
  render: () => (
    <BelongsToCompact
      themeName="Performance"
      goalName="v2.1 Release"
      goalCount={2}
    />
  ),
}

export const CompactNoTheme: Story = {
  name: 'Compact: No Theme',
  render: () => (
    <BelongsToCompact
      goalName="v2.1 Release"
      onClick={() => console.log('Clicked')}
    />
  ),
}

export const CompactNoGoal: Story = {
  name: 'Compact: No Goal',
  render: () => (
    <BelongsToCompact
      themeName="Performance"
      themeCount={2}
      onClick={() => console.log('Clicked')}
    />
  ),
}

export const CompactEmpty: Story = {
  name: 'Compact: Empty (No Theme or Goal)',
  render: () => <BelongsToCompact onClick={() => console.log('Clicked')} />,
}

export const CompactAllVariants: Story = {
  name: 'Compact: All Variants',
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Theme + Goal</p>
        <BelongsToCompact themeName="Performance" goalName="v2.1 Release" />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Multiple Themes</p>
        <BelongsToCompact themeName="Performance" themeCount={3} goalName="v2.1 Release" />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Multiple Goals</p>
        <BelongsToCompact themeName="Performance" goalName="v2.1 Release" goalCount={2} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">No Theme</p>
        <BelongsToCompact goalName="v2.1 Release" />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">No Goal</p>
        <BelongsToCompact themeName="Performance" />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Empty</p>
        <BelongsToCompact />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Clickable</p>
        <BelongsToCompact
          themeName="Performance"
          goalName="v2.1 Release"
          onClick={() => alert('Clicked!')}
        />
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
      <BelongsToPanelSkeleton />
    </div>
  ),
}

export const LoadingCompact: Story = {
  name: 'Loading: Compact',
  render: () => <BelongsToPanelSkeleton compact />,
}

export const LoadingMultipleThemes: Story = {
  name: 'Loading: Multiple Themes',
  render: () => (
    <div className="w-80">
      <BelongsToPanelSkeleton themeRows={3} goalRows={1} />
    </div>
  ),
}

export const LoadingMultipleGoals: Story = {
  name: 'Loading: Multiple Goals',
  render: () => (
    <div className="w-80">
      <BelongsToPanelSkeleton themeRows={1} goalRows={3} />
    </div>
  ),
}

export const LoadingAllVariants: Story = {
  name: 'Loading: All Variants',
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Panel (1 theme, 1 goal)</p>
        <div className="w-80">
          <BelongsToPanelSkeleton />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Panel (3 themes, 2 goals)</p>
        <div className="w-80">
          <BelongsToPanelSkeleton themeRows={3} goalRows={2} />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Compact</p>
        <BelongsToPanelSkeleton compact />
      </div>
    </div>
  ),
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
Per screen-mockups-sxtnt.md §3.1 and wireframes WF-3, the Issue Detail page displays the BELONGS TO panel showing:
- Theme Membership: Theme names with issue counts and trends
- Roadmap Goals: Linked goals with progress bars and targets

This helps maintainers understand the organizational context of an issue.
        `,
      },
    },
  },
  render: () => (
    <div className="w-80">
      <BelongsToPanel
        themes={[
          { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
        ]}
        goals={[
          { id: 'v21-perf', name: 'v2.1 Performance', target: 'Q1 2025', progress: 40 },
        ]}
        onThemeClick={(id) => console.log('Navigate to theme:', id)}
        onGoalClick={(id) => console.log('Navigate to goal:', id)}
        onLinkToGoal={() => console.log('Open goal linker')}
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
- Theme: Performance (+1) • Goal: v2.1 Performance
        `,
      },
    },
  },
  render: () => (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        #1234 Performance degrades with large datasets
      </h3>
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-zinc-500">Priority:</span>
          <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">HIGH</span>
        </div>
        <BelongsToCompact
          themeName="Performance"
          themeCount={2}
          goalName="v2.1 Performance"
          onClick={() => console.log('Showing full context')}
        />
      </div>
    </div>
  ),
}

export const SxtntUnlinkedIssue: Story = {
  name: 'sxtnt: Unlinked Issue',
  parameters: {
    docs: {
      description: {
        story: `
When an issue isn't linked to any theme or goal, the panel shows empty states with actions to add/link.
        `,
      },
    },
  },
  render: () => (
    <div className="w-80">
      <BelongsToPanel
        themes={[]}
        goals={[]}
        onAddToTheme={() => alert('Opening theme selector...')}
        onLinkToGoal={() => alert('Opening goal linker...')}
      />
    </div>
  ),
}

export const SxtntThemeOnly: Story = {
  name: 'sxtnt: Theme Only (No Goal Link)',
  parameters: {
    docs: {
      description: {
        story: `
An issue that belongs to a theme but isn't yet linked to a roadmap goal.
        `,
      },
    },
  },
  render: () => (
    <div className="w-80">
      <BelongsToPanel
        themes={[
          { id: 'auth', name: 'Authentication', issueCount: 12, trend: 'stable' },
        ]}
        goals={[]}
        onThemeClick={(id) => console.log('Navigate to theme:', id)}
        onLinkToGoal={() => alert('Opening goal linker...')}
      />
    </div>
  ),
}

export const SxtntMultipleContexts: Story = {
  name: 'sxtnt: Multiple Contexts',
  parameters: {
    docs: {
      description: {
        story: `
An issue that belongs to multiple themes and is linked to multiple goals (cross-cutting concern).
        `,
      },
    },
  },
  render: () => (
    <div className="w-80">
      <BelongsToPanel
        themes={[
          { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
          { id: 'safari', name: 'Safari Compatibility', issueCount: 8, trend: 'stable' },
          { id: 'auth', name: 'Authentication', issueCount: 12, trend: 'down' },
        ]}
        goals={[
          { id: 'v21-perf', name: 'v2.1 Performance', target: 'Q1 2025', progress: 40 },
          { id: 'v22-safari', name: 'v2.2 Safari Fix', target: 'Q2 2025', progress: 15 },
        ]}
        onThemeClick={(id) => console.log('Navigate to theme:', id)}
        onGoalClick={(id) => console.log('Navigate to goal:', id)}
      />
    </div>
  ),
}

export const SxtntEmergingTheme: Story = {
  name: 'sxtnt: Emerging Theme',
  parameters: {
    docs: {
      description: {
        story: `
Shows an issue that's part of a rapidly growing theme pattern.
        `,
      },
    },
  },
  render: () => (
    <div className="w-80 space-y-4">
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-700 dark:bg-emerald-900/20">
        <p className="text-sm font-medium text-emerald-800 dark:text-emerald-200">
          Growing theme detected
        </p>
        <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-300">
          This issue is part of a rapidly emerging pattern
        </p>
      </div>
      <BelongsToPanel
        themes={[
          { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
        ]}
        goals={[]}
        onThemeClick={(id) => console.log('Navigate to theme:', id)}
        onLinkToGoal={() => console.log('Link to goal')}
      />
    </div>
  ),
}

export const SxtntNearingCompletion: Story = {
  name: 'sxtnt: Goal Nearing Completion',
  parameters: {
    docs: {
      description: {
        story: `
Shows an issue linked to a goal that's nearly complete.
        `,
      },
    },
  },
  render: () => (
    <div className="w-80 space-y-4">
      <BelongsToPanel
        themes={[
          { id: 'perf', name: 'Performance', issueCount: 3, trend: 'down' },
        ]}
        goals={[
          { id: 'v21-perf', name: 'v2.1 Performance', target: 'Dec 2024', progress: 92 },
        ]}
        onThemeClick={(id) => console.log('Navigate to theme:', id)}
        onGoalClick={(id) => console.log('Navigate to goal:', id)}
      />
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-700 dark:bg-blue-900/20">
        <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
          Goal nearly complete
        </p>
        <p className="mt-1 text-xs text-blue-700 dark:text-blue-300">
          This issue is one of the last 3 in this goal
        </p>
      </div>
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
        <BelongsToPanel
          themes={sampleThemes}
          goals={sampleGoals}
          onThemeClick={(id) => console.log('Theme:', id)}
          onGoalClick={(id) => console.log('Goal:', id)}
          onLinkToGoal={() => console.log('Link to goal')}
        />
      </div>
    </div>
  ),
}

export const DarkModeEmpty: Story = {
  name: 'Dark Mode: Empty',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark rounded-lg bg-zinc-900 p-6">
      <div className="w-80">
        <BelongsToPanel
          themes={[]}
          goals={[]}
          onAddToTheme={() => console.log('Add')}
          onLinkToGoal={() => console.log('Link')}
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
      <BelongsToCompact themeName="Performance" themeCount={2} goalName="v2.1 Release" />
      <BelongsToCompact themeName="Authentication" goalName="v2.2 Auth" />
      <BelongsToCompact />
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
        <BelongsToPanelSkeleton />
      </div>
      <BelongsToPanelSkeleton compact />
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
Belongs To Panel components are accessible by default:

- Theme and goal items are keyboard navigable buttons
- Trend icons have aria-labels for screen readers
- Progress bars use \`role="progressbar"\` with ARIA attributes
- Loading skeletons use \`aria-busy="true"\` and \`aria-label\`
- Compact variant has comprehensive \`aria-label\`
- Color contrast meets WCAG AA standards
- Empty states communicate clearly without relying on color alone
        `,
      },
    },
  },
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-zinc-700">Accessibility features in Belongs To Panel:</p>
        <ul className="list-inside list-disc text-sm text-zinc-600">
          <li>All interactive elements are keyboard accessible</li>
          <li>Trend directions communicated via icons with aria-labels</li>
          <li>Progress bars have ARIA progressbar role and values</li>
          <li>Empty states have clear, non-visual messaging</li>
          <li>Loading states announce their purpose</li>
          <li>Links and buttons have clear, descriptive text</li>
        </ul>
      </div>
      <div className="w-80">
        <BelongsToPanel
          themes={[
            { id: 'perf', name: 'Performance', issueCount: 28, trend: 'up' },
            { id: 'auth', name: 'Authentication', issueCount: 12, trend: 'stable' },
          ]}
          goals={[
            { id: 'v21', name: 'v2.1 Performance', target: 'Q1 2025', progress: 40 },
          ]}
          onThemeClick={(id) => console.log('Theme:', id)}
          onGoalClick={(id) => console.log('Goal:', id)}
          onLinkToGoal={() => console.log('Link to goal')}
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
Shows how Belongs To Panel fits alongside other sidebar panels in the Issue Detail page layout.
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
          <p className="text-sm text-zinc-500">Overall: HIGH (47 reactions, 12 comments)</p>
        </div>
      </div>

      {/* Related Issues Panel placeholder */}
      <div className="w-80">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Related Issues (3)
          </h3>
          <p className="text-sm text-zinc-500">#189 (87% match), #203 (72% match)...</p>
        </div>
      </div>

      {/* Belongs To Panel */}
      <div className="w-80">
        <BelongsToPanel
          themes={sampleThemes}
          goals={sampleGoals}
          onThemeClick={(id) => console.log('Theme:', id)}
          onGoalClick={(id) => console.log('Goal:', id)}
          onLinkToGoal={() => console.log('Link to goal')}
        />
      </div>
    </div>
  ),
}
