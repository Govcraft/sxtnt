import type { Meta, StoryObj } from '@storybook/react'
import {
  ActivityItem,
  ActivityFeed,
  ActivityItemSkeleton,
  ActivityFeedSkeleton,
} from '@/src/components/molecules/activity-item'

/**
 * ## Activity Item
 *
 * The ActivityItem component displays individual activity entries in activity feeds.
 * Used in the Dashboard's Recent Activity section and other activity-related areas.
 *
 * ### Usage
 *
 * ```tsx
 * import { ActivityItem, ActivityFeed } from '@/src/components/molecules/activity-item'
 *
 * <ActivityFeed>
 *   <ActivityItem
 *     type="issue_opened"
 *     username="user1"
 *     description='opened #1239 "Feature: export to CSV"'
 *     timestamp="10 min ago"
 *     href="/issues/1239"
 *   />
 * </ActivityFeed>
 * ```
 *
 * ### Design Specifications
 *
 * Per wireframes WF-1 (Dashboard):
 * - Avatar (or icon) on left: 32px
 * - Activity text: text-sm zinc-700
 * - Username highlighted: font-medium zinc-900
 * - Timestamp: text-xs zinc-500, right-aligned
 * - Hover state: subtle background change
 *
 * ### Activity Types
 *
 * | Type | Description | Icon |
 * |------|-------------|------|
 * | issue_opened | User opened a new issue | DocumentPlusIcon (green) |
 * | issue_closed | Issue was closed | ExclamationCircleIcon (purple) |
 * | comment | User commented on an issue | ChatBubbleLeftIcon (blue) |
 * | pr_merged | Pull request was merged | CodeBracketIcon (violet) |
 * | theme_emerged | New theme was detected | SparklesIcon (amber) |
 * | theme_updated | Theme was updated | LightBulbIcon (amber) |
 * | sync_completed | Repository sync completed | ArrowPathIcon (zinc) |
 * | label_added | Label was added to issue | LightBulbIcon (teal) |
 *
 * ### Accessibility
 *
 * - ActivityFeed uses `role="feed"` with `aria-label`
 * - Clickable items are wrapped in links with focus indicators
 * - Timestamps use `<time>` element with `dateTime` attribute
 * - Loading skeletons have `aria-busy="true"` and `aria-label`
 */
const meta: Meta<typeof ActivityItem> = {
  title: 'Molecules/ActivityItem',
  component: ActivityItem,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: [
        'issue_opened',
        'issue_closed',
        'comment',
        'pr_merged',
        'theme_emerged',
        'theme_updated',
        'sync_completed',
        'label_added',
      ],
      description: 'Type of activity',
    },
    username: {
      control: 'text',
      description: 'GitHub username of the actor',
    },
    description: {
      control: 'text',
      description: 'Primary description of the activity',
    },
    detail: {
      control: 'text',
      description: 'Secondary detail text',
    },
    timestamp: {
      control: 'text',
      description: 'Relative timestamp',
    },
    href: {
      control: 'text',
      description: 'Link destination',
    },
    external: {
      control: 'boolean',
      description: 'Whether the link is external',
    },
  },
}

export default meta
type Story = StoryObj<typeof ActivityItem>

/**
 * User opened a new issue - the most common activity type.
 * Shows avatar, username, and issue reference.
 */
export const IssueOpened: Story = {
  args: {
    type: 'issue_opened',
    username: 'user1',
    description: 'opened #1239 "Feature: export to CSV"',
    timestamp: '10 min ago',
    href: '/issues/1239',
  },
}

/**
 * User commented on an issue.
 * Shows a snippet of the comment content.
 */
export const Comment: Story = {
  args: {
    type: 'comment',
    username: 'user2',
    description: 'commented on #1234',
    detail: '"I can reproduce this on Safari 16.4..."',
    timestamp: '25 min ago',
    href: '/issues/1234',
  },
}

/**
 * Pull request was merged, closing an issue.
 */
