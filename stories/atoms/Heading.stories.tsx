import type { Meta, StoryObj } from '@storybook/react'
import { Heading, Subheading } from '@/src/components/atoms/heading'

const meta: Meta<typeof Heading> = {
  title: 'Atoms/Heading',
  component: Heading,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    level: {
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
      description: 'HTML heading level (h1-h6)',
    },
  },
}

export default meta
type Story = StoryObj<typeof Heading>

export const Default: Story = {
  args: {
    children: 'Page Heading',
    level: 1,
  },
}

export const AllLevels: Story = {
  render: () => (
    <div className="space-y-4">
      <Heading level={1}>Heading Level 1</Heading>
      <Heading level={2}>Heading Level 2</Heading>
      <Heading level={3}>Heading Level 3</Heading>
      <Heading level={4}>Heading Level 4</Heading>
      <Heading level={5}>Heading Level 5</Heading>
      <Heading level={6}>Heading Level 6</Heading>
    </div>
  ),
}

export const SubheadingDefault: Story = {
  render: () => <Subheading>Section Subheading</Subheading>,
}

export const SubheadingLevels: Story = {
  render: () => (
    <div className="space-y-4">
      <Subheading level={2}>Subheading h2</Subheading>
      <Subheading level={3}>Subheading h3</Subheading>
      <Subheading level={4}>Subheading h4</Subheading>
    </div>
  ),
}

export const WithContent: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <Heading level={1}>Dashboard</Heading>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Overview of your repository&apos;s health and triage status.
        </p>
      </div>

      <div>
        <Subheading level={2}>Triage Queue</Subheading>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          12 issues need your attention
        </p>
      </div>
    </div>
  ),
}

export const InPageContext: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <Heading level={1}>sxtnt / my-repo</Heading>
        <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
          Open source maintainer productivity tool
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <Subheading level={2}>Triage Queue</Subheading>
          <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">12</p>
          <p className="text-sm text-zinc-500">issues need attention</p>
        </div>

        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <Subheading level={2}>Health Score</Subheading>
          <p className="mt-1 text-2xl font-bold text-green-600">Good</p>
          <p className="text-sm text-zinc-500">response time: 18h avg</p>
        </div>
      </div>
    </div>
  ),
}
