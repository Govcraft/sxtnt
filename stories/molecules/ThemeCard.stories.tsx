import type { Meta, StoryObj } from '@storybook/react'
import { ThemeCard } from '@/src/components/molecules/theme-card'
import { Skeleton } from '@/src/components/atoms/skeleton'

const meta: Meta<typeof ThemeCard> = {
  title: 'Molecules/ThemeCard',
  component: ThemeCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    trend: {
      control: 'select',
      options: ['growing', 'stable', 'declining', undefined],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[400px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof ThemeCard>

export const Default: Story = {
  args: {
    name: 'Performance Issues',
    description: 'Issues related to speed, memory usage, and resource consumption across the application.',
    issueCount: 12,
    trend: 'growing',
    confidence: 85,
    keywords: ['slow', 'timeout', 'memory', 'CPU', 'benchmark'],
  },
}

export const WithManyKeywords: Story = {
  args: {
    name: 'Documentation',
    description: 'Documentation improvements, typos, and missing guides.',
    issueCount: 8,
    trend: 'stable',
    confidence: 92,
    keywords: ['docs', 'readme', 'guide', 'tutorial', 'api', 'reference', 'example', 'typo'],
    maxKeywords: 5,
  },
}

export const Declining: Story = {
  args: {
    name: 'Windows Compatibility',
    description: 'Windows-specific issues that have been steadily decreasing.',
    issueCount: 4,
    trend: 'declining',
    confidence: 78,
    keywords: ['windows', 'path', 'cmd', 'powershell'],
  },
}

export const LowConfidence: Story = {
  args: {
    name: 'Uncategorized',
    description: 'Issues that the AI is uncertain about categorizing.',
    issueCount: 3,
    trend: 'stable',
    confidence: 42,
    keywords: ['misc'],
  },
}

export const Minimal: Story = {
  args: {
    name: 'Bug Fixes',
    issueCount: 15,
  },
}

export const Selected: Story = {
  args: {
    name: 'Performance Issues',
    description: 'Issues related to speed and memory usage.',
    issueCount: 12,
    trend: 'growing',
    confidence: 85,
    selected: true,
  },
}

export const Clickable: Story = {
  args: {
    name: 'Performance Issues',
    description: 'Issues related to speed and memory usage.',
    issueCount: 12,
    trend: 'growing',
    confidence: 85,
    keywords: ['slow', 'timeout', 'memory'],
    onClick: () => alert('Theme card clicked!'),
  },
}

export const AllTrends: Story = {
  render: () => (
    <div className="space-y-4">
      <ThemeCard
        name="Growing Theme"
        issueCount={15}
        trend="growing"
        confidence={88}
        description="This theme is experiencing increased activity."
      />
      <ThemeCard
        name="Stable Theme"
        issueCount={8}
        trend="stable"
        confidence={75}
        description="This theme has consistent activity levels."
      />
      <ThemeCard
        name="Declining Theme"
        issueCount={3}
        trend="declining"
        confidence={82}
        description="This theme is seeing reduced activity (good news!)."
      />
    </div>
  ),
}

export const ConfidenceLevels: Story = {
  render: () => (
    <div className="space-y-4">
      <ThemeCard
        name="High Confidence"
        issueCount={10}
        confidence={92}
        description="AI is very confident about this categorization."
      />
      <ThemeCard
        name="Medium Confidence"
        issueCount={6}
        confidence={65}
        description="AI has moderate confidence about this categorization."
      />
      <ThemeCard
        name="Low Confidence"
        issueCount={3}
        confidence={35}
        description="AI is uncertain about this categorization."
      />
    </div>
  ),
}

// ============================================================================
// Loading States
// ============================================================================

/**
 * Skeleton loading state matching the ThemeCard structure.
 * Use this when loading theme data from the API.
 */
export const Loading: Story = {
  render: () => (
    <div
      className="relative rounded-lg bg-white p-4 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
      role="status"
      aria-label="Loading theme..."
    >
      {/* Header: Name and trend */}
      <div className="flex items-start justify-between gap-3">
        <Skeleton variant="text" width="50%" height={20} />
        <Skeleton variant="rounded" width={70} height={20} />
      </div>

      {/* Description */}
      <div className="mt-2">
        <Skeleton variant="text" lines={2} />
      </div>

      {/* Keywords */}
      <div className="mt-3 flex flex-wrap gap-2">
        <Skeleton variant="rounded" width={50} height={20} />
        <Skeleton variant="rounded" width={60} height={20} />
        <Skeleton variant="rounded" width={45} height={20} />
        <Skeleton variant="rounded" width={55} height={20} />
      </div>

      {/* Footer: Issue count and confidence */}
      <div className="mt-3 flex items-center justify-between">
        <Skeleton variant="text" width={80} height={14} />
        <Skeleton variant="text" width={100} height={14} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton loading state that matches the ThemeCard structure. Use when fetching theme data.',
      },
    },
  },
}

export const LoadingGrid: Story = {
  name: 'Loading: Theme Grid',
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="relative rounded-lg bg-white p-4 shadow-sm ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:ring-white/10"
          role="status"
          aria-label="Loading theme..."
        >
          <div className="flex items-start justify-between gap-3">
            <Skeleton variant="text" width="50%" height={20} />
            <Skeleton variant="rounded" width={70} height={20} />
          </div>
          <div className="mt-2">
            <Skeleton variant="text" lines={2} />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Skeleton variant="rounded" width={50} height={20} />
            <Skeleton variant="rounded" width={60} height={20} />
            <Skeleton variant="rounded" width={45} height={20} />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <Skeleton variant="text" width={80} height={14} />
            <Skeleton variant="text" width={100} height={14} />
          </div>
        </div>
      ))}
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-[800px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Grid of skeleton cards for loading theme list views.',
      },
    },
  },
}
