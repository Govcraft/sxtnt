import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import {
  FolderIcon,
  SparklesIcon,
  ArchiveBoxIcon,
  ClockIcon,
  CheckCircleIcon,
  AdjustmentsHorizontalIcon,
  ServerIcon,
  BellIcon,
} from '@heroicons/react/20/solid'
import { TabBar, TabBarSkeleton } from '@/src/components/molecules/tab-bar'

/**
 * ## Tab Bar
 *
 * The Tab Bar component provides navigation between related content sections.
 * Built on Headless UI Tab for full accessibility support including keyboard
 * navigation and ARIA attributes.
 *
 * ### Usage
 *
 * ```tsx
 * import { TabBar } from '@/src/components/molecules/tab-bar'
 *
 * // Basic usage with panels
 * <TabBar
 *   tabs={[
 *     { id: 'active', label: 'Active Themes' },
 *     { id: 'emerging', label: 'Emerging' },
 *     { id: 'archived', label: 'Archived' },
 *   ]}
 * >
 *   <div>Active themes content</div>
 *   <div>Emerging themes content</div>
 *   <div>Archived themes content</div>
 * </TabBar>
 *
 * // Standalone tabs (navigation only)
 * <TabBar
 *   standalone
 *   tabs={tabs}
 *   onChange={(id) => router.push(`/themes?tab=${id}`)}
 * />
 * ```
 *
 * ### Design Specifications
 *
 * Per `screen-mockups-sxtnt.md` §2.3:
 *
 * | State | Background | Text | Border |
 * |-------|------------|------|--------|
 * | Default | transparent | slate-500 | none |
 * | Hover | slate-100 | slate-700 | none |
 * | Active | transparent | blue-700 | 2px bottom blue-500 |
 * | Focus | ring-2 blue-500 | slate-700 | none |
 *
 * ### Accessibility
 *
 * - Full keyboard navigation (Arrow keys, Home, End)
 * - Proper ARIA roles (tablist, tab, tabpanel)
 * - Focus management between tabs and panels
 * - Disabled state support with proper aria-disabled
 *
 * ### Common Patterns in sxtnt
 *
 * | Screen | Tabs |
 * |--------|------|
 * | Themes List | Active Themes, Emerging, Archived |
 * | Roadmap | Planned, In Progress, Completed |
 * | Settings | General, AI Configuration, Repositories |
 */
const meta: Meta<typeof TabBar> = {
  title: 'Molecules/TabBar',
  component: TabBar,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md'],
      description: 'Size variant',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Whether tabs should fill the available width',
    },
    standalone: {
      control: 'boolean',
      description: 'Render tabs without panels (for URL-based navigation)',
    },
  },
}

export default meta
type Story = StoryObj<typeof TabBar>

/**
 * The default tab bar pattern used for the Themes list page.
 * Shows tabs for filtering themes by status.
 */
export const Default: Story = {
  args: {
    tabs: [
      { id: 'active', label: 'Active Themes' },
      { id: 'emerging', label: 'Emerging' },
      { id: 'archived', label: 'Archived' },
    ],
  },
  render: (args) => (
    <TabBar {...args}>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Active themes content would appear here. These are confirmed patterns
          in your issue data.
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Emerging themes content would appear here. These are newly detected
          patterns that may become themes.
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Archived themes content would appear here. These are past themes that
          have been resolved or deprecated.
        </p>
      </div>
    </TabBar>
  ),
}

/**
 * Tabs with badge counts showing the number of items in each category.
 */
export const WithBadges: Story = {
  args: {
    tabs: [
      { id: 'active', label: 'Active Themes', badge: 12 },
      { id: 'emerging', label: 'Emerging', badge: 3 },
      { id: 'archived', label: 'Archived', badge: 47 },
    ],
  },
  render: (args) => (
    <TabBar {...args}>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          12 active themes in your repository.
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          3 emerging patterns detected this week.
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          47 archived themes from previous analysis.
        </p>
      </div>
    </TabBar>
  ),
}

/**
 * Tabs with icons for enhanced visual recognition.
 */
export const WithIcons: Story = {
  args: {
    tabs: [
      { id: 'active', label: 'Active', icon: FolderIcon, badge: 12 },
      { id: 'emerging', label: 'Emerging', icon: SparklesIcon, badge: 3 },
      { id: 'archived', label: 'Archived', icon: ArchiveBoxIcon },
    ],
  },
  render: (args) => (
    <TabBar {...args}>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Active themes content
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Emerging themes content
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Archived themes content
        </p>
      </div>
    </TabBar>
  ),
}

