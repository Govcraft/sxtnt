import type { Meta, StoryObj } from '@storybook/react'
import {
  PrioritySignalPanel,
  PrioritySignalCompact,
  PrioritySignalPanelSkeleton,
  type PrioritySignal,
} from '@/src/components/molecules/priority-signal-panel'

const meta: Meta<typeof PrioritySignalPanel> = {
  title: 'Molecules/PrioritySignalPanel',
  component: PrioritySignalPanel,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Priority Signal Panel molecule component for displaying AI-recommended priority with breakdown.

**Design Specs:**
- Per \`wireframes WF-3\` (Issue Detail Page - Priority Signal section)
- Per \`wireframes WF-2\` (Triage View - compact variant)

**Features:**
- Three priority levels: High (red), Medium (yellow), Low (green)
- Overall score out of 100
- Signal breakdown bars with individual scores (0-10)
- AI confidence percentage
- "Why?" explanation trigger
- Priority override dropdown
- Compact variant for triage sidebar
- Loading skeleton states

**Signal Categories (per WF-3):**
- **Freshness**: How recently the issue was created/updated
- **Engagement**: Reactions, comments, interest level
- **Reporter**: Track record of the issue author
- **Theme Impact**: How much the issue contributes to a theme

**Usage:**
\`\`\`tsx
<PrioritySignalPanel
  priority="high"
  score={78}
  signals={[
    { label: 'Freshness', score: 8 },
    { label: 'Engagement', score: 7 },
    { label: 'Reporter', score: 6 },
    { label: 'Theme Impact', score: 9 },
  ]}
  confidence={92}
  onExplainClick={() => console.log('Explain')}
  onOverride={(p) => console.log('Override to:', p)}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    priority: {
      control: 'select',
      options: ['high', 'medium', 'low'],
    },
    score: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
    confidence: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
  },
}

export default meta
type Story = StoryObj<typeof PrioritySignalPanel>

// =============================================================================
// Default Signals Data
// =============================================================================

const defaultSignals: PrioritySignal[] = [
  { label: 'Freshness', score: 8 },
  { label: 'Engagement', score: 7 },
  { label: 'Reporter', score: 6 },
  { label: 'Theme Impact', score: 9 },
]

const lowPrioritySignals: PrioritySignal[] = [
  { label: 'Freshness', score: 3 },
  { label: 'Engagement', score: 2 },
  { label: 'Reporter', score: 4 },
  { label: 'Theme Impact', score: 2 },
]

const mediumPrioritySignals: PrioritySignal[] = [
  { label: 'Freshness', score: 5 },
  { label: 'Engagement', score: 6 },
  { label: 'Reporter', score: 5 },
  { label: 'Theme Impact', score: 5 },
]

// =============================================================================
// Basic Stories
// =============================================================================

export const Default: Story = {
  args: {
    priority: 'high',
    score: 78,
    signals: defaultSignals,
    confidence: 92,
    onExplainClick: () => console.log('Explain clicked'),
    onOverride: (newPriority) => console.log('Override to:', newPriority),
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

export const HighPriority: Story = {
  name: 'Priority: High',
  args: {
    priority: 'high',
    score: 78,
    signals: defaultSignals,
    confidence: 92,
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

export const MediumPriority: Story = {
  name: 'Priority: Medium',
  args: {
    priority: 'medium',
    score: 52,
    signals: mediumPrioritySignals,
    confidence: 78,
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

export const LowPriority: Story = {
  name: 'Priority: Low',
  args: {
    priority: 'low',
    score: 28,
    signals: lowPrioritySignals,
    confidence: 85,
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

// =============================================================================
// All Priority Levels
// =============================================================================

export const AllPriorityLevels: Story = {
  name: 'All Priority Levels',
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="w-96">
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">High Priority</p>
        <PrioritySignalPanel
          priority="high"
          score={78}
          signals={defaultSignals}
          confidence={92}
        />
      </div>
      <div className="w-96">
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Medium Priority</p>
        <PrioritySignalPanel
          priority="medium"
          score={52}
          signals={mediumPrioritySignals}
          confidence={78}
        />
      </div>
      <div className="w-96">
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Low Priority</p>
        <PrioritySignalPanel
          priority="low"
          score={28}
          signals={lowPrioritySignals}
          confidence={85}
        />
      </div>
    </div>
  ),
}

// =============================================================================
// Interactive Features
// =============================================================================

export const WithExplainClick: Story = {
  name: 'With "Why?" Explanation',
  args: {
    priority: 'high',
    score: 78,
    signals: defaultSignals,
    confidence: 92,
    onExplainClick: () => alert('Opening priority explanation modal...'),
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

export const WithOverride: Story = {
  name: 'With Override Dropdown',
  args: {
    priority: 'high',
    score: 78,
    signals: defaultSignals,
    confidence: 92,
    onOverride: (newPriority) => alert(`Priority overridden to: ${newPriority}`),
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

export const FullyInteractive: Story = {
  name: 'Fully Interactive',
  args: {
    priority: 'high',
    score: 78,
    signals: defaultSignals,
    confidence: 92,
    onExplainClick: () => alert('Opening priority explanation modal...'),
    onOverride: (newPriority) => alert(`Priority overridden to: ${newPriority}`),
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

export const NoInteractions: Story = {
  name: 'No Interactions (Read-only)',
  args: {
    priority: 'high',
    score: 78,
    signals: defaultSignals,
    confidence: 92,
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Without Confidence
// =============================================================================

export const WithoutConfidence: Story = {
  name: 'Without AI Confidence',
  args: {
    priority: 'high',
    score: 78,
    signals: defaultSignals,
    onOverride: (newPriority) => console.log('Override to:', newPriority),
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Custom Signal Counts
// =============================================================================

export const FewerSignals: Story = {
  name: 'Fewer Signals (3)',
  args: {
    priority: 'medium',
    score: 55,
    signals: [
      { label: 'Freshness', score: 6 },
      { label: 'Engagement', score: 5 },
      { label: 'Reporter', score: 5 },
    ],
    confidence: 75,
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

export const MoreSignals: Story = {
  name: 'More Signals (6)',
  args: {
    priority: 'high',
    score: 82,
    signals: [
      { label: 'Freshness', score: 9 },
      { label: 'Engagement', score: 8 },
      { label: 'Reporter', score: 7 },
      { label: 'Theme Impact', score: 9 },
      { label: 'Label Relevance', score: 8 },
      { label: 'Complexity', score: 6 },
    ],
    confidence: 88,
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Edge Cases
// =============================================================================

export const ExtremeHighScore: Story = {
  name: 'Edge: Perfect Score (100)',
  args: {
    priority: 'high',
    score: 100,
    signals: [
      { label: 'Freshness', score: 10 },
      { label: 'Engagement', score: 10 },
      { label: 'Reporter', score: 10 },
      { label: 'Theme Impact', score: 10 },
    ],
    confidence: 99,
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

export const ExtremeLowScore: Story = {
  name: 'Edge: Lowest Score (0)',
  args: {
    priority: 'low',
    score: 0,
    signals: [
      { label: 'Freshness', score: 0 },
      { label: 'Engagement', score: 0 },
      { label: 'Reporter', score: 0 },
      { label: 'Theme Impact', score: 0 },
    ],
    confidence: 95,
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

export const MixedSignals: Story = {
  name: 'Edge: Mixed High/Low Signals',
  args: {
    priority: 'medium',
    score: 50,
    signals: [
      { label: 'Freshness', score: 10 },
      { label: 'Engagement', score: 1 },
      { label: 'Reporter', score: 9 },
      { label: 'Theme Impact', score: 2 },
    ],
    confidence: 65,
  },
  render: (args) => (
    <div className="w-96">
      <PrioritySignalPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Compact Variant
// =============================================================================

export const Compact: Story = {
  name: 'Compact Variant',
  render: () => (
    <PrioritySignalCompact
      priority="high"
      score={78}
      onExplainClick={() => alert('Why clicked')}
      onOverride={(p) => alert(`Override to: ${p}`)}
    />
  ),
}

export const CompactHighPriority: Story = {
  name: 'Compact: High Priority',
  render: () => (
    <PrioritySignalCompact
      priority="high"
      score={78}
      onExplainClick={() => console.log('Why clicked')}
      onOverride={(p) => console.log('Override to:', p)}
    />
  ),
}

export const CompactMediumPriority: Story = {
  name: 'Compact: Medium Priority',
  render: () => (
    <PrioritySignalCompact
      priority="medium"
      score={52}
      onExplainClick={() => console.log('Why clicked')}
      onOverride={(p) => console.log('Override to:', p)}
    />
  ),
}

export const CompactLowPriority: Story = {
  name: 'Compact: Low Priority',
  render: () => (
    <PrioritySignalCompact
      priority="low"
      score={28}
      onExplainClick={() => console.log('Why clicked')}
      onOverride={(p) => console.log('Override to:', p)}
    />
  ),
}

export const CompactAllPriorities: Story = {
  name: 'Compact: All Priorities',
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">High</p>
        <PrioritySignalCompact priority="high" score={78} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Medium</p>
        <PrioritySignalCompact priority="medium" score={52} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Low</p>
        <PrioritySignalCompact priority="low" score={28} />
      </div>
    </div>
  ),
}

export const CompactNoInteractions: Story = {
  name: 'Compact: No Interactions',
  render: () => <PrioritySignalCompact priority="high" score={78} />,
}

// =============================================================================
// Loading States
// =============================================================================

export const Loading: Story = {
  name: 'Loading: Panel',
  render: () => (
    <div className="w-96">
      <PrioritySignalPanelSkeleton />
    </div>
  ),
}

export const LoadingFewSignals: Story = {
  name: 'Loading: Panel (3 Signals)',
  render: () => (
    <div className="w-96">
      <PrioritySignalPanelSkeleton signalCount={3} />
    </div>
  ),
}

export const LoadingManySignals: Story = {
  name: 'Loading: Panel (6 Signals)',
  render: () => (
    <div className="w-96">
      <PrioritySignalPanelSkeleton signalCount={6} />
    </div>
  ),
}

export const LoadingCompact: Story = {
  name: 'Loading: Compact',
  render: () => <PrioritySignalPanelSkeleton compact />,
}

export const LoadingAllVariants: Story = {
  name: 'Loading: All Variants',
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Panel (Default)</p>
        <div className="w-96">
          <PrioritySignalPanelSkeleton />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Compact</p>
        <PrioritySignalPanelSkeleton compact />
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
Per wireframes WF-3, the Issue Detail page displays the Priority Signal panel in the left column with:
- Recommended priority level (HIGH/MEDIUM/LOW)
- Score out of 100
- "Why is this High?" link to explain the recommendation
- Signal breakdown bars (Freshness, Engagement, Reporter, Theme Impact)
- AI Confidence percentage
- Override Priority dropdown
        `,
      },
    },
  },
  render: () => (
    <div className="w-96">
      <PrioritySignalPanel
        priority="high"
        score={78}
        signals={[
          { label: 'Freshness', score: 8, description: 'Issue created 2 days ago, recently active' },
          { label: 'Engagement', score: 7, description: '47 reactions, 12 comments' },
          { label: 'Reporter', score: 6, description: '@jsmith: 3 issues, 2 PRs, member since 2023' },
          { label: 'Theme Impact', score: 9, description: 'Part of "Performance" theme (28 issues)' },
        ]}
        confidence={92}
        onExplainClick={() => console.log('Opening priority explanation modal')}
        onOverride={(newPriority) => console.log('Overriding to:', newPriority)}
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
Per wireframes WF-2, the Triage View shows a compact priority indicator:
- Priority: HIGH (78) [Why?] [Override ▾]

This compact variant fits in the issue detail sidebar of the split-pane triage view.
        `,
      },
    },
  },
  render: () => (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        #1234 Auth fails on Safari
      </h3>
      <PrioritySignalCompact
        priority="high"
        score={78}
        onExplainClick={() => console.log('Why clicked')}
        onOverride={(p) => console.log('Override to:', p)}
      />
    </div>
  ),
}

export const SxtntNewIssue: Story = {
  name: 'sxtnt: New Issue (Low Signals)',
  parameters: {
    docs: {
      description: {
        story: `
A newly created issue with minimal engagement and context will have lower signal scores.
        `,
      },
    },
  },
  render: () => (
    <div className="w-96">
      <PrioritySignalPanel
        priority="low"
        score={22}
        signals={[
          { label: 'Freshness', score: 10, description: 'Created just now' },
          { label: 'Engagement', score: 0, description: 'No reactions or comments yet' },
          { label: 'Reporter', score: 3, description: 'New contributor, first issue' },
          { label: 'Theme Impact', score: 1, description: 'Not yet associated with a theme' },
        ]}
        confidence={78}
        onOverride={(p) => console.log('Override to:', p)}
      />
    </div>
  ),
}

export const SxtntEnterpriseIssue: Story = {
  name: 'sxtnt: Enterprise Issue (High Priority)',
  parameters: {
    docs: {
      description: {
        story: `
An issue from an enterprise reporter with high engagement and theme relevance.
        `,
      },
    },
  },
  render: () => (
    <div className="w-96">
      <PrioritySignalPanel
        priority="high"
        score={91}
        signals={[
          { label: 'Freshness', score: 9, description: 'Created 1 day ago, active today' },
          { label: 'Engagement', score: 9, description: '89 reactions, 34 comments' },
          { label: 'Reporter', score: 10, description: '@acme-corp: Enterprise account, 15 issues' },
          { label: 'Theme Impact', score: 8, description: 'Core to "Authentication" theme' },
        ]}
        confidence={96}
        onExplainClick={() => console.log('Why clicked')}
        onOverride={(p) => console.log('Override to:', p)}
      />
    </div>
  ),
}

export const SxtntStaleIssue: Story = {
  name: 'sxtnt: Stale Issue (Low Freshness)',
  parameters: {
    docs: {
      description: {
        story: `
An older issue with declining engagement but high theme relevance.
        `,
      },
    },
  },
  render: () => (
    <div className="w-96">
      <PrioritySignalPanel
        priority="medium"
        score={48}
        signals={[
          { label: 'Freshness', score: 2, description: '45 days since last activity' },
          { label: 'Engagement', score: 5, description: '12 reactions, 5 comments (declining)' },
          { label: 'Reporter', score: 7, description: '@contributor: Active community member' },
          { label: 'Theme Impact', score: 8, description: 'Part of "Documentation" theme' },
        ]}
        confidence={82}
        onOverride={(p) => console.log('Override to:', p)}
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
      <PrioritySignalPanel
        priority="high"
        score={78}
        signals={defaultSignals}
        confidence={92}
        onExplainClick={() => console.log('Why clicked')}
        onOverride={(p) => console.log('Override to:', p)}
      />
    </div>
  ),
}

export const DarkModeAllPriorities: Story = {
  name: 'Dark Mode: All Priorities',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark flex flex-col gap-6 rounded-lg bg-zinc-900 p-6">
      <PrioritySignalPanel
        priority="high"
        score={78}
        signals={defaultSignals}
        confidence={92}
      />
      <PrioritySignalPanel
        priority="medium"
        score={52}
        signals={mediumPrioritySignals}
        confidence={78}
      />
      <PrioritySignalPanel
        priority="low"
        score={28}
        signals={lowPrioritySignals}
        confidence={85}
      />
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
      <PrioritySignalCompact priority="high" score={78} />
      <PrioritySignalCompact priority="medium" score={52} />
      <PrioritySignalCompact priority="low" score={28} />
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
Priority Signal Panel components are accessible by default:

- Signal bars use \`role="progressbar"\` with \`aria-valuenow\`, \`aria-valuemin\`, and \`aria-valuemax\`
- Each signal bar has an \`aria-label\` describing the metric and score
- Loading skeletons use \`aria-busy="true"\` and \`aria-label\`
- Priority badge colors are supplemented with text labels
- Interactive elements (dropdown, buttons) are keyboard accessible
- Color contrast meets WCAG AA standards
        `,
      },
    },
  },
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-zinc-700">
          Accessibility features in Priority Signal Panel:
        </p>
        <ul className="list-inside list-disc text-sm text-zinc-600">
          <li>Progress bars have proper ARIA attributes for screen readers</li>
          <li>Priority levels are communicated via text, not color alone</li>
          <li>All interactive elements are keyboard navigable</li>
          <li>Loading states announce their purpose</li>
        </ul>
      </div>
      <div className="w-96">
        <PrioritySignalPanel
          priority="high"
          score={78}
          signals={defaultSignals}
          confidence={92}
          onExplainClick={() => console.log('Explain')}
          onOverride={(p) => console.log('Override:', p)}
        />
      </div>
    </div>
  ),
}
