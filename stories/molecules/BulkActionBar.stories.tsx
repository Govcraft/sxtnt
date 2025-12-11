import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import {
  BulkActionBar,
  BulkActionBarSkeleton,
  BulkActionBarCompact,
  type BulkActionLabel,
  type BulkActionAssignee,
  type BulkActionGoal,
} from '@/src/components/molecules/bulk-action-bar'

// =============================================================================
// Sample Data
// =============================================================================

const sampleLabels: BulkActionLabel[] = [
  { id: 'bug', name: 'bug', color: '#d73a4a' },
  { id: 'enhancement', name: 'enhancement', color: '#a2eeef' },
  { id: 'documentation', name: 'documentation', color: '#0075ca' },
  { id: 'good-first-issue', name: 'good first issue', color: '#7057ff' },
  { id: 'help-wanted', name: 'help wanted', color: '#008672' },
  { id: 'priority-high', name: 'priority: high', color: '#b60205' },
  { id: 'priority-medium', name: 'priority: medium', color: '#fbca04' },
  { id: 'priority-low', name: 'priority: low', color: '#0e8a16' },
]

const sampleAssignees: BulkActionAssignee[] = [
  { username: 'octocat', name: 'The Octocat', avatarUrl: 'https://github.com/octocat.png' },
  { username: 'defunkt', name: 'Chris Wanstrath', avatarUrl: 'https://github.com/defunkt.png' },
  { username: 'mojombo', name: 'Tom Preston-Werner', avatarUrl: 'https://github.com/mojombo.png' },
  { username: 'pjhyett', name: 'PJ Hyett', avatarUrl: 'https://github.com/pjhyett.png' },
]

const sampleGoals: BulkActionGoal[] = [
  { id: 'v2.0', name: 'Version 2.0 Release', targetRelease: 'Q1 2025' },
  { id: 'v2.1', name: 'Version 2.1 Performance', targetRelease: 'Q2 2025' },
  { id: 'security', name: 'Security Hardening', targetRelease: 'Q1 2025' },
  { id: 'docs', name: 'Documentation Overhaul' },
]

// =============================================================================
// Meta
// =============================================================================