/**
 * Small size variant for compact interfaces.
 */
export const SmallSize: Story = {
  args: {
    size: 'sm',
    tabs: [
      { id: 'all', label: 'All' },
      { id: 'open', label: 'Open', badge: 5 },
      { id: 'closed', label: 'Closed' },
    ],
  },
  render: (args) => (
    <TabBar {...args}>
      <div className="py-3">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">All items</p>
      </div>
      <div className="py-3">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Open items</p>
      </div>
      <div className="py-3">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Closed items</p>
      </div>
    </TabBar>
  ),
}

/**
 * Full width tabs that expand to fill the container.
 */
export const FullWidth: Story = {
  args: {
    fullWidth: true,
    tabs: [
      { id: 'planned', label: 'Planned' },
      { id: 'in-progress', label: 'In Progress' },
      { id: 'completed', label: 'Completed' },
    ],
  },
  render: (args) => (
    <div className="max-w-md">
      <TabBar {...args}>
        <div className="py-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Planned goals content
          </p>
        </div>
        <div className="py-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            In progress goals content
          </p>
        </div>
        <div className="py-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Completed goals content
          </p>
        </div>
      </TabBar>
    </div>
  ),
}

/**
 * Tabs with disabled state for inaccessible sections.
 */
export const WithDisabledTab: Story = {
  args: {
    tabs: [
      { id: 'active', label: 'Active Themes', badge: 12 },
      { id: 'emerging', label: 'Emerging', badge: 3 },
      { id: 'archived', label: 'Archived (Upgrade)', disabled: true },
    ],
  },
  render: (args) => (
    <TabBar {...args}>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Active themes content
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Emerging themes content
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Archived themes require a premium subscription.
        </p>
      </div>
    </TabBar>
  ),
}

/**
 * Standalone tabs for URL-based navigation (no panels).
 * Useful when tab selection changes the page URL.
 */
export const Standalone: Story = {
  args: {
    standalone: true,
    tabs: [
      { id: 'active', label: 'Active Themes', badge: 12 },
      { id: 'emerging', label: 'Emerging', badge: 3 },
      { id: 'archived', label: 'Archived' },
    ],
    onChange: (id) => console.log('Tab changed to:', id),
  },
}

/**
 * Helper component for the Controlled story
 */
function ControlledTabBarDemo() {
  const [selectedId, setSelectedId] = React.useState('active')
  return (
    <div className="space-y-4">
      <TabBar
        tabs={[
          { id: 'active', label: 'Active Themes' },
          { id: 'emerging', label: 'Emerging' },
          { id: 'archived', label: 'Archived' },
        ]}
        selectedId={selectedId}
        onChange={setSelectedId}
      >
        <div className="py-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Active themes content
          </p>
        </div>
        <div className="py-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Emerging themes content
          </p>
        </div>
        <div className="py-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Archived themes content
          </p>
        </div>
      </TabBar>
      <div className="rounded bg-zinc-100 p-3 dark:bg-zinc-800">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Selected tab: <code className="font-mono">{selectedId}</code>
        </p>
        <div className="mt-2 flex gap-2">
          <button
            onClick={() => setSelectedId('active')}
            className="rounded bg-blue-500 px-2 py-1 text-xs text-white hover:bg-blue-600"
          >
            Set Active
          </button>
          <button
            onClick={() => setSelectedId('emerging')}
            className="rounded bg-blue-500 px-2 py-1 text-xs text-white hover:bg-blue-600"
          >
            Set Emerging
          </button>
          <button
            onClick={() => setSelectedId('archived')}
            className="rounded bg-blue-500 px-2 py-1 text-xs text-white hover:bg-blue-600"
          >
            Set Archived
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * Controlled component with external state management.
 */
export const Controlled: Story = {
  render: () => <ControlledTabBarDemo />,
}

/**
 * Skeleton loading state for the tab bar.
 */
export const Loading: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">Default (3 tabs, md)</span>
        <TabBarSkeleton />
      </div>
      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">Small size</span>
        <TabBarSkeleton size="sm" />
      </div>
      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">4 tabs</span>
        <TabBarSkeleton tabCount={4} />
      </div>
      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">2 tabs</span>
        <TabBarSkeleton tabCount={2} />
      </div>
    </div>
  ),
}

