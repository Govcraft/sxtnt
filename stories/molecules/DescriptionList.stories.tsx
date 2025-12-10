import type { Meta, StoryObj } from '@storybook/react'
import {
  DescriptionList,
  DescriptionTerm,
  DescriptionDetails,
} from '@/src/components/molecules'
import { Badge } from '@/src/components/atoms/badge'
import { TextLink } from '@/src/components/atoms/text'
import { Skeleton } from '@/src/components/atoms/skeleton'

const meta: Meta<typeof DescriptionList> = {
  title: 'Molecules/DescriptionList',
  component: DescriptionList,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Description list component for displaying key-value pairs. Uses semantic HTML
dl/dt/dd elements with consistent styling.

Features:
- Semantic HTML structure
- Consistent spacing
- Support for complex values
- Responsive layout
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof DescriptionList>

export const Default: Story = {
  render: () => (
    <DescriptionList className="w-96">
      <DescriptionTerm>Name</DescriptionTerm>
      <DescriptionDetails>John Doe</DescriptionDetails>

      <DescriptionTerm>Email</DescriptionTerm>
      <DescriptionDetails>john@example.com</DescriptionDetails>

      <DescriptionTerm>Role</DescriptionTerm>
      <DescriptionDetails>Administrator</DescriptionDetails>
    </DescriptionList>
  ),
}

export const WithLinks: Story = {
  render: () => (
    <DescriptionList className="w-96">
      <DescriptionTerm>Website</DescriptionTerm>
      <DescriptionDetails>
        <TextLink href="https://example.com">example.com</TextLink>
      </DescriptionDetails>

      <DescriptionTerm>Repository</DescriptionTerm>
      <DescriptionDetails>
        <TextLink href="https://github.com/example/repo">github.com/example/repo</TextLink>
      </DescriptionDetails>

      <DescriptionTerm>Documentation</DescriptionTerm>
      <DescriptionDetails>
        <TextLink href="https://docs.example.com">docs.example.com</TextLink>
      </DescriptionDetails>
    </DescriptionList>
  ),
}

export const WithBadges: Story = {
  render: () => (
    <DescriptionList className="w-96">
      <DescriptionTerm>Status</DescriptionTerm>
      <DescriptionDetails>
        <Badge color="green">Active</Badge>
      </DescriptionDetails>

      <DescriptionTerm>Priority</DescriptionTerm>
      <DescriptionDetails>
        <Badge color="red">High</Badge>
      </DescriptionDetails>

      <DescriptionTerm>Tags</DescriptionTerm>
      <DescriptionDetails>
        <div className="flex gap-2">
          <Badge>frontend</Badge>
          <Badge>react</Badge>
          <Badge>typescript</Badge>
        </div>
      </DescriptionDetails>
    </DescriptionList>
  ),
}

export const LongValues: Story = {
  render: () => (
    <DescriptionList className="w-[32rem]">
      <DescriptionTerm>Description</DescriptionTerm>
      <DescriptionDetails>
        This is a longer description that spans multiple lines. It demonstrates how the
        description list handles longer content without breaking the layout.
      </DescriptionDetails>

      <DescriptionTerm>Address</DescriptionTerm>
      <DescriptionDetails>
        123 Main Street, Suite 456<br />
        San Francisco, CA 94102<br />
        United States
      </DescriptionDetails>

      <DescriptionTerm>Notes</DescriptionTerm>
      <DescriptionDetails>
        Multiple items can be listed here, and the description list will handle them
        gracefully. This is useful for displaying structured information.
      </DescriptionDetails>
    </DescriptionList>
  ),
}

export const IssueDetails: Story = {
  name: 'sxtnt: Issue Details',
  render: () => (
    <div className="w-[28rem] rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
      <h3 className="mb-4 text-sm font-medium text-zinc-900 dark:text-white">Issue #234</h3>
      <DescriptionList>
        <DescriptionTerm>Status</DescriptionTerm>
        <DescriptionDetails>
          <Badge color="green">Open</Badge>
        </DescriptionDetails>

        <DescriptionTerm>Type</DescriptionTerm>
        <DescriptionDetails>
          <Badge color="red">Bug</Badge>
        </DescriptionDetails>

        <DescriptionTerm>Demand Signal</DescriptionTerm>
        <DescriptionDetails>
          <Badge color="red">High</Badge>
        </DescriptionDetails>

        <DescriptionTerm>Theme</DescriptionTerm>
        <DescriptionDetails>
          <TextLink href="#">Performance Issues</TextLink>
        </DescriptionDetails>

        <DescriptionTerm>Reporter</DescriptionTerm>
        <DescriptionDetails>@johndoe</DescriptionDetails>

        <DescriptionTerm>Created</DescriptionTerm>
        <DescriptionDetails>2 days ago</DescriptionDetails>

        <DescriptionTerm>Reactions</DescriptionTerm>
        <DescriptionDetails>47 👍 12 👎</DescriptionDetails>

        <DescriptionTerm>Comments</DescriptionTerm>
        <DescriptionDetails>12</DescriptionDetails>
      </DescriptionList>
    </div>
  ),
}

export const ThemeDetails: Story = {
  name: 'sxtnt: Theme Details',
  render: () => (
    <div className="w-[28rem] rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
      <h3 className="mb-4 text-sm font-medium text-zinc-900 dark:text-white">Theme: Performance Issues</h3>
      <DescriptionList>
        <DescriptionTerm>Issues</DescriptionTerm>
        <DescriptionDetails>8 issues</DescriptionDetails>

        <DescriptionTerm>Trend</DescriptionTerm>
        <DescriptionDetails>
          <Badge color="red">Growing ↑</Badge>
        </DescriptionDetails>

        <DescriptionTerm>AI Confidence</DescriptionTerm>
        <DescriptionDetails>92%</DescriptionDetails>

        <DescriptionTerm>Keywords</DescriptionTerm>
        <DescriptionDetails>
          <div className="flex flex-wrap gap-1">
            <Badge>slow</Badge>
            <Badge>timeout</Badge>
            <Badge>memory</Badge>
            <Badge>performance</Badge>
          </div>
        </DescriptionDetails>

        <DescriptionTerm>First Seen</DescriptionTerm>
        <DescriptionDetails>2 weeks ago</DescriptionDetails>

        <DescriptionTerm>Linked Goal</DescriptionTerm>
        <DescriptionDetails>
          <TextLink href="#">v2.0 Release</TextLink>
        </DescriptionDetails>
      </DescriptionList>
    </div>
  ),
}

export const GoalDetails: Story = {
  name: 'sxtnt: Goal Details',
  render: () => (
    <div className="w-[28rem] rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
      <h3 className="mb-4 text-sm font-medium text-zinc-900 dark:text-white">Goal: v2.0 Release</h3>
      <DescriptionList>
        <DescriptionTerm>Status</DescriptionTerm>
        <DescriptionDetails>
          <Badge color="blue">In Progress</Badge>
        </DescriptionDetails>

        <DescriptionTerm>Progress</DescriptionTerm>
        <DescriptionDetails>65% complete</DescriptionDetails>

        <DescriptionTerm>Target Release</DescriptionTerm>
        <DescriptionDetails>Q1 2025</DescriptionDetails>

        <DescriptionTerm>Linked Issues</DescriptionTerm>
        <DescriptionDetails>12 issues</DescriptionDetails>

        <DescriptionTerm>Linked Themes</DescriptionTerm>
        <DescriptionDetails>
          <div className="space-y-1">
            <TextLink href="#" className="block">Performance Issues (8)</TextLink>
            <TextLink href="#" className="block">Windows Support (4)</TextLink>
          </div>
        </DescriptionDetails>

        <DescriptionTerm>Blockers</DescriptionTerm>
        <DescriptionDetails>
          <Badge color="amber">1 blocker</Badge>
        </DescriptionDetails>
      </DescriptionList>
    </div>
  ),
}

// ============================================================================
// Loading States
// ============================================================================

/**
 * Skeleton loading state for DescriptionList.
 * Use this when fetching details data from the API.
 */
export const Loading: Story = {
  render: () => (
    <DescriptionList className="w-96" role="status" aria-label="Loading details...">
      <DescriptionTerm>
        <Skeleton variant="text" width={60} height={14} />
      </DescriptionTerm>
      <DescriptionDetails>
        <Skeleton variant="text" width={120} height={14} />
      </DescriptionDetails>

      <DescriptionTerm>
        <Skeleton variant="text" width={50} height={14} />
      </DescriptionTerm>
      <DescriptionDetails>
        <Skeleton variant="text" width={150} height={14} />
      </DescriptionDetails>

      <DescriptionTerm>
        <Skeleton variant="text" width={40} height={14} />
      </DescriptionTerm>
      <DescriptionDetails>
        <Skeleton variant="text" width={100} height={14} />
      </DescriptionDetails>

      <DescriptionTerm>
        <Skeleton variant="text" width={70} height={14} />
      </DescriptionTerm>
      <DescriptionDetails>
        <Skeleton variant="rounded" width={60} height={20} />
      </DescriptionDetails>
    </DescriptionList>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton loading state for description list data.',
      },
    },
  },
}

