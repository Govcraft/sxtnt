import type { Meta, StoryObj } from '@storybook/react'
import {
  HomeIcon,
  FolderIcon,
  DocumentTextIcon,
  Cog6ToothIcon,
  TagIcon,
  FlagIcon,
} from '@heroicons/react/20/solid'
import { Breadcrumb } from '@/src/components/molecules/breadcrumb'

/**
 * ## Breadcrumb Navigation
 *
 * The Breadcrumb component provides hierarchical navigation context for users to understand
 * their location within the application and navigate back to parent pages.
 *
 * ### Usage
 *
 * ```tsx
 * import { Breadcrumb } from '@/src/components/molecules/breadcrumb'
 *
 * <Breadcrumb
 *   items={[
 *     { label: 'Dashboard', href: '/' },
 *     { label: 'Issues', href: '/issues' },
 *     { label: '#234' },
 *   ]}
 * />
 * ```
 *
 * ### Design Specifications
 *
 * Per `screen-mockups-sxtnt.md` §3.1:
 * - Links use `text-sm slate-500`
 * - Hover state: `blue-600` with underline
 * - Current page: `slate-700 font-medium`
 * - Separator: `>` or chevron in `slate-400`
 *
 * ### Accessibility
 *
 * - Uses semantic `<nav>` with `aria-label="Breadcrumb"`
 * - Items rendered in `<ol>` list for proper semantics
 * - Current page marked with `aria-current="page"`
 * - Focus indicators meet WCAG 2.1 AA requirements
 * - Keyboard navigable via Tab
 *
 * ### Common Patterns in sxtnt
 *
 * | Location | Pattern |
 * |----------|---------|
 * | Issue Detail | Dashboard › Issues › #234 |
 * | Theme Detail | Dashboard › Themes › Performance |
 * | Goal Detail | Dashboard › Roadmap › Goal Name |
 * | Settings | Dashboard › Settings › General |
 */
const meta: Meta<typeof Breadcrumb> = {
  title: 'Molecules/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    separator: {
      control: 'select',
      options: ['chevron', 'slash'],
      description: 'Separator style between breadcrumb items',
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
      description: 'Size variant',
    },
    showHomeIcon: {
      control: 'boolean',
      description: 'Show home icon for the first item',
    },
    maxItems: {
      control: 'number',
      description: 'Maximum items to show before collapsing',
    },
  },
}

export default meta
type Story = StoryObj<typeof Breadcrumb>

/**
 * The default breadcrumb pattern used for issue detail pages.
 * Shows the navigation path: Dashboard > Issues > Issue Number
 */
export const Default: Story = {
  args: {
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Issues', href: '/issues' },
      { label: '#234' },
    ],
  },
}

/**
 * Breadcrumb with home icon for the root item.
 * Provides a visual anchor for the navigation hierarchy.
 */
export const WithHomeIcon: Story = {
  args: {
    showHomeIcon: true,
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Themes', href: '/themes' },
      { label: 'Performance' },
    ],
  },
}

/**
 * Using slash separators instead of chevrons.
 * Alternative style that takes less horizontal space.
 */
export const SlashSeparator: Story = {
  args: {
    separator: 'slash',
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Issues', href: '/issues' },
      { label: '#234' },
    ],
  },
}

/**
 * Medium size breadcrumb for prominent page headers.
 */
export const MediumSize: Story = {
  args: {
    size: 'md',
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Roadmap', href: '/roadmap' },
      { label: 'Q1 Goals' },
    ],
  },
}

/**
 * Breadcrumbs with custom icons for each item.
 * Icons help users quickly identify the type of each page.
 */
export const WithIcons: Story = {
  args: {
    items: [
      { label: 'Dashboard', href: '/', icon: HomeIcon },
      { label: 'Themes', href: '/themes', icon: TagIcon },
      { label: 'Performance', icon: FlagIcon },
    ],
  },
}

/**
 * Deep navigation path with collapsed items.
 * When maxItems is set, middle items are collapsed with ellipsis.
 */
export const CollapsedItems: Story = {
  args: {
    maxItems: 4,
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Settings', href: '/settings' },
      { label: 'Repositories', href: '/settings/repos' },
      { label: 'owner/repo', href: '/settings/repos/owner-repo' },
      { label: 'Sync Config' },
    ],
  },
}

/**
 * Theme detail page breadcrumb pattern.
 */
export const ThemeDetailPath: Story = {
  name: 'Pattern: Theme Detail',
  args: {
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Themes', href: '/themes' },
      { label: 'Performance' },
    ],
  },
}

/**
 * Roadmap goal detail breadcrumb pattern.
 */
export const GoalDetailPath: Story = {
  name: 'Pattern: Goal Detail',
  args: {
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Roadmap', href: '/roadmap' },
      { label: 'v2.1 Performance Improvements' },
    ],
  },
}

/**
 * Settings page breadcrumb pattern.
 */
export const SettingsPath: Story = {
  name: 'Pattern: Settings',
  args: {
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Settings', href: '/settings' },
      { label: 'AI Configuration' },
    ],
  },
}

/**
 * Two-level breadcrumb for main sections.
 */
export const TwoLevels: Story = {
  args: {
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Issues' },
    ],
  },
}

/**
 * Single item breadcrumb (root level).
 * Shows only the current page when at the top level.
 */
export const SingleItem: Story = {
  args: {
    items: [{ label: 'Dashboard' }],
  },
}

/**
 * All separator and size combinations.
 */