const meta: Meta<typeof BulkActionBar> = {
  title: 'Molecules/BulkActionBar',
  component: BulkActionBar,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Bulk Action Bar molecule component for multi-select operations.

**Design Specs:**
- Per \`wireframes WF-12\` - Multi-select operations on issue lists

**Features:**
- Appears when items are selected in any list view
- Provides actions: Label, Assign, Link to Goal, Merge Duplicates, Close
- Clear selection with Esc key support
- Shows selection count
- Animate-in on appearance
- Dark mode support
- Compact variant for narrow contexts

**Actions Available:**
| Action | Behavior |
|--------|----------|
| Label | Apply same label(s) to all selected |
| Assign | Assign same person to all selected |
| Link to Goal | Link all selected to chosen goal |
| Merge Duplicates | Open merge modal, select canonical (requires 2+) |
| Close | Close all selected with chosen reason |
| Clear Selection | Deselect all, hide action bar (Esc) |

**Usage:**
\`\`\`tsx
<BulkActionBar
  selectedCount={4}
  selectedIds={['1', '2', '3', '4']}
  availableLabels={labels}
  availableAssignees={assignees}
  availableGoals={goals}
  onLabel={(labelId) => applyLabel(labelId)}
  onAssign={(username) => assignIssues(username)}
  onLinkToGoal={(goalId) => linkToGoal(goalId)}
  onMergeDuplicates={() => openMergeModal()}
  onClose={() => closeIssues()}
  onClearSelection={() => clearSelection()}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    selectedCount: {
      control: { type: 'number', min: 0, max: 100 },
      description: 'Number of selected items',
    },
    allowMerge: {
      control: 'boolean',
      description: 'Whether merge duplicates action is available',
    },
    allowClose: {
      control: 'boolean',
      description: 'Whether close action is available',
    },
    loading: {
      control: 'boolean',
      description: 'Whether the bar is in a loading state',
    },
  },
  decorators: [
    (Story) => (
      <div className="min-w-[600px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof BulkActionBar>

// =============================================================================
// Basic Examples
// =============================================================================

export const Default: Story = {
  args: {
    selectedCount: 4,
    selectedIds: ['1', '2', '3', '4'],
    availableLabels: sampleLabels,
    availableAssignees: sampleAssignees,
    availableGoals: sampleGoals,
    onLabel: (labelId) => console.log('Label:', labelId),
    onAssign: (username) => console.log('Assign:', username),
    onLinkToGoal: (goalId) => console.log('Link to goal:', goalId),
    onMergeDuplicates: () => console.log('Merge duplicates'),
    onClose: () => console.log('Close'),
    onClearSelection: () => console.log('Clear selection'),
  },
}

export const SingleSelection: Story = {
  name: 'Single Selection (No Merge)',
  args: {
    selectedCount: 1,
    selectedIds: ['1'],
    availableLabels: sampleLabels,
    availableAssignees: sampleAssignees,
    availableGoals: sampleGoals,
    onLabel: (labelId) => console.log('Label:', labelId),
    onAssign: (username) => console.log('Assign:', username),
    onLinkToGoal: (goalId) => console.log('Link to goal:', goalId),
    onMergeDuplicates: () => console.log('Merge duplicates'),
    onClose: () => console.log('Close'),
    onClearSelection: () => console.log('Clear selection'),
  },
  parameters: {
    docs: {
      description: {
        story: 'When only 1 item is selected, the Merge Duplicates action is hidden.',
      },
    },
  },
}

export const ManySelected: Story = {
  name: 'Many Selected',
  args: {
    selectedCount: 47,
    selectedIds: Array.from({ length: 47 }, (_, i) => String(i + 1)),
    availableLabels: sampleLabels,
    availableAssignees: sampleAssignees,
    availableGoals: sampleGoals,
    onLabel: (labelId) => console.log('Label:', labelId),
    onAssign: (username) => console.log('Assign:', username),
    onLinkToGoal: (goalId) => console.log('Link to goal:', goalId),
    onMergeDuplicates: () => console.log('Merge duplicates'),
    onClose: () => console.log('Close'),
    onClearSelection: () => console.log('Clear selection'),
  },
}

// =============================================================================
// Action Variations
// =============================================================================

export const LabelOnly: Story = {
  name: 'Actions: Label Only',
  args: {
    selectedCount: 3,
    selectedIds: ['1', '2', '3'],
    availableLabels: sampleLabels,
    onLabel: (labelId) => console.log('Label:', labelId),
    onClearSelection: () => console.log('Clear selection'),
    allowMerge: false,
    allowClose: false,
  },
}

export const AssignOnly: Story = {
  name: 'Actions: Assign Only',
  args: {
    selectedCount: 3,
    selectedIds: ['1', '2', '3'],
    availableAssignees: sampleAssignees,
    onAssign: (username) => console.log('Assign:', username),
    onClearSelection: () => console.log('Clear selection'),
    allowMerge: false,
    allowClose: false,
  },
}

export const GoalsOnly: Story = {
  name: 'Actions: Link to Goal Only',
  args: {
    selectedCount: 3,
    selectedIds: ['1', '2', '3'],
    availableGoals: sampleGoals,
    onLinkToGoal: (goalId) => console.log('Link to goal:', goalId),
    onClearSelection: () => console.log('Clear selection'),
    allowMerge: false,
    allowClose: false,
  },
}

export const MergeAndClose: Story = {
  name: 'Actions: Merge + Close',
  args: {
    selectedCount: 3,
    selectedIds: ['1', '2', '3'],
    onMergeDuplicates: () => console.log('Merge duplicates'),
    onClose: () => console.log('Close'),
    onClearSelection: () => console.log('Clear selection'),
  },
}

export const NoDropdownActions: Story = {
  name: 'Actions: No Dropdown Actions',
  args: {
    selectedCount: 5,
    selectedIds: ['1', '2', '3', '4', '5'],
    onMergeDuplicates: () => console.log('Merge duplicates'),
    onClose: () => console.log('Close'),
    onClearSelection: () => console.log('Clear selection'),
  },
  parameters: {
    docs: {
      description: {
        story: 'When no dropdown data is provided, only Merge Duplicates and Close buttons are shown.',
      },
    },
  },
}

export const ClearSelectionOnly: Story = {
  name: 'Actions: Clear Selection Only',
  args: {
    selectedCount: 2,
    selectedIds: ['1', '2'],
    onClearSelection: () => console.log('Clear selection'),
    allowMerge: false,
    allowClose: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Minimum viable bar with only selection count and clear action.',
      },
    },
  },
}

// =============================================================================
// States
// =============================================================================

export const Loading: Story = {
  name: 'State: Loading',
  args: {
    selectedCount: 4,
    selectedIds: ['1', '2', '3', '4'],
    availableLabels: sampleLabels,
    availableAssignees: sampleAssignees,
    availableGoals: sampleGoals,
    loading: true,
    onLabel: (labelId) => console.log('Label:', labelId),
    onAssign: (username) => console.log('Assign:', username),
    onLinkToGoal: (goalId) => console.log('Link to goal:', goalId),
    onMergeDuplicates: () => console.log('Merge duplicates'),
    onClose: () => console.log('Close'),
    onClearSelection: () => console.log('Clear selection'),
  },
  parameters: {
    docs: {
      description: {
        story: 'When loading, all action buttons are disabled.',
      },
    },
  },
}

export const NoSelection: Story = {
  name: 'State: No Selection (Hidden)',
  args: {
    selectedCount: 0,
    selectedIds: [],
    availableLabels: sampleLabels,
    availableAssignees: sampleAssignees,
    availableGoals: sampleGoals,
    onLabel: (labelId) => console.log('Label:', labelId),
    onAssign: (username) => console.log('Assign:', username),
    onLinkToGoal: (goalId) => console.log('Link to goal:', goalId),
    onMergeDuplicates: () => console.log('Merge duplicates'),
    onClose: () => console.log('Close'),
    onClearSelection: () => console.log('Clear selection'),
  },
  parameters: {
    docs: {
      description: {
        story: 'When no items are selected, the bar is not rendered.',
      },
    },
  },
  render: (args) => (
    <div className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-zinc-500 dark:border-zinc-600 dark:text-zinc-400">
      <p className="text-sm">Bar is hidden when selectedCount is 0</p>
      <BulkActionBar {...args} />
    </div>
  ),
}

// =============================================================================
// Interactive Example
// =============================================================================

function InteractiveBulkActionBar() {
  const [selectedIds, setSelectedIds] = React.useState<string[]>(['1', '3', '5'])
  const [lastAction, setLastAction] = React.useState<string>('')

  const handleClearSelection = () => {
    setSelectedIds([])
    setLastAction('Cleared selection')
  }

  const handleLabel = (labelId: string) => {
    const label = sampleLabels.find((l) => l.id === labelId)
    setLastAction(`Applied label "${label?.name}" to ${selectedIds.length} issues`)
  }

  const handleAssign = (username: string) => {
    setLastAction(`Assigned @${username} to ${selectedIds.length} issues`)
  }

  const handleLinkToGoal = (goalId: string) => {
    const goal = sampleGoals.find((g) => g.id === goalId)
    setLastAction(`Linked ${selectedIds.length} issues to "${goal?.name}"`)
  }

  const handleMergeDuplicates = () => {
    setLastAction(`Opening merge modal for ${selectedIds.length} issues...`)
  }

  const handleClose = () => {
    setLastAction(`Closed ${selectedIds.length} issues`)
    setSelectedIds([])
  }

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  const issues = [
    { id: '1', title: 'Auth fails on Safari browsers' },
    { id: '2', title: 'Memory leak in v2.8 release' },
    { id: '3', title: 'Feature: dark mode support' },
    { id: '4', title: 'Docs: improve API examples' },
    { id: '5', title: 'Performance regression in search' },
    { id: '6', title: 'Mobile layout issues on iOS' },
  ]

  return (
    <div className="space-y-4">
      {/* Issue list */}
      <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-4 py-2 dark:border-zinc-700">
          <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Issues ({issues.length})
          </span>
        </div>
        <div className="divide-y divide-zinc-200 dark:divide-zinc-700">
          {issues.map((issue) => (
            <label
              key={issue.id}
              className="flex cursor-pointer items-center gap-3 px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800"
            >
              <input
                type="checkbox"
                checked={selectedIds.includes(issue.id)}
                onChange={() => toggleSelection(issue.id)}
                className="size-4 rounded border-zinc-300 text-blue-500 focus:ring-2 focus:ring-blue-500 dark:border-zinc-600"
              />
              <span className="text-sm text-zinc-500 dark:text-zinc-400">#{issue.id}</span>
              <span className="text-sm text-zinc-900 dark:text-zinc-100">{issue.title}</span>
            </label>
          ))}
        </div>

        {/* Bulk action bar */}
        <BulkActionBar
          selectedCount={selectedIds.length}
          selectedIds={selectedIds}
          availableLabels={sampleLabels}
          availableAssignees={sampleAssignees}
          availableGoals={sampleGoals}
          onLabel={handleLabel}
          onAssign={handleAssign}
          onLinkToGoal={handleLinkToGoal}
          onMergeDuplicates={handleMergeDuplicates}
          onClose={handleClose}
          onClearSelection={handleClearSelection}
        />
      </div>

      {/* Last action feedback */}
      {lastAction && (
        <div className="rounded-lg bg-blue-50 px-4 py-2 text-sm text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">
          {lastAction}
        </div>
      )}

      <p className="text-xs text-zinc-500 dark:text-zinc-400">
        Tip: Press Esc to clear selection
      </p>
    </div>
  )
}

export const Interactive: Story = {
  name: 'Interactive Example',
  render: () => <InteractiveBulkActionBar />,
  parameters: {
    docs: {
      description: {
        story: 'A fully interactive example showing the BulkActionBar in context with a list of issues. Select items to see the bar appear, and try the actions.',
      },
    },
  },
}

// =============================================================================
// Compact Variant
// =============================================================================

export const Compact: Story = {
  name: 'Compact Variant',
  render: () => (
    <div className="w-80 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      <div className="p-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Sidebar content here...
        </p>
      </div>
      <BulkActionBarCompact
        selectedCount={3}
        onClearSelection={() => console.log('Clear')}
        onOpenActions={() => console.log('Open actions modal')}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'A compact variant for narrow contexts like sidebars. Opens a modal for full actions.',
      },
    },
  },
}

export const CompactNoActions: Story = {
  name: 'Compact: No Actions Button',
  render: () => (
    <div className="w-80 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      <div className="p-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Read-only selection display
        </p>
      </div>
      <BulkActionBarCompact
        selectedCount={5}
        onClearSelection={() => console.log('Clear')}
      />
    </div>
  ),
}

// =============================================================================
// Loading Skeleton
// =============================================================================

export const Skeleton: Story = {
  name: 'Loading: Skeleton',
  render: () => <BulkActionBarSkeleton />,
}

export const SkeletonFewActions: Story = {
  name: 'Loading: Skeleton (Few Actions)',
  render: () => <BulkActionBarSkeleton actionCount={2} />,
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
    <div className="dark">
      <BulkActionBar
        selectedCount={4}
        selectedIds={['1', '2', '3', '4']}
        availableLabels={sampleLabels}
        availableAssignees={sampleAssignees}
        availableGoals={sampleGoals}
        onLabel={(labelId) => console.log('Label:', labelId)}
        onAssign={(username) => console.log('Assign:', username)}
        onLinkToGoal={(goalId) => console.log('Link to goal:', goalId)}
        onMergeDuplicates={() => console.log('Merge duplicates')}
        onClose={() => console.log('Close')}
        onClearSelection={() => console.log('Clear selection')}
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
    <div className="dark w-80 rounded-lg border border-zinc-700 bg-zinc-900">
      <div className="p-4">
        <p className="text-sm text-zinc-400">Sidebar content here...</p>
      </div>
      <BulkActionBarCompact
        selectedCount={3}
        onClearSelection={() => console.log('Clear')}
        onOpenActions={() => console.log('Open actions modal')}
      />
    </div>
  ),
}

export const DarkModeSkeleton: Story = {
  name: 'Dark Mode: Skeleton',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark">
      <BulkActionBarSkeleton />
    </div>
  ),
}

// =============================================================================
// Real World sxtnt Scenarios
// =============================================================================

export const SxtntTriageQueue: Story = {
  name: 'sxtnt: Triage Queue',
  parameters: {
    docs: {
      description: {
        story: 'BulkActionBar as it appears in the Triage Queue view, allowing users to quickly process multiple issues.',
      },
    },
  },
  render: () => {
    const triageLabels: BulkActionLabel[] = [
      { id: 'triage/confirmed', name: 'triage/confirmed', color: '#0e8a16' },
      { id: 'triage/needs-info', name: 'triage/needs-info', color: '#fbca04' },
      { id: 'triage/duplicate', name: 'triage/duplicate', color: '#cccccc' },
      { id: 'triage/wontfix', name: "triage/won't fix", color: '#ffffff' },
    ]

    return (
      <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
            Triage Queue
          </h2>
        </div>
        <div className="h-64 bg-zinc-50 dark:bg-zinc-800/50">
          <p className="p-4 text-center text-sm text-zinc-500">
            [Issue list would appear here]
          </p>
        </div>
        <BulkActionBar
          selectedCount={7}
          selectedIds={['101', '102', '103', '104', '105', '106', '107']}
          availableLabels={triageLabels}
          availableAssignees={sampleAssignees.slice(0, 2)}
          availableGoals={sampleGoals.slice(0, 2)}
          onLabel={(labelId) => console.log('Triage label:', labelId)}
          onAssign={(username) => console.log('Assign to:', username)}
          onLinkToGoal={(goalId) => console.log('Link to goal:', goalId)}
          onMergeDuplicates={() => console.log('Open duplicate merge wizard')}
          onClose={() => console.log('Close selected issues')}
          onClearSelection={() => console.log('Clear selection')}
        />
      </div>
    )
  },
}

export const SxtntThemeDetail: Story = {
  name: 'sxtnt: Theme Detail Issues',
  parameters: {
    docs: {
      description: {
        story: 'BulkActionBar in the Theme Detail page, allowing bulk operations on issues within a theme.',
      },
    },
  },
  render: () => (
    <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
            Performance Issues
          </h2>
          <span className="text-sm text-zinc-500">23 issues</span>
        </div>
      </div>
      <div className="h-48 bg-zinc-50 dark:bg-zinc-800/50">
        <p className="p-4 text-center text-sm text-zinc-500">
          [Theme issues list would appear here]
        </p>
      </div>
      <BulkActionBar
        selectedCount={5}
        selectedIds={['201', '202', '203', '204', '205']}
        availableLabels={sampleLabels.slice(0, 4)}
        availableGoals={[
          { id: 'perf-v2', name: 'Performance Improvements v2', targetRelease: 'Q2 2025' },
        ]}
        onLabel={(labelId) => console.log('Apply label:', labelId)}
        onLinkToGoal={(goalId) => console.log('Link to goal:', goalId)}
        onClearSelection={() => console.log('Clear selection')}
        allowMerge={false}
        allowClose={false}
      />
    </div>
  ),
}

export const SxtntGoalDetail: Story = {
  name: 'sxtnt: Goal Detail Linked Issues',
  parameters: {
    docs: {
      description: {
        story: 'BulkActionBar in the Goal Detail page, allowing bulk operations on issues linked to a goal.',
      },
    },
  },
  render: () => (
    <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
            Linked Issues
          </h2>
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
            12 / 18 resolved
          </span>
        </div>
      </div>
      <div className="h-48 bg-zinc-50 dark:bg-zinc-800/50">
        <p className="p-4 text-center text-sm text-zinc-500">
          [Goal linked issues would appear here]
        </p>
      </div>
      <BulkActionBar
        selectedCount={3}
        selectedIds={['301', '302', '303']}
        availableLabels={sampleLabels.slice(0, 3)}
        availableAssignees={sampleAssignees.slice(0, 3)}
        onLabel={(labelId) => console.log('Apply label:', labelId)}
        onAssign={(username) => console.log('Assign to:', username)}
        onClose={() => console.log('Mark as resolved')}
        onClearSelection={() => console.log('Clear selection')}
        allowMerge={false}
      />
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
Bulk Action Bar components are accessible by default:

- Container has \`role="toolbar"\` and descriptive \`aria-label\`
- Keyboard support: Press Esc to clear selection
- All dropdown menus are keyboard navigable (Arrow keys, Enter, Escape)
- Loading state disables all interactive elements
- Clear selection button includes visible keyboard shortcut (Esc)
- Color indicators include text labels (not color-only)
- Focus management follows WAI-ARIA toolbar pattern
        `,
      },
    },
  },
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Accessibility features in Bulk Action Bar:
        </p>
        <ul className="list-inside list-disc text-sm text-zinc-600 dark:text-zinc-400">
          <li>role=&quot;toolbar&quot; on container</li>
          <li>Descriptive aria-label with selection count</li>
          <li>Escape key clears selection</li>
          <li>Keyboard shortcut indicator on Clear button</li>
          <li>All dropdowns keyboard navigable</li>
          <li>Disabled state properly communicated</li>
        </ul>
      </div>
      <BulkActionBar
        selectedCount={4}
        selectedIds={['1', '2', '3', '4']}
        availableLabels={sampleLabels}
        availableAssignees={sampleAssignees}
        availableGoals={sampleGoals}
        onLabel={(labelId) => console.log('Label:', labelId)}
        onAssign={(username) => console.log('Assign:', username)}
        onLinkToGoal={(goalId) => console.log('Link to goal:', goalId)}
        onMergeDuplicates={() => console.log('Merge duplicates')}
        onClose={() => console.log('Close')}
        onClearSelection={() => console.log('Clear selection')}
      />
    </div>
  ),
}