export const PRMerged: Story = {
  args: {
    type: 'pr_merged',
    username: 'maintainer',
    description: 'merged PR #89, closes #1198',
    timestamp: '1 hr ago',
    href: '/pulls/89',
  },
}

/**
 * System-detected activity: new theme emerged.
 * No username, uses icon instead of avatar.
 */
export const ThemeEmerged: Story = {
  args: {
    type: 'theme_emerged',
    description: 'New theme emerged: "ESM Compatibility"',
    detail: '8 issues',
    timestamp: '3 hr ago',
    href: '/themes/esm-compatibility',
  },
}

/**
 * Issue was closed by a user.
 */
export const IssueClosed: Story = {
  args: {
    type: 'issue_closed',
    username: 'maintainer',
    description: 'closed #1198 as completed',
    timestamp: '2 hr ago',
    href: '/issues/1198',
  },
}

/**
 * Repository sync completed (system activity).
 */
export const SyncCompleted: Story = {
  args: {
    type: 'sync_completed',
    description: 'Repository sync completed',
    detail: '15 new issues, 3 updated',
    timestamp: '5 min ago',
  },
}

/**
 * Label was added to an issue.
 */
export const LabelAdded: Story = {
  args: {
    type: 'label_added',
    username: 'user3',
    description: 'added label "bug" to #1234',
    timestamp: '30 min ago',
    href: '/issues/1234',
  },
}

/**
 * External link with indicator icon.
 */
export const ExternalLink: Story = {
  args: {
    type: 'pr_merged',
    username: 'contributor',
    description: 'merged PR #89',
    timestamp: '1 hr ago',
    href: 'https://github.com/owner/repo/pull/89',
    external: true,
  },
}

/**
 * All activity types displayed together.
 */
export const AllActivityTypes: Story = {
  render: () => (
    <div className="max-w-xl space-y-4">
      <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        All Activity Types
      </h3>
      <div className="divide-y divide-zinc-100 rounded-lg border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-700 dark:bg-zinc-900">
        <ActivityItem
          type="issue_opened"
          username="user1"
          description='opened #1239 "Feature: export to CSV"'
          timestamp="10 min ago"
          href="/issues/1239"
        />
        <ActivityItem
          type="comment"
          username="user2"
          description="commented on #1234"
          detail='"I can reproduce this on Safari 16.4..."'
          timestamp="25 min ago"
          href="/issues/1234"
        />
        <ActivityItem
          type="pr_merged"
          username="maintainer"
          description="merged PR #89, closes #1198"
          timestamp="1 hr ago"
          href="/pulls/89"
        />
        <ActivityItem
          type="issue_closed"
          username="maintainer"
          description="closed #1198 as completed"
          timestamp="2 hr ago"
          href="/issues/1198"
        />
        <ActivityItem
          type="theme_emerged"
          description='New theme emerged: "ESM Compatibility"'
          detail="8 issues"
          timestamp="3 hr ago"
          href="/themes/esm-compatibility"
        />
        <ActivityItem
          type="sync_completed"
          description="Repository sync completed"
          detail="15 new issues, 3 updated"
          timestamp="5 min ago"
        />
        <ActivityItem
          type="label_added"
          username="user3"
          description='added label "bug" to #1234'
          timestamp="30 min ago"
          href="/issues/1234"
        />
      </div>
    </div>
  ),
}

/**
 * Activity Feed with "View all" link.
 * The standard composition for the Dashboard.
 */