/**
 * All size variants displayed together.
 */
export const AllSizes: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">Small (sm)</span>
        <TabBar
          size="sm"
          tabs={[
            { id: 'active', label: 'Active', badge: 12 },
            { id: 'emerging', label: 'Emerging', badge: 3 },
            { id: 'archived', label: 'Archived' },
          ]}
        >
          <div className="py-3">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Small size content
            </p>
          </div>
          <div className="py-3">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Emerging content
            </p>
          </div>
          <div className="py-3">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Archived content
            </p>
          </div>
        </TabBar>
      </div>
      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">Medium (md) - Default</span>
        <TabBar
          size="md"
          tabs={[
            { id: 'active', label: 'Active', badge: 12 },
            { id: 'emerging', label: 'Emerging', badge: 3 },
            { id: 'archived', label: 'Archived' },
          ]}
        >
          <div className="py-4">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Medium size content
            </p>
          </div>
          <div className="py-4">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Emerging content
            </p>
          </div>
          <div className="py-4">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Archived content
            </p>
          </div>
        </TabBar>
      </div>
    </div>
  ),
}

/**
 * Dark mode appearance demonstration.
 */
export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className="rounded-lg bg-zinc-900 p-6">
        <Story />
      </div>
    ),
  ],
  args: {
    tabs: [
      { id: 'active', label: 'Active Themes', badge: 12 },
      { id: 'emerging', label: 'Emerging', badge: 3 },
      { id: 'archived', label: 'Archived' },
    ],
  },
  render: (args) => (
    <TabBar {...args}>
      <div className="py-4">
        <p className="text-sm text-zinc-400">Active themes in dark mode</p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-400">Emerging themes in dark mode</p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-400">Archived themes in dark mode</p>
      </div>
    </TabBar>
  ),
}

/**
 * Roadmap page tab pattern with status icons.
 */
export const RoadmapPattern: Story = {
  name: 'Pattern: Roadmap Page',
  args: {
    tabs: [
      { id: 'planned', label: 'Planned', icon: ClockIcon, badge: 4 },
      { id: 'in-progress', label: 'In Progress', icon: AdjustmentsHorizontalIcon, badge: 2 },
      { id: 'completed', label: 'Completed', icon: CheckCircleIcon, badge: 8 },
    ],
  },
  render: (args) => (
    <TabBar {...args}>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Planned goals for upcoming sprints.
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Goals currently being worked on.
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Successfully completed goals.
        </p>
      </div>
    </TabBar>
  ),
}

/**
 * Settings page tab pattern.
 */
export const SettingsPattern: Story = {
  name: 'Pattern: Settings Page',
  args: {
    tabs: [
      { id: 'general', label: 'General', icon: AdjustmentsHorizontalIcon },
      { id: 'ai', label: 'AI Configuration', icon: SparklesIcon },
      { id: 'repos', label: 'Repositories', icon: ServerIcon },
      { id: 'notifications', label: 'Notifications', icon: BellIcon },
    ],
  },
  render: (args) => (
    <TabBar {...args}>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          General application settings.
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Configure AI model and analysis settings.
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Manage connected repositories.
        </p>
      </div>
      <div className="py-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Configure notification preferences.
        </p>
      </div>
    </TabBar>
  ),
}

/**
 * Themes list page pattern - the primary use case.
 */
export const ThemesListPattern: Story = {
  name: 'Pattern: Themes List',
  args: {
    tabs: [
      { id: 'active', label: 'Active Themes', badge: 12 },
      { id: 'emerging', label: 'Emerging', badge: 3 },
      { id: 'archived', label: 'Archived' },
    ],
  },
  render: (args) => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Themes
        </h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          + New Theme
        </button>
      </div>
      <TabBar {...args}>
        <div className="py-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
              <h3 className="font-medium text-zinc-900 dark:text-white">
                Performance Issues
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                12 issues • 85% confidence
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
              <h3 className="font-medium text-zinc-900 dark:text-white">
                Windows Support
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                8 issues • 78% confidence
              </p>
            </div>
          </div>
        </div>
        <div className="py-6">
          <p className="text-sm text-zinc-500">
            Newly detected patterns that may become themes.
          </p>
        </div>
        <div className="py-6">
          <p className="text-sm text-zinc-500">
            Past themes that have been resolved.
          </p>
        </div>
      </TabBar>
    </div>
  ),
}

/**
 * Accessibility demonstration with keyboard navigation notes.
 */