export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Chevron Separator
        </h3>
        <div className="space-y-4">
          <div>
            <span className="mb-1 block text-xs text-zinc-500">Small (sm)</span>
            <Breadcrumb
              size="sm"
              separator="chevron"
              items={[
                { label: 'Dashboard', href: '/' },
                { label: 'Issues', href: '/issues' },
                { label: '#234' },
              ]}
            />
          </div>
          <div>
            <span className="mb-1 block text-xs text-zinc-500">
              Medium (md)
            </span>
            <Breadcrumb
              size="md"
              separator="chevron"
              items={[
                { label: 'Dashboard', href: '/' },
                { label: 'Issues', href: '/issues' },
                { label: '#234' },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Slash Separator
        </h3>
        <div className="space-y-4">
          <div>
            <span className="mb-1 block text-xs text-zinc-500">Small (sm)</span>
            <Breadcrumb
              size="sm"
              separator="slash"
              items={[
                { label: 'Dashboard', href: '/' },
                { label: 'Issues', href: '/issues' },
                { label: '#234' },
              ]}
            />
          </div>
          <div>
            <span className="mb-1 block text-xs text-zinc-500">
              Medium (md)
            </span>
            <Breadcrumb
              size="md"
              separator="slash"
              items={[
                { label: 'Dashboard', href: '/' },
                { label: 'Issues', href: '/issues' },
                { label: '#234' },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  ),
}

/**
 * Breadcrumb in context of a page header.
 * Shows how breadcrumbs integrate with page titles.
 */
export const InPageHeader: Story = {
  render: () => (
    <div className="space-y-2">
      <Breadcrumb
        items={[
          { label: 'Dashboard', href: '/' },
          { label: 'Issues', href: '/issues' },
          { label: '#234' },
        ]}
      />
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
        #234 Authentication fails on Safari 16+
      </h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Opened 2 days ago by @jsmith
      </p>
    </div>
  ),
}

/**
 * Breadcrumb with issue reference pattern.
 * Matches the issue detail page wireframe (WF-3).
 */
export const IssueDetailHeader: Story = {
  name: 'Context: Issue Detail Header',
  render: () => (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
      <Breadcrumb
        items={[
          { label: 'Dashboard', href: '/' },
          { label: 'Issues', href: '/issues' },
          { label: '#1234' },
        ]}
      />
      <div className="mt-4">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
          #1234 Authentication fails on Safari 16+
        </h1>
        <div className="mt-2 flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900/30 dark:text-red-300">
            bug
          </span>
          <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
            auth
          </span>
          <span>Opened 2 days ago</span>
          <span>Updated 2 hours ago</span>
        </div>
      </div>
    </div>
  ),
}

/**
 * Dark mode breadcrumb appearance.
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
    items: [
      { label: 'Dashboard', href: '/' },
      { label: 'Themes', href: '/themes' },
      { label: 'Performance' },
    ],
  },
}

/**
 * Accessibility demonstration showing keyboard navigation.
 */
export const Accessibility: Story = {
  render: () => (
    <div className="max-w-2xl space-y-6">
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Keyboard Navigation
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Tab through the breadcrumb to see focus states. Each link has a
          visible focus ring.
        </p>
        <Breadcrumb
          items={[
            { label: 'Dashboard', href: '/' },
            { label: 'Issues', href: '/issues' },
            { label: '#234' },
          ]}
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Screen Reader Semantics
        </h3>
        <ul className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
          <li>
            • <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">nav</code> element with{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">aria-label=&quot;Breadcrumb&quot;</code>
          </li>
          <li>
            • <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">ol</code> list for proper item enumeration
          </li>
          <li>
            • Current page has{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">aria-current=&quot;page&quot;</code>
          </li>
          <li>
            • Separators are hidden from assistive technology with{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">aria-hidden=&quot;true&quot;</code>
          </li>
        </ul>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          <strong>WCAG Compliance:</strong> Breadcrumb meets WCAG 2.1 AA
          requirements for focus indicators (minimum 3:1 contrast), link text
          contrast (4.5:1), and keyboard accessibility.
        </p>
      </div>
    </div>
  ),
}

/**
 * Real-world examples from the sxtnt application.
 */
export const RealWorldExamples: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          Issue Detail (WF-3)
        </span>
        <Breadcrumb
          items={[
            { label: 'Dashboard', href: '/' },
            { label: 'Issues', href: '/issues' },
            { label: '#1234' },
          ]}
        />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          Theme Detail (WF-5)
        </span>
        <Breadcrumb
          items={[
            { label: 'Dashboard', href: '/' },
            { label: 'Themes', href: '/themes' },
            { label: 'Performance' },
          ]}
        />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          Goal Detail (WF-7)
        </span>
        <Breadcrumb
          items={[
            { label: 'Dashboard', href: '/' },
            { label: 'Roadmap', href: '/roadmap' },
            { label: 'v2.1 Performance' },
          ]}
        />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          Settings Page (WF-9)
        </span>
        <Breadcrumb
          items={[
            { label: 'Dashboard', href: '/' },
            { label: 'Settings', href: '/settings' },
            { label: 'AI Configuration' },
          ]}
        />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          Deep Navigation with Collapse
        </span>
        <Breadcrumb
          maxItems={4}
          items={[
            { label: 'Dashboard', href: '/' },
            { label: 'Settings', href: '/settings' },
            { label: 'Repositories', href: '/settings/repos' },
            { label: 'owner/repo', href: '/settings/repos/owner-repo' },
            { label: 'Sync Configuration' },
          ]}
        />
      </div>
    </div>
  ),
}