export const ActivityFeedWithViewAll: Story = {
  render: () => (
    <div className="max-w-xl">
      <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">
        Recent Activity
      </h3>
      <ActivityFeed viewAllHref="/activity" showDividers>
        <ActivityItem
          type="issue_opened"
          username="user1"
          description='opened #1239 "Feature: export to CSV"'
          timestamp="10 min ago"
          href="/issues/1239"
        />
        <ActivityItem
          type="comment"
          username="user2"
          description="commented on #1234"
          detail='"I can reproduce this on..."'
          timestamp="25 min ago"
          href="/issues/1234"
        />
        <ActivityItem
          type="pr_merged"
          username="maintainer"
          description="merged PR #89, closes #1198"
          timestamp="1 hr ago"
          href="/pulls/89"
        />
        <ActivityItem
          type="theme_emerged"
          description='New theme emerged: "ESM Compatibility"'
          detail="8 issues"
          timestamp="3 hr ago"
          href="/themes/esm-compatibility"
        />
      </ActivityFeed>
    </div>
  ),
}

/**
 * Activity Feed with limited items and custom "View all" text.
 */
export const ActivityFeedLimited: Story = {
  render: () => (
    <div className="max-w-xl">
      <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">
        Recent Activity
      </h3>
      <ActivityFeed
        maxItems={3}
        viewAllHref="/activity"
        viewAllText="See all activity →"
        showDividers
      >
        <ActivityItem
          type="issue_opened"
          username="user1"
          description='opened #1239 "Feature: export to CSV"'
          timestamp="10 min ago"
        />
        <ActivityItem
          type="comment"
          username="user2"
          description="commented on #1234"
          timestamp="25 min ago"
        />
        <ActivityItem
          type="pr_merged"
          username="maintainer"
          description="merged PR #89"
          timestamp="1 hr ago"
        />
        <ActivityItem
          type="theme_emerged"
          description='New theme: "ESM Compatibility"'
          timestamp="3 hr ago"
        />
        <ActivityItem
          type="sync_completed"
          description="Repository sync completed"
          timestamp="5 hr ago"
        />
      </ActivityFeed>
    </div>
  ),
}

/**
 * Loading skeleton for a single activity item.
 */
export const Skeleton: Story = {
  render: () => (
    <div className="max-w-xl">
      <h3 className="mb-4 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Single Item Skeleton
      </h3>
      <div className="rounded-lg border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
        <ActivityItemSkeleton />
      </div>
    </div>
  ),
}

/**
 * Loading skeleton for the activity feed.
 */
export const FeedSkeleton: Story = {
  render: () => (
    <div className="max-w-xl">
      <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">
        Recent Activity
      </h3>
      <div className="rounded-lg border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900">
        <ActivityFeedSkeleton count={4} />
      </div>
    </div>
  ),
}

/**
 * Dashboard context showing how ActivityItem appears in the actual UI.
 * Matches the wireframe WF-1 design.
 */
export const DashboardContext: Story = {
  name: 'Context: Dashboard',
  render: () => (
    <div className="max-w-2xl rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
        Recent Activity
      </h2>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Latest updates across your repository
      </p>

      <div className="mt-4">
        <ActivityFeed viewAllHref="/activity" showDividers>
          <ActivityItem
            type="issue_opened"
            username="user1"
            description='opened #1239 "Feature: export to CSV"'
            timestamp="10 min ago"
            href="/issues/1239"
          />
          <ActivityItem
            type="comment"
            username="user2"
            description="commented on #1234"
            detail='"I can reproduce this on..."'
            timestamp="25 min ago"
            href="/issues/1234"
          />
          <ActivityItem
            type="pr_merged"
            description="PR #89 merged, closes #1198"
            timestamp="1 hr ago"
            href="/pulls/89"
          />
          <ActivityItem
            type="theme_emerged"
            description='New theme emerged: "ESM Compatibility"'
            detail="8 issues"
            timestamp="3 hr ago"
            href="/themes/esm-compatibility"
          />
        </ActivityFeed>
      </div>
    </div>
  ),
}

/**
 * Real-world examples matching the wireframe scenarios.
 */