// =============================================================================
// Integration with TriageView
// =============================================================================

export const IntegrationTriageView: Story = {
  name: 'Integration: Triage View Layout',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Shows how BulkActionBar integrates with the split-pane Triage View layout.',
      },
    },
  },
  render: () => (
    <div className="flex h-[500px] flex-col bg-zinc-50 dark:bg-zinc-950">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-900">
        <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          TRIAGE QUEUE (34)
        </h1>
        <span className="text-sm text-zinc-500">5 of 34 done</span>
      </div>

      {/* Split pane */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Queue */}
        <div className="flex w-80 flex-col border-r border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
          <div className="flex-1 overflow-y-auto p-3">
            <p className="text-sm text-zinc-500">[Queue items with checkboxes]</p>
          </div>
        </div>

        {/* Right: Detail */}
        <div className="flex-1 bg-white p-6 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500">[Issue detail panel]</p>
        </div>
      </div>

      {/* Bulk action bar (appears at bottom when items selected) */}
      <BulkActionBar
        selectedCount={4}
        selectedIds={['1', '2', '3', '4']}
        availableLabels={sampleLabels.slice(0, 4)}
        availableAssignees={sampleAssignees.slice(0, 3)}
        availableGoals={sampleGoals.slice(0, 2)}
        onLabel={(labelId) => console.log('Label:', labelId)}
        onAssign={(username) => console.log('Assign:', username)}
        onLinkToGoal={(goalId) => console.log('Link to goal:', goalId)}
        onMergeDuplicates={() => console.log('Merge duplicates')}
        onClose={() => console.log('Close')}
        onClearSelection={() => console.log('Clear selection')}
      />
    </div>
  ),
}
