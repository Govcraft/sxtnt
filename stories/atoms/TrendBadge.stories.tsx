import type { Meta, StoryObj } from '@storybook/react'
import { TrendBadge } from '@/src/components/atoms/trend-badge'

const meta: Meta<typeof TrendBadge> = {
  title: 'Atoms/TrendBadge',
  component: TrendBadge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    trend: {
      control: 'select',
      options: ['growing', 'stable', 'declining'],
    },
  },
}

export default meta
type Story = StoryObj<typeof TrendBadge>

export const Growing: Story = {
  args: {
    trend: 'growing',
  },
}

export const Stable: Story = {
  args: {
    trend: 'stable',
  },
}

export const Declining: Story = {
  args: {
    trend: 'declining',
  },
}

export const AllTrends: Story = {
  render: () => (
    <div className="flex gap-2">
      <TrendBadge trend="growing" />
      <TrendBadge trend="stable" />
      <TrendBadge trend="declining" />
    </div>
  ),
}

export const WithExplanation: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <TrendBadge trend="growing" />
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          More issues are being reported (needs attention)
        </span>
      </div>
      <div className="flex items-center gap-3">
        <TrendBadge trend="stable" />
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          Issue volume is consistent
        </span>
      </div>
      <div className="flex items-center gap-3">
        <TrendBadge trend="declining" />
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          Fewer issues (positive for maintainers!)
        </span>
      </div>
    </div>
  ),
}