export const RealWorldExamples: Story = {
  render: () => (
    <div className="max-w-xl space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          From wireframe WF-1 - Dashboard
        </span>
        <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            <ActivityItem
              type="issue_opened"
              username="user1"
              description='opened #1239 "Feature: export to CSV"'
              timestamp="10 min ago"
              href="/issues/1239"
            />
            <ActivityItem
              type="comment"
              username="user2"
              description="commented on #1234"
              detail='"I can reproduce this on..."'
              timestamp="25 min ago"
              href="/issues/1234"
            />
            <ActivityItem
              type="pr_merged"
              description="PR #89 merged, closes #1198"
              timestamp="1 hr ago"
              href="/pulls/89"
            />
            <ActivityItem
              type="theme_emerged"
              description='New theme emerged: "ESM Compatibility"'
              detail="8 issues"
              timestamp="3 hr ago"
              href="/themes/esm-compatibility"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-medium text-zinc-500">
          System activities (no user avatar)
        </span>
        <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            <ActivityItem
              type="sync_completed"
              description="Repository sync completed"
              detail="15 new issues, 3 updated"
              timestamp="5 min ago"
            />
            <ActivityItem
              type="theme_emerged"
              description='New theme emerged: "Performance"'
              detail="28 issues"
              timestamp="1 hr ago"
              href="/themes/performance"
            />
            <ActivityItem
              type="theme_updated"
              description='Theme "Authentication" updated'
              detail="2 new issues added"
              timestamp="2 hr ago"
              href="/themes/authentication"
            />
          </div>
        </div>
      </div>
    </div>
  ),
}

/**
 * Dark mode appearance.
 */
export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className="rounded-lg bg-zinc-900 p-6">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className="max-w-xl">
      <h3 className="mb-4 text-base font-semibold text-white">
        Recent Activity
      </h3>
      <ActivityFeed viewAllHref="/activity" showDividers>
        <ActivityItem
          type="issue_opened"
          username="user1"
          description='opened #1239 "Feature: export to CSV"'
          timestamp="10 min ago"
          href="/issues/1239"
        />
        <ActivityItem
          type="comment"
          username="user2"
          description="commented on #1234"
          detail='"I can reproduce this on..."'
          timestamp="25 min ago"
          href="/issues/1234"
        />
        <ActivityItem
          type="theme_emerged"
          description='New theme: "ESM Compatibility"'
          detail="8 issues"
          timestamp="3 hr ago"
          href="/themes/esm-compatibility"
        />
      </ActivityFeed>
    </div>
  ),
}

/**
 * Accessibility features demonstration.
 */
export const Accessibility: Story = {
  render: () => (
    <div className="max-w-2xl space-y-6">
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Keyboard Navigation
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Tab through the activity items to see focus states. Each clickable
          item has a visible focus ring.
        </p>
        <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            <ActivityItem
              type="issue_opened"
              username="user1"
              description='opened #1239 "Feature: export to CSV"'
              timestamp="10 min ago"
              href="/issues/1239"
            />
            <ActivityItem
              type="comment"
              username="user2"
              description="commented on #1234"
              timestamp="25 min ago"
              href="/issues/1234"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Semantic Structure
        </h3>
        <ul className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
          <li>
            •{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
              ActivityFeed
            </code>{' '}
            uses{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
              role=&quot;feed&quot;
            </code>{' '}
            with{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
              aria-label
            </code>
          </li>
          <li>
            • Timestamps use{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
              &lt;time&gt;
            </code>{' '}
            element with{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
              dateTime
            </code>
          </li>
          <li>
            • Clickable items are proper{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
              &lt;a&gt;
            </code>{' '}
            or{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
              Link
            </code>{' '}
            elements
          </li>
          <li>
            • Avatars have{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
              alt
            </code>{' '}
            text for screen readers
          </li>
          <li>
            • Loading skeletons have{' '}
            <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
              aria-busy=&quot;true&quot;
            </code>
          </li>
        </ul>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          <strong>WCAG Compliance:</strong> ActivityItem meets WCAG 2.1 AA
          requirements for focus indicators (3:1 contrast minimum), text
          contrast (4.5:1), and keyboard accessibility.
        </p>
      </div>
    </div>
  ),
}
