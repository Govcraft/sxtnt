import type { Meta, StoryObj } from '@storybook/react'
import {
  Skeleton,
  SkeletonCard,
  SkeletonTableRow,
  SkeletonListItem,
} from '@/src/components/atoms/skeleton'

const meta: Meta<typeof Skeleton> = {
  title: 'Atoms/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Skeleton loading placeholders provide visual feedback during content loading states.

## Motion Specifications

Per \`motion-specs-sxtnt.md\` Part 4.1:

- **Pulse animation**: Gradient moves across the skeleton over 1500ms
- **Reduced motion**: Static gray background (respects \`prefers-reduced-motion\`)
- **Skeleton → Content transition**: Skeleton fades out (100ms), content fades in (150ms)

## Variants

- **text**: Single line or multi-line text placeholders
- **circular**: Avatar or icon placeholders
- **rectangular**: Image or card placeholders (no border radius)
- **rounded**: Image or card placeholders (with border radius)

## Animation Types

- **pulse**: Gradient shimmer effect (default)
- **wave**: Alternative wave animation
- **none**: Static placeholder (no animation)

## Accessibility

- Uses \`role="status"\` and \`aria-busy="true"\` to announce loading state
- Screen reader text provided via \`aria-label\`
- Respects \`prefers-reduced-motion\` media query
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['text', 'circular', 'rectangular', 'rounded'],
      description: 'Shape variant of the skeleton',
    },
    animation: {
      control: 'select',
      options: ['pulse', 'wave', 'none'],
      description: 'Animation type',
    },
    width: {
      control: 'text',
      description: 'Width (CSS value or number for pixels)',
    },
    height: {
      control: 'text',
      description: 'Height (CSS value or number for pixels)',
    },
    lines: {
      control: 'number',
      description: 'Number of text lines (text variant only)',
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Skeleton>

// ============================================================================
// Basic Variants
// ============================================================================

export const Default: Story = {
  args: {
    variant: 'text',
    width: '100%',
  },
}

export const TextMultiLine: Story = {
  name: 'Text (Multi-line)',
  args: {
    variant: 'text',
    lines: 3,
  },
}

export const Circular: Story = {
  args: {
    variant: 'circular',
    width: 48,
    height: 48,
  },
  decorators: [
    (Story) => (
      <div className="flex items-center justify-center">
        <Story />
      </div>
    ),
  ],
}

export const Rectangular: Story = {
  args: {
    variant: 'rectangular',
    width: '100%',
    height: 120,
  },
}

export const Rounded: Story = {
  args: {
    variant: 'rounded',
    width: '100%',
    height: 120,
  },
}

// ============================================================================
// Animation Types
// ============================================================================

export const PulseAnimation: Story = {
  name: 'Animation: Pulse',
  args: {
    variant: 'rounded',
    animation: 'pulse',
    width: '100%',
    height: 80,
  },
}

export const WaveAnimation: Story = {
  name: 'Animation: Wave',
  args: {
    variant: 'rounded',
    animation: 'wave',
    width: '100%',
    height: 80,
  },
}

export const NoAnimation: Story = {
  name: 'Animation: None',
  args: {
    variant: 'rounded',
    animation: 'none',
    width: '100%',
    height: 80,
  },
}

// ============================================================================
// All Variants Comparison
// ============================================================================

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">Text (single line)</p>
        <Skeleton variant="text" />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">Text (3 lines)</p>
        <Skeleton variant="text" lines={3} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">Circular</p>
        <div className="flex gap-2">
          <Skeleton variant="circular" width={32} height={32} />
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton variant="circular" width={48} height={48} />
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">Rectangular</p>
        <Skeleton variant="rectangular" height={80} />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">Rounded</p>
        <Skeleton variant="rounded" height={80} />
      </div>
    </div>
  ),
}

export const AllAnimations: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">Pulse (default)</p>
        <Skeleton variant="rounded" height={60} animation="pulse" />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">Wave</p>
        <Skeleton variant="rounded" height={60} animation="wave" />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">None (static)</p>
        <Skeleton variant="rounded" height={60} animation="none" />
      </div>
    </div>
  ),
}

// ============================================================================
// Composed Skeletons
// ============================================================================

export const CardSkeleton: Story = {
  render: () => <SkeletonCard />,
  parameters: {
    docs: {
      description: {
        story: 'Pre-composed skeleton for card content with avatar and text lines.',
      },
    },
  },
}

export const CardSkeletonWithoutAvatar: Story = {
  render: () => <SkeletonCard showAvatar={false} lines={4} />,
}

export const TableRowSkeleton: Story = {
  render: () => (
    <table className="w-full">
      <tbody>
        <SkeletonTableRow columns={4} />
        <SkeletonTableRow columns={4} />
        <SkeletonTableRow columns={4} />
      </tbody>
    </table>
  ),
  decorators: [
    (Story) => (
      <div className="w-[500px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Pre-composed skeleton for table rows during data loading.',
      },
    },
  },
}

export const ListItemSkeleton: Story = {
  render: () => (
    <div className="divide-y divide-zinc-200 dark:divide-zinc-700">
      <SkeletonListItem />
      <SkeletonListItem />
      <SkeletonListItem />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Pre-composed skeleton for list items with leading avatar and text.',
      },
    },
  },
}

export const ListItemSkeletonWithTrailing: Story = {
  render: () => (
    <div className="divide-y divide-zinc-200 dark:divide-zinc-700">
      <SkeletonListItem showTrailing />
      <SkeletonListItem showTrailing />
      <SkeletonListItem showTrailing />
    </div>
  ),
}

// ============================================================================
// Real-World Examples
// ============================================================================

export const IssueCardLoading: Story = {
  name: 'Example: Issue Card Loading',
  render: () => (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <div className="mb-3 flex items-start justify-between">
        <div className="flex-1">
          <Skeleton variant="text" width="70%" height={20} />
          <div className="mt-1">
            <Skeleton variant="text" width="40%" height={14} />
          </div>
        </div>
        <Skeleton variant="rounded" width={60} height={24} />
      </div>
      <Skeleton variant="text" lines={2} />
      <div className="mt-3 flex gap-2">
        <Skeleton variant="rounded" width={80} height={20} />
        <Skeleton variant="rounded" width={60} height={20} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example skeleton matching the IssueCard component structure.',
      },
    },
  },
}

export const DashboardLoading: Story = {
  name: 'Example: Dashboard Section Loading',
  render: () => (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Skeleton variant="text" width={150} height={24} />
        <Skeleton variant="rounded" width={100} height={32} />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
          >
            <Skeleton variant="text" width="60%" height={14} />
            <div className="mt-2">
              <Skeleton variant="text" width="40%" height={28} />
            </div>
          </div>
        ))}
      </div>

      {/* Card list */}
      <div className="space-y-3">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-[600px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Example of a full dashboard section in loading state.',
      },
    },
  },
}

// ============================================================================
// Accessibility
// ============================================================================

export const Accessibility: Story = {
  name: 'Accessibility Features',
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">
          Custom aria-label
        </p>
        <Skeleton
          variant="rectangular"
          height={60}
          aria-label="Loading user profile..."
        />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">
          Reduced motion (static)
        </p>
        <p className="mb-2 text-xs text-zinc-400">
          Enable &quot;Reduce motion&quot; in your OS accessibility settings to see this in action.
        </p>
        <Skeleton variant="rectangular" height={60} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
All skeleton components include:

- \`role="status"\` to indicate a live region
- \`aria-busy="true"\` to indicate loading state
- \`aria-label\` for screen reader announcement
- \`prefers-reduced-motion\` support for users who prefer reduced motion
        `,
      },
    },
  },
}
