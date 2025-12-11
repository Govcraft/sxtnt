import type { Meta, StoryObj } from '@storybook/react'
import {
  DemandSignalPanel,
  DemandSignalCompact,
  DemandSignalPanelSkeleton,
  calculateDemandLevel,
} from '@/src/components/molecules/demand-signal-panel'

const meta: Meta<typeof DemandSignalPanel> = {
  title: 'Molecules/DemandSignalPanel',
  component: DemandSignalPanel,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Demand Signal Panel molecule component for displaying engagement metrics and demand level.

**Design Specs:**
- Per \`screen-mockups-sxtnt.md\` §3.1 (Issue Detail Page - Demand Signal section)

**Features:**
- Three demand levels: High (red), Medium (yellow), Low (green)
- Engagement breakdown: reactions, comments, enterprise status, mentions
- "Why?" explanation trigger
- Compact variant for triage sidebar
- Loading skeleton states
- Utility function to calculate demand level from signals

**Signal Categories (per screen-mockups):**
- **Reactions**: Thumbs up, hearts, and other emoji reactions (👍)
- **Comments**: Number of discussion comments (💬)
- **Enterprise**: Whether the reporter is from an enterprise account (✓)
- **Mentions**: Cross-references from other issues

**Usage:**
\`\`\`tsx
<DemandSignalPanel
  level="high"
  reactions={47}
  comments={12}
  isEnterprise={true}
  mentions={3}
  onExplainClick={() => console.log('Explain')}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    level: {
      control: 'select',
      options: ['high', 'medium', 'low'],
    },
    reactions: {
      control: { type: 'range', min: 0, max: 200, step: 1 },
    },
    comments: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
    isEnterprise: {
      control: 'boolean',
    },
    mentions: {
      control: { type: 'range', min: 0, max: 20, step: 1 },
    },
  },
}

export default meta
type Story = StoryObj<typeof DemandSignalPanel>

// =============================================================================
// Basic Stories
// =============================================================================

export const Default: Story = {
  args: {
    level: 'high',
    reactions: 47,
    comments: 12,
    isEnterprise: true,
    mentions: 3,
    onExplainClick: () => console.log('Explain clicked'),
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

export const HighDemand: Story = {
  name: 'Demand: High',
  args: {
    level: 'high',
    reactions: 47,
    comments: 12,
    isEnterprise: true,
    mentions: 3,
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

export const MediumDemand: Story = {
  name: 'Demand: Medium',
  args: {
    level: 'medium',
    reactions: 15,
    comments: 6,
    isEnterprise: false,
    mentions: 2,
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

export const LowDemand: Story = {
  name: 'Demand: Low',
  args: {
    level: 'low',
    reactions: 3,
    comments: 1,
    isEnterprise: false,
    mentions: 0,
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

// =============================================================================
// All Demand Levels
// =============================================================================

export const AllDemandLevels: Story = {
  name: 'All Demand Levels',
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="w-72">
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">High Demand</p>
        <DemandSignalPanel
          level="high"
          reactions={47}
          comments={12}
          isEnterprise={true}
          mentions={3}
        />
      </div>
      <div className="w-72">
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Medium Demand</p>
        <DemandSignalPanel
          level="medium"
          reactions={15}
          comments={6}
          isEnterprise={false}
          mentions={2}
        />
      </div>
      <div className="w-72">
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Low Demand</p>
        <DemandSignalPanel
          level="low"
          reactions={3}
          comments={1}
          isEnterprise={false}
          mentions={0}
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
    level: 'high',
    reactions: 47,
    comments: 12,
    isEnterprise: true,
    mentions: 3,
    onExplainClick: () => alert('Opening demand explanation modal...'),
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

export const NoInteractions: Story = {
  name: 'No Interactions (Read-only)',
  args: {
    level: 'high',
    reactions: 47,
    comments: 12,
    isEnterprise: true,
    mentions: 3,
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Enterprise Status
// =============================================================================

export const EnterpriseCustomer: Story = {
  name: 'Enterprise: Yes',
  args: {
    level: 'high',
    reactions: 89,
    comments: 34,
    isEnterprise: true,
    mentions: 5,
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

export const NonEnterpriseCustomer: Story = {
  name: 'Enterprise: No',
  args: {
    level: 'medium',
    reactions: 15,
    comments: 6,
    isEnterprise: false,
    mentions: 2,
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Edge Cases
// =============================================================================

export const HighReactions: Story = {
  name: 'Edge: Very High Reactions',
  args: {
    level: 'high',
    reactions: 1234,
    comments: 89,
    isEnterprise: true,
    mentions: 12,
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

export const ZeroEngagement: Story = {
  name: 'Edge: Zero Engagement',
  args: {
    level: 'low',
    reactions: 0,
    comments: 0,
    isEnterprise: false,
    mentions: 0,
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

export const SingleMention: Story = {
  name: 'Edge: Single Mention',
  args: {
    level: 'low',
    reactions: 2,
    comments: 1,
    isEnterprise: false,
    mentions: 1,
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

export const EnterpriseOnlyHigh: Story = {
  name: 'Edge: Enterprise Makes High',
  parameters: {
    docs: {
      description: {
        story:
          'Enterprise issues are automatically considered high demand, even with low engagement.',
      },
    },
  },
  args: {
    level: 'high',
    reactions: 1,
    comments: 0,
    isEnterprise: true,
    mentions: 0,
  },
  render: (args) => (
    <div className="w-72">
      <DemandSignalPanel {...args} />
    </div>
  ),
}

// =============================================================================
// Compact Variant
// =============================================================================

export const Compact: Story = {
  name: 'Compact Variant',
  render: () => (
    <DemandSignalCompact
      level="high"
      reactions={47}
      comments={12}
      isEnterprise={true}
      onClick={() => alert('Clicked!')}
    />
  ),
}

export const CompactHighDemand: Story = {
  name: 'Compact: High Demand',
  render: () => (
    <DemandSignalCompact level="high" reactions={47} comments={12} isEnterprise={true} />
  ),
}

export const CompactMediumDemand: Story = {
  name: 'Compact: Medium Demand',
  render: () => (
    <DemandSignalCompact level="medium" reactions={15} comments={6} isEnterprise={false} />
  ),
}

export const CompactLowDemand: Story = {
  name: 'Compact: Low Demand',
  render: () => (
    <DemandSignalCompact level="low" reactions={3} comments={1} isEnterprise={false} />
  ),
}

export const CompactAllLevels: Story = {
  name: 'Compact: All Levels',
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">High</p>
        <DemandSignalCompact level="high" reactions={47} comments={12} isEnterprise={true} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Medium</p>
        <DemandSignalCompact level="medium" reactions={15} comments={6} isEnterprise={false} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Low</p>
        <DemandSignalCompact level="low" reactions={3} comments={1} isEnterprise={false} />
      </div>
    </div>
  ),
}

export const CompactNoEnterprise: Story = {
  name: 'Compact: Without Enterprise Badge',
  render: () => (
    <DemandSignalCompact level="high" reactions={47} comments={12} isEnterprise={false} />
  ),
}

export const CompactNoInteraction: Story = {
  name: 'Compact: No Click Handler',
  render: () => <DemandSignalCompact level="high" reactions={47} comments={12} />,
}

// =============================================================================
// Loading States
// =============================================================================

export const Loading: Story = {
  name: 'Loading: Panel',
  render: () => (
    <div className="w-72">
      <DemandSignalPanelSkeleton />
    </div>
  ),
}

export const LoadingCompact: Story = {
  name: 'Loading: Compact',
  render: () => <DemandSignalPanelSkeleton compact />,
}

export const LoadingAllVariants: Story = {
  name: 'Loading: All Variants',
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Panel (Default)</p>
        <div className="w-72">
          <DemandSignalPanelSkeleton />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Compact</p>
        <DemandSignalPanelSkeleton compact />
      </div>
    </div>
  ),
}

// =============================================================================
// Calculate Demand Level Utility
// =============================================================================

export const CalculateDemandLevelDemo: Story = {
  name: 'Utility: calculateDemandLevel',
  parameters: {
    docs: {
      description: {
        story: `
The \`calculateDemandLevel\` utility function determines demand level based on engagement signals.

**Thresholds:**
- **HIGH**: Enterprise OR (reactions >= 30 AND comments >= 10) OR mentions >= 5
- **MEDIUM**: reactions >= 10 OR comments >= 5 OR mentions >= 2
- **LOW**: Default for lower engagement

\`\`\`tsx
import { calculateDemandLevel } from '@/src/components/molecules/demand-signal-panel'

const level = calculateDemandLevel({
  reactions: 47,
  comments: 12,
  isEnterprise: true,
  mentions: 3,
})
// Returns: 'high'
\`\`\`
        `,
      },
    },
  },
  render: () => {
    const examples = [
      { reactions: 47, comments: 12, isEnterprise: true, mentions: 3 },
      { reactions: 50, comments: 20, isEnterprise: false, mentions: 2 },
      { reactions: 15, comments: 6, isEnterprise: false, mentions: 2 },
      { reactions: 3, comments: 1, isEnterprise: false, mentions: 0 },
      { reactions: 1, comments: 0, isEnterprise: true, mentions: 0 },
      { reactions: 0, comments: 0, isEnterprise: false, mentions: 6 },
    ]

    return (
      <div className="space-y-4">
        <p className="text-sm text-zinc-600">
          Examples of how <code>calculateDemandLevel</code> determines demand level:
        </p>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 text-left">
              <th className="pb-2">Reactions</th>
              <th className="pb-2">Comments</th>
              <th className="pb-2">Enterprise</th>
              <th className="pb-2">Mentions</th>
              <th className="pb-2">Result</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {examples.map((signals, i) => {
              const level = calculateDemandLevel(signals)
              return (
                <tr key={i} className="border-b border-zinc-100">
                  <td className="py-2">{signals.reactions}</td>
                  <td className="py-2">{signals.comments}</td>
                  <td className="py-2">{signals.isEnterprise ? 'Yes' : 'No'}</td>
                  <td className="py-2">{signals.mentions}</td>
                  <td className="py-2">
                    <span
                      className={
                        level === 'high'
                          ? 'text-red-600'
                          : level === 'medium'
                            ? 'text-yellow-600'
                            : 'text-green-600'
                      }
                    >
                      {level.toUpperCase()}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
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
Per screen-mockups-sxtnt.md §3.1, the Issue Detail page displays the Demand Signal panel in the right sidebar with:
- Overall demand level (HIGH/MEDIUM/LOW) with fire icon for high
- Reactions count with 👍 emoji
- Comments count with 💬 emoji
- Enterprise status with ✓ indicator
- Mentions showing cross-referenced issues
- "Why HIGH?" link to explain the demand calculation
        `,
      },
    },
  },
  render: () => (
    <div className="w-72">
      <DemandSignalPanel
        level="high"
        reactions={47}
        comments={12}
        isEnterprise={true}
        mentions={3}
        onExplainClick={() => console.log('Opening demand explanation modal')}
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
The compact variant fits in the triage view issue list, showing demand signal inline:
- Demand: HIGH 🔥 (47 👍 12 💬) [Enterprise]
        `,
      },
    },
  },
  render: () => (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        #1234 Auth fails on Safari
      </h3>
      <DemandSignalCompact
        level="high"
        reactions={47}
        comments={12}
        isEnterprise={true}
        onClick={() => console.log('Showing demand details')}
      />
    </div>
  ),
}

export const SxtntNewIssue: Story = {
  name: 'sxtnt: New Issue (Low Demand)',
  parameters: {
    docs: {
      description: {
        story: 'A newly created issue with minimal engagement will show low demand.',
      },
    },
  },
  render: () => (
    <div className="w-72">
      <DemandSignalPanel
        level="low"
        reactions={0}
        comments={0}
        isEnterprise={false}
        mentions={0}
        onExplainClick={() => console.log('Explain')}
      />
    </div>
  ),
}

export const SxtntViralIssue: Story = {
  name: 'sxtnt: Viral Issue (Very High)',
  parameters: {
    docs: {
      description: {
        story: 'A viral issue that gained significant community traction.',
      },
    },
  },
  render: () => (
    <div className="w-72">
      <DemandSignalPanel
        level="high"
        reactions={1247}
        comments={203}
        isEnterprise={false}
        mentions={15}
        onExplainClick={() => console.log('Explain')}
      />
    </div>
  ),
}

export const SxtntEnterpriseEscalation: Story = {
  name: 'sxtnt: Enterprise Escalation',
  parameters: {
    docs: {
      description: {
        story:
          'An enterprise customer issue - automatically high priority even without broad community engagement.',
      },
    },
  },
  render: () => (
    <div className="w-72">
      <DemandSignalPanel
        level="high"
        reactions={3}
        comments={2}
        isEnterprise={true}
        mentions={0}
        onExplainClick={() => console.log('Explain')}
      />
    </div>
  ),
}

export const SxtntCommunityDiscussion: Story = {
  name: 'sxtnt: Community Discussion',
  parameters: {
    docs: {
      description: {
        story: 'A community-driven discussion with moderate engagement.',
      },
    },
  },
  render: () => (
    <div className="w-72">
      <DemandSignalPanel
        level="medium"
        reactions={18}
        comments={9}
        isEnterprise={false}
        mentions={2}
        onExplainClick={() => console.log('Explain')}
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
      <div className="w-72">
        <DemandSignalPanel
          level="high"
          reactions={47}
          comments={12}
          isEnterprise={true}
          mentions={3}
          onExplainClick={() => console.log('Explain')}
        />
      </div>
    </div>
  ),
}

export const DarkModeAllLevels: Story = {
  name: 'Dark Mode: All Levels',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark flex flex-col gap-6 rounded-lg bg-zinc-900 p-6">
      <div className="w-72">
        <DemandSignalPanel
          level="high"
          reactions={47}
          comments={12}
          isEnterprise={true}
          mentions={3}
        />
      </div>
      <div className="w-72">
        <DemandSignalPanel
          level="medium"
          reactions={15}
          comments={6}
          isEnterprise={false}
          mentions={2}
        />
      </div>
      <div className="w-72">
        <DemandSignalPanel
          level="low"
          reactions={3}
          comments={1}
          isEnterprise={false}
          mentions={0}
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
      <DemandSignalCompact level="high" reactions={47} comments={12} isEnterprise={true} />
      <DemandSignalCompact level="medium" reactions={15} comments={6} isEnterprise={false} />
      <DemandSignalCompact level="low" reactions={3} comments={1} isEnterprise={false} />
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
Demand Signal Panel components are accessible by default:

- Signal icons have \`aria-hidden="true"\` since labels provide context
- Emojis have \`aria-label\` for screen reader users
- Loading skeletons use \`aria-busy="true"\` and \`aria-label\`
- Demand level colors are supplemented with text labels
- Interactive compact variant has comprehensive \`aria-label\`
- Color contrast meets WCAG AA standards
        `,
      },
    },
  },
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-zinc-700">
          Accessibility features in Demand Signal Panel:
        </p>
        <ul className="list-inside list-disc text-sm text-zinc-600">
          <li>Icons are decorative with aria-hidden</li>
          <li>Emojis have aria-labels for screen readers</li>
          <li>Demand levels are communicated via text, not color alone</li>
          <li>Interactive elements are keyboard navigable</li>
          <li>Loading states announce their purpose</li>
        </ul>
      </div>
      <div className="w-72">
        <DemandSignalPanel
          level="high"
          reactions={47}
          comments={12}
          isEnterprise={true}
          mentions={3}
          onExplainClick={() => console.log('Explain')}
        />
      </div>
    </div>
  ),
}

// =============================================================================
// Side by Side Comparison with Priority Signal
// =============================================================================

export const SideBySideWithPriority: Story = {
  name: 'Layout: Side by Side Panels',
  parameters: {
    docs: {
      description: {
        story: `
Shows how Demand Signal Panel fits alongside other sidebar panels in the Issue Detail page layout.
        `,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-zinc-500">
        These panels would appear stacked in the Issue Detail sidebar (per screen-mockups §3.1)
      </p>
      <div className="w-72">
        <DemandSignalPanel
          level="high"
          reactions={47}
          comments={12}
          isEnterprise={true}
          mentions={3}
          onExplainClick={() => console.log('Explain demand')}
        />
      </div>
      <div className="w-72">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Related Issues
          </h3>
          <p className="text-sm text-zinc-500">
            (Related Issues Panel would go here - see gap analysis)
          </p>
        </div>
      </div>
      <div className="w-72">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Belongs To
          </h3>
          <p className="text-sm text-zinc-500">
            (Belongs To Panel would go here - see gap analysis)
          </p>
        </div>
      </div>
    </div>
  ),
}