export const Accessibility: Story = {
  render: () => (
    <div className="max-w-2xl space-y-6">
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Keyboard Navigation
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Use the following keys to navigate between tabs:
        </p>
        <ul className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
          <li>
            • <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">←</kbd>{' '}
            <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">→</kbd>{' '}
            Move between tabs
          </li>
          <li>
            • <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">Home</kbd>{' '}
            Jump to first tab
          </li>
          <li>
            • <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">End</kbd>{' '}
            Jump to last tab
          </li>
        </ul>
        <TabBar
          tabs={[
            { id: 'first', label: 'First Tab' },
            { id: 'second', label: 'Second Tab' },
            { id: 'third', label: 'Third Tab' },
          ]}
          aria-label="Demo tabs for keyboard navigation"
        >
          <div className="py-4">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              First panel - use Arrow keys to navigate
            </p>
          </div>
          <div className="py-4">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Second panel content
            </p>
          </div>
          <div className="py-4">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Third panel content
            </p>
          </div>
        </TabBar>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          ARIA Attributes
        </h3>
        <ul className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
          <li>
            • <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">role=&quot;tablist&quot;</code> on container
          </li>
          <li>
            • <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">role=&quot;tab&quot;</code> on each tab button
          </li>
          <li>
            • <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">role=&quot;tabpanel&quot;</code> on each panel
          </li>
          <li>
            • <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">aria-selected</code> indicates active tab
          </li>
          <li>
            • <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">aria-controls</code> links tabs to panels
          </li>
        </ul>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          <strong>WCAG Compliance:</strong> The Tab Bar meets WCAG 2.1 AA
          requirements with proper focus indicators (3:1 contrast), keyboard
          operability, and programmatic relationships between tabs and panels.
        </p>
      </div>
    </div>
  ),
}

/**
 * Tab bar in context of a full page header.
 */
export const InPageContext: Story = {
  render: () => (
    <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      {/* Page header */}
      <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-700">
        <div className="flex items-center justify-between">
          <div>
            <nav className="mb-2 text-sm text-zinc-500">
              <span className="hover:text-blue-600">Dashboard</span>
              <span className="mx-2">/</span>
              <span className="text-zinc-900 dark:text-white">Themes</span>
            </nav>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              Themes
            </h1>
          </div>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            + New Theme
          </button>
        </div>
      </div>

      {/* Tab bar with content */}
      <div className="px-6 pt-4">
        <TabBar
          tabs={[
            { id: 'active', label: 'Active Themes', badge: 12 },
            { id: 'emerging', label: 'Emerging', badge: 3 },
            { id: 'archived', label: 'Archived' },
          ]}
        >
          <div className="py-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700"
                >
                  <h3 className="font-medium text-zinc-900 dark:text-white">
                    Theme {i}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500">
                    Example theme description
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="py-6 text-center text-zinc-500">
            Emerging themes panel
          </div>
          <div className="py-6 text-center text-zinc-500">
            Archived themes panel
          </div>
        </TabBar>
      </div>
    </div>
  ),
}

/**
 * Real-world examples from the sxtnt application.
 */
export const RealWorldExamples: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          Themes List (WF-4)
        </span>
        <TabBar
          standalone
          tabs={[
            { id: 'active', label: 'Active Themes', badge: 12 },
            { id: 'emerging', label: 'Emerging', badge: 3 },
            { id: 'archived', label: 'Archived' },
          ]}
        />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          Roadmap Page (WF-6)
        </span>
        <TabBar
          standalone
          tabs={[
            { id: 'planned', label: 'Planned', badge: 4 },
            { id: 'in-progress', label: 'In Progress', badge: 2 },
            { id: 'completed', label: 'Completed', badge: 8 },
          ]}
        />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          Settings Page (WF-9)
        </span>
        <TabBar
          standalone
          tabs={[
            { id: 'general', label: 'General' },
            { id: 'ai', label: 'AI Configuration' },
            { id: 'repos', label: 'Repositories' },
            { id: 'notifications', label: 'Notifications' },
          ]}
        />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          Issue Filters (Alternative)
        </span>
        <TabBar
          standalone
          size="sm"
          tabs={[
            { id: 'all', label: 'All', badge: 47 },
            { id: 'high', label: 'High Priority', badge: 12 },
            { id: 'needs-triage', label: 'Needs Triage', badge: 8 },
          ]}
        />
      </div>
    </div>
  ),
}
