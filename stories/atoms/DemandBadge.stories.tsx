import type { Meta, StoryObj } from '@storybook/react'
import { DemandBadge } from '@/src/components/atoms/demand-badge'

const meta: Meta<typeof DemandBadge> = {
  title: 'Atoms/DemandBadge',
  component: DemandBadge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    level: {
      control: 'select',
      options: ['high', 'medium', 'low'],
    },
  },
}

export default meta
type Story = StoryObj<typeof DemandBadge>

export const High: Story = {
  args: {
    level: 'high',
  },
}

export const Medium: Story = {
  args: {
    level: 'medium',
  },
}

export const Low: Story = {
  args: {
    level: 'low',
  },
}

export const AllLevels: Story = {
  render: () => (
    <div className="flex gap-2">
      <DemandBadge level="high" />
      <DemandBadge level="medium" />
      <DemandBadge level="low" />
    </div>
  ),
}
