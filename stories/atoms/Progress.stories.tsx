import type { Meta, StoryObj } from '@storybook/react'
import { Progress, GoalProgress } from '@/src/components/atoms/progress'

const meta: Meta<typeof Progress> = {
  title: 'Atoms/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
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
type Story = StoryObj<typeof Progress>

export const Default: Story = {
  args: {
    value: 60,
  },
}

export const WithLabel: Story = {
  args: {
    value: 75,
    showLabel: true,
  },
}

export const Success: Story = {
  args: {
    value: 100,
    variant: 'success',
    showLabel: true,
  },
}

export const Warning: Story = {
  args: {
    value: 50,
    variant: 'warning',
    showLabel: true,
  },
}

export const Error: Story = {
  args: {
    value: 25,
    variant: 'error',
    showLabel: true,
  },
}

export const Indeterminate: Story = {
  args: {
    value: 0,
    indeterminate: true,
    'aria-label': 'Loading...',
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="mb-1 text-xs text-zinc-500">Small</p>
        <Progress value={60} size="sm" />
      </div>
      <div>
        <p className="mb-1 text-xs text-zinc-500">Medium (default)</p>
        <Progress value={60} size="md" />
      </div>
      <div>
        <p className="mb-1 text-xs text-zinc-500">Large</p>
        <Progress value={60} size="lg" />
      </div>
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <Progress value={60} variant="default" showLabel />
      <Progress value={100} variant="success" showLabel />
      <Progress value={50} variant="warning" showLabel />
      <Progress value={25} variant="error" showLabel />
    </div>
  ),
}

// GoalProgress stories
const goalMeta: Meta<typeof GoalProgress> = {
  title: 'Atoms/sxtnt/GoalProgress',
  component: GoalProgress,
}

export const GoalProgressDefault: StoryObj<typeof GoalProgress> = {
  render: () => (
    <div className="w-80">
      <GoalProgress completed={4} total={10} />
    </div>
  ),
}

export const GoalProgressComplete: StoryObj<typeof GoalProgress> = {
  render: () => (
    <div className="w-80">
      <GoalProgress completed={10} total={10} />
    </div>
  ),
}

export const GoalProgressLow: StoryObj<typeof GoalProgress> = {
  render: () => (
    <div className="w-80">
      <GoalProgress completed={2} total={10} />
    </div>
  ),
}

export const GoalProgressWithValue: StoryObj<typeof GoalProgress> = {
  render: () => (
    <div className="w-80">
      <GoalProgress value={75} />
    </div>
  ),
}