export const LoadingIssueDetails: Story = {
  name: 'Loading: Issue Details',
  render: () => (
    <div className="w-[28rem] rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
      <Skeleton variant="text" width={100} height={18} className="mb-4" />
      <DescriptionList role="status" aria-label="Loading issue details...">
        <DescriptionTerm>
          <Skeleton variant="text" width={50} height={14} />
        </DescriptionTerm>
        <DescriptionDetails>
          <Skeleton variant="rounded" width={60} height={20} />
        </DescriptionDetails>

        <DescriptionTerm>
          <Skeleton variant="text" width={40} height={14} />
        </DescriptionTerm>
        <DescriptionDetails>
          <Skeleton variant="rounded" width={50} height={20} />
        </DescriptionDetails>

        <DescriptionTerm>
          <Skeleton variant="text" width={90} height={14} />
        </DescriptionTerm>
        <DescriptionDetails>
          <Skeleton variant="rounded" width={50} height={20} />
        </DescriptionDetails>

        <DescriptionTerm>
          <Skeleton variant="text" width={50} height={14} />
        </DescriptionTerm>
        <DescriptionDetails>
          <Skeleton variant="text" width={120} height={14} />
        </DescriptionDetails>

        <DescriptionTerm>
          <Skeleton variant="text" width={60} height={14} />
        </DescriptionTerm>
        <DescriptionDetails>
          <Skeleton variant="text" width={80} height={14} />
        </DescriptionDetails>

        <DescriptionTerm>
          <Skeleton variant="text" width={55} height={14} />
        </DescriptionTerm>
        <DescriptionDetails>
          <Skeleton variant="text" width={70} height={14} />
        </DescriptionDetails>

        <DescriptionTerm>
          <Skeleton variant="text" width={65} height={14} />
        </DescriptionTerm>
        <DescriptionDetails>
          <Skeleton variant="text" width={90} height={14} />
        </DescriptionDetails>
      </DescriptionList>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton matching the Issue Details structure.',
      },
    },
  },
}

export const LoadingWithBadges: Story = {
  name: 'Loading: With Badges',
  render: () => (
    <DescriptionList className="w-96" role="status" aria-label="Loading details...">
      <DescriptionTerm>
        <Skeleton variant="text" width={50} height={14} />
      </DescriptionTerm>
      <DescriptionDetails>
        <Skeleton variant="rounded" width={60} height={20} />
      </DescriptionDetails>

      <DescriptionTerm>
        <Skeleton variant="text" width={60} height={14} />
      </DescriptionTerm>
      <DescriptionDetails>
        <Skeleton variant="rounded" width={50} height={20} />
      </DescriptionDetails>

      <DescriptionTerm>
        <Skeleton variant="text" width={40} height={14} />
      </DescriptionTerm>
      <DescriptionDetails>
        <div className="flex gap-2">
          <Skeleton variant="rounded" width={60} height={20} />
          <Skeleton variant="rounded" width={50} height={20} />
          <Skeleton variant="rounded" width={70} height={20} />
        </div>
      </DescriptionDetails>
    </DescriptionList>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton with badge placeholders for tag-style details.',
      },
    },
  },
}
