import type { Meta, StoryObj } from '@storybook/react'
import {
  EmptyState,
  TriageEmpty,
  SearchEmpty,
  ThemesEmpty,
  GoalsEmpty,
  DashboardEmpty,
  ActivityEmpty,
  ErrorEmpty,
  EmptyStateSkeleton,
} from '@/src/components/molecules/empty-state'
import {
  InboxIcon,
  FolderIcon,
  FlagIcon,
  MagnifyingGlassIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  PlusIcon,
  DocumentIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'

const meta: Meta<typeof EmptyState> = {
  title: 'Molecules/EmptyState',
  component: EmptyState,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Empty State molecule component for displaying empty/no-data scenarios.

**Design Specs:**
- Per \`design-system-impl\` Appendix D
- Covers new install scenarios, no data states, and action-oriented messaging

**Features:**
- Predefined variants for common sxtnt scenarios
- Three size variants (sm, md, lg)
- Primary and secondary action buttons
- Custom icon support
- Specialized components for specific contexts
- Dark mode support
- Loading skeleton state

**Variants:**
- \`no-data\` - Generic empty state
- \`no-results\` - Search/filter returns nothing
- \`no-issues\` - Triage queue is empty
- \`no-themes\` - No themes detected
- \`no-goals\` - No goals created
- \`no-activity\` - No recent activity
- \`error\` - Error loading content
- \`offline\` - Network offline
- \`first-sync\` - Initial sync in progress
- \`custom\` - Full control over content

**Usage:**
\`\`\`tsx
<EmptyState
  variant="no-issues"
  primaryAction={{
    label: 'Sync Now',
    onClick: () => syncRepository(),
    icon: ArrowPathIcon,
  }}
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'no-data',
        'no-results',
        'no-issues',
        'no-themes',
        'no-goals',
        'no-activity',
        'error',
        'offline',
        'first-sync',
        'custom',
      ],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof EmptyState>

// =============================================================================
// Basic Variants
// =============================================================================

export const Default: Story = {
  args: {
    variant: 'no-data',
    primaryAction: {
      label: 'Get Started',
      onClick: () => console.log('Get started clicked'),
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const NoData: Story = {
  name: 'Variant: No Data',
  args: {
    variant: 'no-data',
    primaryAction: {
      label: 'Connect Repository',
      onClick: () => console.log('Connect clicked'),
      icon: PlusIcon,
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const NoResults: Story = {
  name: 'Variant: No Results',
  args: {
    variant: 'no-results',
    primaryAction: {
      label: 'Clear Search',
      onClick: () => console.log('Clear clicked'),
      variant: 'secondary',
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const NoIssues: Story = {
  name: 'Variant: No Issues',
  args: {
    variant: 'no-issues',
    primaryAction: {
      label: 'Sync Now',
      onClick: () => console.log('Sync clicked'),
      icon: ArrowPathIcon,
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const NoThemes: Story = {
  name: 'Variant: No Themes',
  args: {
    variant: 'no-themes',
    primaryAction: {
      label: 'Learn About Themes',
      onClick: () => console.log('Learn clicked'),
      variant: 'ghost',
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const NoGoals: Story = {
  name: 'Variant: No Goals',
  args: {
    variant: 'no-goals',
    primaryAction: {
      label: 'Create Goal',
      onClick: () => console.log('Create clicked'),
      icon: PlusIcon,
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const NoActivity: Story = {
  name: 'Variant: No Activity',
  args: {
    variant: 'no-activity',
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const Error: Story = {
  name: 'Variant: Error',
  args: {
    variant: 'error',
    primaryAction: {
      label: 'Try Again',
      onClick: () => console.log('Retry clicked'),
      icon: ArrowPathIcon,
    },
    secondaryAction: {
      label: 'Go Back',
      onClick: () => console.log('Back clicked'),
      variant: 'ghost',
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const Offline: Story = {
  name: 'Variant: Offline',
  args: {
    variant: 'offline',
    primaryAction: {
      label: 'Try Again',
      onClick: () => console.log('Retry clicked'),
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const FirstSync: Story = {
  name: 'Variant: First Sync',
  args: {
    variant: 'first-sync',
    secondaryAction: {
      label: 'View All Issues',
      onClick: () => console.log('View clicked'),
      variant: 'ghost',
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const Custom: Story = {
  name: 'Variant: Custom',
  args: {
    variant: 'custom',
    icon: SparklesIcon,
    title: 'AI Analysis Complete',
    description: 'Your issues have been analyzed. View the emerging patterns.',
    primaryAction: {
      label: 'View Themes',
      onClick: () => console.log('View themes clicked'),
    },
    secondaryAction: {
      label: 'Dismiss',
      onClick: () => console.log('Dismiss clicked'),
      variant: 'ghost',
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

// =============================================================================
// Size Variants
// =============================================================================

export const SizeSmall: Story = {
  name: 'Size: Small',
  args: {
    variant: 'no-activity',
    size: 'sm',
    primaryAction: {
      label: 'Refresh',
      onClick: () => console.log('Refresh clicked'),
      variant: 'ghost',
    },
  },
  render: (args) => (
    <div className="w-80">
      <EmptyState {...args} />
    </div>
  ),
}

export const SizeMedium: Story = {
  name: 'Size: Medium (Default)',
  args: {
    variant: 'no-data',
    size: 'md',
    primaryAction: {
      label: 'Get Started',
      onClick: () => console.log('Get started clicked'),
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const SizeLarge: Story = {
  name: 'Size: Large',
  args: {
    variant: 'no-data',
    size: 'lg',
    primaryAction: {
      label: 'Get Started',
      onClick: () => console.log('Get started clicked'),
    },
    secondaryAction: {
      label: 'Learn More',
      onClick: () => console.log('Learn more clicked'),
      variant: 'ghost',
    },
  },
  render: (args) => (
    <div className="w-[500px]">
      <EmptyState {...args} />
    </div>
  ),
}

export const AllSizes: Story = {
  name: 'All Sizes',
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Small</p>
        <div className="w-80 rounded-lg border border-zinc-200 dark:border-zinc-700">
          <EmptyState
            variant="no-activity"
            size="sm"
            primaryAction={{ label: 'Refresh', onClick: () => {}, variant: 'ghost' }}
          />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Medium</p>
        <div className="w-96 rounded-lg border border-zinc-200 dark:border-zinc-700">
          <EmptyState
            variant="no-data"
            size="md"
            primaryAction={{ label: 'Get Started', onClick: () => {} }}
          />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Large</p>
        <div className="w-[500px] rounded-lg border border-zinc-200 dark:border-zinc-700">
          <EmptyState
            variant="no-data"
            size="lg"
            primaryAction={{ label: 'Get Started', onClick: () => {} }}
            secondaryAction={{ label: 'Learn More', onClick: () => {}, variant: 'ghost' }}
          />
        </div>
      </div>
    </div>
  ),
}

// =============================================================================
// Action Variants
// =============================================================================

export const NoActions: Story = {
  name: 'Actions: None',
  args: {
    variant: 'no-activity',
    size: 'md',
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const PrimaryActionOnly: Story = {
  name: 'Actions: Primary Only',
  args: {
    variant: 'no-data',
    primaryAction: {
      label: 'Connect Repository',
      onClick: () => console.log('Connect clicked'),
      icon: PlusIcon,
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const BothActions: Story = {
  name: 'Actions: Primary + Secondary',
  args: {
    variant: 'no-data',
    primaryAction: {
      label: 'Connect Repository',
      onClick: () => console.log('Connect clicked'),
      icon: PlusIcon,
    },
    secondaryAction: {
      label: 'Learn More',
      onClick: () => console.log('Learn more clicked'),
      variant: 'ghost',
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const SecondaryVariant: Story = {
  name: 'Actions: Secondary Button Style',
  args: {
    variant: 'no-results',
    primaryAction: {
      label: 'Clear Search',
      onClick: () => console.log('Clear clicked'),
      variant: 'secondary',
    },
    secondaryAction: {
      label: 'Search Help',
      onClick: () => console.log('Help clicked'),
      variant: 'ghost',
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const AllGhostActions: Story = {
  name: 'Actions: All Ghost Style',
  args: {
    variant: 'no-activity',
    primaryAction: {
      label: 'Refresh',
      onClick: () => console.log('Refresh clicked'),
      variant: 'ghost',
      icon: ArrowPathIcon,
    },
    secondaryAction: {
      label: 'Settings',
      onClick: () => console.log('Settings clicked'),
      variant: 'ghost',
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

// =============================================================================
// Icon Variants
// =============================================================================

export const NoIcon: Story = {
  name: 'Icon: Hidden',
  args: {
    variant: 'no-data',
    showIcon: false,
    primaryAction: {
      label: 'Get Started',
      onClick: () => console.log('Get started clicked'),
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

export const CustomIcon: Story = {
  name: 'Icon: Custom',
  args: {
    variant: 'custom',
    icon: SparklesIcon,
    title: 'AI Analysis Ready',
    description: 'We can analyze your issues to find patterns.',
    primaryAction: {
      label: 'Start Analysis',
      onClick: () => console.log('Start clicked'),
    },
  },
  render: (args) => (
    <div className="w-96">
      <EmptyState {...args} />
    </div>
  ),
}

// =============================================================================
// Specialized Components
// =============================================================================

export const TriageEmptyDefault: Story = {
  name: 'sxtnt: Triage Empty',
  render: () => (
    <div className="w-[500px] rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <TriageEmpty
        onSync={() => alert('Starting sync...')}
        onViewAllIssues={() => alert('Viewing all issues...')}
      />
    </div>
  ),
}

export const TriageEmptySyncing: Story = {
  name: 'sxtnt: Triage Syncing',
  render: () => (
    <div className="w-[500px] rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <TriageEmpty
        isSyncing
        onViewAllIssues={() => alert('Viewing all issues...')}
      />
    </div>
  ),
}

export const SearchEmptyDefault: Story = {
  name: 'sxtnt: Search Empty',
  render: () => (
    <div className="w-96 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <SearchEmpty
        query="authentication problems"
        onClearSearch={() => alert('Clearing search...')}
        onNewSearch={() => alert('Opening new search...')}
      />
    </div>
  ),
}

export const SearchEmptyNoQuery: Story = {
  name: 'sxtnt: Search Empty (No Query)',
  render: () => (
    <div className="w-96 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <SearchEmpty
        onClearSearch={() => alert('Clearing search...')}
      />
    </div>
  ),
}

export const ThemesEmptyDefault: Story = {
  name: 'sxtnt: Themes Empty',
  render: () => (
    <div className="w-[500px] rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <ThemesEmpty
        onLearnMore={() => alert('Learning about themes...')}
      />
    </div>
  ),
}

export const ThemesEmptyFirstTime: Story = {
  name: 'sxtnt: Themes Empty (First Time)',
  render: () => (
    <div className="w-[500px] rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <ThemesEmpty
        isFirstTime
        onConnectRepo={() => alert('Connecting repository...')}
        onLearnMore={() => alert('Learning about themes...')}
      />
    </div>
  ),
}

export const GoalsEmptyDefault: Story = {
  name: 'sxtnt: Goals Empty',
  render: () => (
    <div className="w-[500px] rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <GoalsEmpty
        onCreateGoal={() => alert('Creating goal...')}
        onLearnMore={() => alert('Learning about goals...')}
      />
    </div>
  ),
}

export const DashboardEmptyDefault: Story = {
  name: 'sxtnt: Dashboard Empty',
  render: () => (
    <div className="w-[500px] rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <DashboardEmpty
        onConnectRepo={() => alert('Connecting repository...')}
        onViewDemo={() => alert('Viewing demo...')}
      />
    </div>
  ),
}

export const ActivityEmptyDefault: Story = {
  name: 'sxtnt: Activity Empty',
  render: () => (
    <div className="w-80 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <ActivityEmpty />
    </div>
  ),
}

export const ActivityEmptyWithRange: Story = {
  name: 'sxtnt: Activity Empty (With Range)',
  render: () => (
    <div className="w-80 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <ActivityEmpty
        timeRange="last 24 hours"
        onAdjustRange={() => alert('Adjusting time range...')}
      />
    </div>
  ),
}

export const ErrorEmptyDefault: Story = {
  name: 'sxtnt: Error Empty',
  render: () => (
    <div className="w-96 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <ErrorEmpty
        onRetry={() => alert('Retrying...')}
        onGoBack={() => alert('Going back...')}
      />
    </div>
  ),
}

export const ErrorEmptyCustomMessage: Story = {
  name: 'sxtnt: Error Empty (Custom Message)',
  render: () => (
    <div className="w-96 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <ErrorEmpty
        message="Failed to load themes. The API returned an unexpected error."
        onRetry={() => alert('Retrying...')}
        onGoBack={() => alert('Going back...')}
      />
    </div>
  ),
}

// =============================================================================
// All Specialized Components
// =============================================================================

export const AllSpecializedComponents: Story = {
  name: 'All sxtnt Components',
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="mb-2 text-sm font-medium text-zinc-700">Dashboard Empty</p>
        <div className="w-[500px] rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
          <DashboardEmpty
            onConnectRepo={() => alert('Connect')}
            onViewDemo={() => alert('Demo')}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-zinc-700">Triage Empty</p>
        <div className="w-[500px] rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
          <TriageEmpty
            onSync={() => alert('Sync')}
            onViewAllIssues={() => alert('View all')}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-zinc-700">Themes Empty (First Time)</p>
        <div className="w-[500px] rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
          <ThemesEmpty
            isFirstTime
            onConnectRepo={() => alert('Connect')}
            onLearnMore={() => alert('Learn')}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-zinc-700">Goals Empty</p>
        <div className="w-[500px] rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
          <GoalsEmpty
            onCreateGoal={() => alert('Create')}
            onLearnMore={() => alert('Learn')}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-zinc-700">Search Empty</p>
        <div className="w-96 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
          <SearchEmpty
            query="api endpoints"
            onClearSearch={() => alert('Clear')}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-zinc-700">Activity Empty</p>
        <div className="w-80 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
          <ActivityEmpty timeRange="past week" onAdjustRange={() => alert('Adjust')} />
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-zinc-700">Error Empty</p>
        <div className="w-96 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
          <ErrorEmpty onRetry={() => alert('Retry')} onGoBack={() => alert('Back')} />
        </div>
      </div>
    </div>
  ),
}

// =============================================================================
// Loading States
// =============================================================================

export const Loading: Story = {
  name: 'Loading: Default',
  render: () => (
    <div className="w-96 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <EmptyStateSkeleton />
    </div>
  ),
}

export const LoadingSmall: Story = {
  name: 'Loading: Small',
  render: () => (
    <div className="w-80 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <EmptyStateSkeleton size="sm" />
    </div>
  ),
}

export const LoadingLarge: Story = {
  name: 'Loading: Large',
  render: () => (
    <div className="w-[500px] rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <EmptyStateSkeleton size="lg" />
    </div>
  ),
}

export const LoadingNoActions: Story = {
  name: 'Loading: No Actions',
  render: () => (
    <div className="w-96 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <EmptyStateSkeleton showActions={false} />
    </div>
  ),
}

export const LoadingAllSizes: Story = {
  name: 'Loading: All Sizes',
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Small</p>
        <div className="w-80 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
          <EmptyStateSkeleton size="sm" />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Medium</p>
        <div className="w-96 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
          <EmptyStateSkeleton size="md" />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Large</p>
        <div className="w-[500px] rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
          <EmptyStateSkeleton size="lg" />
        </div>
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
      <div className="w-96">
        <EmptyState
          variant="no-data"
          primaryAction={{
            label: 'Get Started',
            onClick: () => console.log('clicked'),
            icon: PlusIcon,
          }}
          secondaryAction={{
            label: 'Learn More',
            onClick: () => console.log('clicked'),
            variant: 'ghost',
          }}
        />
      </div>
    </div>
  ),
}

export const DarkModeError: Story = {
  name: 'Dark Mode: Error',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark rounded-lg bg-zinc-900 p-6">
      <div className="w-96">
        <EmptyState
          variant="error"
          primaryAction={{
            label: 'Try Again',
            onClick: () => console.log('clicked'),
            icon: ArrowPathIcon,
          }}
          secondaryAction={{
            label: 'Go Back',
            onClick: () => console.log('clicked'),
            variant: 'ghost',
          }}
        />
      </div>
    </div>
  ),
}

export const DarkModeLoading: Story = {
  name: 'Dark Mode: Loading',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark rounded-lg bg-zinc-900 p-6">
      <div className="w-96">
        <EmptyStateSkeleton />
      </div>
    </div>
  ),
}

export const DarkModeSpecialized: Story = {
  name: 'Dark Mode: Specialized',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark flex flex-col gap-6 rounded-lg bg-zinc-900 p-6">
      <div className="w-[500px] rounded-lg border border-zinc-700 bg-zinc-800">
        <DashboardEmpty
          onConnectRepo={() => alert('Connect')}
          onViewDemo={() => alert('Demo')}
        />
      </div>
      <div className="w-96 rounded-lg border border-zinc-700 bg-zinc-800">
        <SearchEmpty query="performance issues" onClearSearch={() => alert('Clear')} />
      </div>
      <div className="w-80 rounded-lg border border-zinc-700 bg-zinc-800">
        <ActivityEmpty timeRange="last hour" onAdjustRange={() => alert('Adjust')} />
      </div>
    </div>
  ),
}

// =============================================================================
// Layout Examples
// =============================================================================

export const InCard: Story = {
  name: 'Layout: In Card',
  render: () => (
    <div className="w-96 rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
      <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Recent Activity</h3>
      </div>
      <ActivityEmpty />
    </div>
  ),
}

export const InPanel: Story = {
  name: 'Layout: In Panel',
  render: () => (
    <div className="flex w-[800px] rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <div className="w-64 border-r border-zinc-200 p-4 dark:border-zinc-700">
        <p className="mb-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Sidebar</p>
        <div className="space-y-2">
          <div className="h-8 rounded bg-zinc-100 dark:bg-zinc-700" />
          <div className="h-8 rounded bg-zinc-100 dark:bg-zinc-700" />
          <div className="h-8 rounded bg-zinc-100 dark:bg-zinc-700" />
        </div>
      </div>
      <div className="flex-1">
        <EmptyState
          variant="no-issues"
          size="lg"
          primaryAction={{
            label: 'Sync Now',
            onClick: () => console.log('Sync clicked'),
            icon: ArrowPathIcon,
          }}
        />
      </div>
    </div>
  ),
}

export const InFullPage: Story = {
  name: 'Layout: Full Page',
  render: () => (
    <div className="flex h-[600px] w-[800px] flex-col rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-700">
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Themes</h1>
        <div className="h-9 w-24 rounded bg-zinc-100 dark:bg-zinc-700" />
      </div>

      {/* Content */}
      <div className="flex flex-1 items-center justify-center">
        <ThemesEmpty
          isFirstTime
          onConnectRepo={() => alert('Connect')}
          onLearnMore={() => alert('Learn')}
        />
      </div>
    </div>
  ),
}

// =============================================================================
// With Custom Children
// =============================================================================

export const WithCustomChildren: Story = {
  name: 'With Custom Children',
  render: () => (
    <div className="w-96">
      <EmptyState
        variant="custom"
        icon={DocumentIcon}
        title="No documents"
        description="Upload documents to get started."
      >
        <div className="mt-4 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 px-6 py-4 dark:border-zinc-600 dark:bg-zinc-800/50">
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            Drag and drop files here, or click to browse
          </p>
        </div>
      </EmptyState>
    </div>
  ),
}

// =============================================================================
// Real World sxtnt Scenarios
// =============================================================================

export const SxtntDashboardFirstVisit: Story = {
  name: 'sxtnt: Dashboard First Visit',
  parameters: {
    docs: {
      description: {
        story: `
When a new user first visits sxtnt, they see a welcoming empty state that encourages them to connect their first repository.
        `,
      },
    },
  },
  render: () => (
    <div className="flex h-[500px] w-[800px] flex-col rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-700">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-blue-500" />
          <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">sxtnt</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-700" />
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <DashboardEmpty
          onConnectRepo={() => alert('Opening repository connector...')}
          onViewDemo={() => alert('Starting demo...')}
        />
      </div>
    </div>
  ),
}

export const SxtntTriageQueueEmpty: Story = {
  name: 'sxtnt: Triage Queue Empty',
  parameters: {
    docs: {
      description: {
        story: `
When all issues have been triaged, the queue shows a celebratory empty state.
        `,
      },
    },
  },
  render: () => (
    <div className="flex h-[500px] w-[800px] rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <div className="w-72 border-r border-zinc-200 p-4 dark:border-zinc-700">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
          Triage Queue (0)
        </h2>
        <EmptyState
          variant="no-issues"
          size="sm"
          showIcon={false}
          description="All issues have been triaged!"
        />
      </div>
      <div className="flex flex-1 items-center justify-center">
        <TriageEmpty
          onSync={() => alert('Syncing...')}
          onViewAllIssues={() => alert('Viewing all issues...')}
        />
      </div>
    </div>
  ),
}

export const SxtntSearchNoResults: Story = {
  name: 'sxtnt: Search No Results',
  parameters: {
    docs: {
      description: {
        story: `
When a search returns no results, help the user understand what happened and provide actions.
        `,
      },
    },
  },
  render: () => (
    <div className="w-[500px] rounded-lg border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900">
        <MagnifyingGlassIcon className="size-5 text-zinc-400" />
        <span className="text-zinc-900 dark:text-zinc-100">xyzzy not a real search</span>
      </div>
      <SearchEmpty
        query="xyzzy not a real search"
        onClearSearch={() => alert('Clearing...')}
        onNewSearch={() => alert('New search...')}
      />
    </div>
  ),
}

export const SxtntAPIError: Story = {
  name: 'sxtnt: API Error',
  parameters: {
    docs: {
      description: {
        story: `
When an API call fails, provide clear messaging and recovery actions.
        `,
      },
    },
  },
  render: () => (
    <div className="w-96 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
      <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Top Themes</h3>
      </div>
      <ErrorEmpty
        message="Failed to load themes. GitHub API rate limit exceeded."
        onRetry={() => alert('Retrying...')}
        onGoBack={() => alert('Going back...')}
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
Empty State components are accessible by default:

- Container has \`role="status"\` and \`aria-label\` with the title
- Icons are hidden from screen readers (\`aria-hidden="true"\`)
- Action buttons are fully accessible with keyboard navigation
- Loading skeleton uses \`aria-busy="true"\` and descriptive \`aria-label\`
- Color contrast meets WCAG AA standards
- Error states use distinct visual indicators (not just color)
        `,
      },
    },
  },
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Accessibility features in Empty State:
        </p>
        <ul className="list-inside list-disc text-sm text-zinc-600 dark:text-zinc-400">
          <li>Semantic role=&quot;status&quot; for screen readers</li>
          <li>Descriptive aria-label on container</li>
          <li>Keyboard accessible action buttons</li>
          <li>Color + icon indicators for error states</li>
          <li>Loading state announces its purpose</li>
          <li>Icons properly hidden from assistive technology</li>
        </ul>
      </div>
      <div className="w-96 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800">
        <EmptyState
          variant="error"
          primaryAction={{
            label: 'Try Again',
            onClick: () => console.log('Retry'),
            icon: ArrowPathIcon,
          }}
          secondaryAction={{
            label: 'Go Back',
            onClick: () => console.log('Back'),
            variant: 'ghost',
          }}
        />
      </div>
    </div>
  ),
}
