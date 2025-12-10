import type { Meta, StoryObj } from '@storybook/react'
import { Divider } from '@/src/components/atoms/divider'

const meta: Meta<typeof Divider> = {
  title: 'Atoms/Divider',
  component: Divider,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    soft: {
      control: 'boolean',
      description: 'Use a softer, less prominent border color',
    },
  },
}

export default meta
type Story = StoryObj<typeof Divider>

export const Default: Story = {
  render: () => (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Content above the divider</p>
      <Divider />
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Content below the divider</p>
    </div>
  ),
}

export const Soft: Story = {
  render: () => (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Content above the soft divider</p>
      <Divider soft />
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Content below the soft divider</p>
    </div>
  ),
}

export const Comparison: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-medium text-zinc-900 dark:text-white">Default Divider</h3>
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Above</p>
          <Divider className="my-4" />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Below</p>
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium text-zinc-900 dark:text-white">Soft Divider</h3>
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Above</p>
          <Divider soft className="my-4" />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Below</p>
        </div>
      </div>
    </div>
  ),
}

export const InCard: Story = {
  render: () => (
    <div className="w-96 rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className="p-4">
        <h3 className="font-semibold text-zinc-900 dark:text-white">Card Title</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Card description text</p>
      </div>
      <Divider soft />
      <div className="p-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Additional content after divider</p>
      </div>
    </div>
  ),
}

export const InList: Story = {
  render: () => (
    <div className="w-64 rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      <ul>
        <li className="px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300">List item 1</li>
        <Divider soft />
        <li className="px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300">List item 2</li>
        <Divider soft />
        <li className="px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300">List item 3</li>
      </ul>
    </div>
  ),
}
