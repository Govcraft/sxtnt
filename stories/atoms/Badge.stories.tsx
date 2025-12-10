import type { Meta, StoryObj } from '@storybook/react'
import { CheckIcon } from '@heroicons/react/20/solid'
import { Badge, BadgeButton } from '@/src/components/atoms/badge'

const meta: Meta<typeof Badge> = {
  title: 'Atoms/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: [
        'red',
        'orange',
        'amber',
        'yellow',
        'lime',
        'green',
        'emerald',
        'teal',
        'cyan',
        'sky',
        'blue',
        'indigo',
        'violet',
        'purple',
        'fuchsia',
        'pink',
        'rose',
        'zinc',
      ],
    },
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Default: Story = {
  args: {
    children: 'Badge',
    color: 'zinc',
  },
}

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <CheckIcon data-slot="icon" className="size-3" />
        Verified
      </>
    ),
    color: 'green',
  },
}

export const AllColors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge color="zinc">zinc</Badge>
      <Badge color="red">red</Badge>
      <Badge color="orange">orange</Badge>
      <Badge color="amber">amber</Badge>
      <Badge color="yellow">yellow</Badge>
      <Badge color="lime">lime</Badge>
      <Badge color="green">green</Badge>
      <Badge color="emerald">emerald</Badge>
      <Badge color="teal">teal</Badge>
      <Badge color="cyan">cyan</Badge>
      <Badge color="sky">sky</Badge>
      <Badge color="blue">blue</Badge>
      <Badge color="indigo">indigo</Badge>
      <Badge color="violet">violet</Badge>
      <Badge color="purple">purple</Badge>
      <Badge color="fuchsia">fuchsia</Badge>
      <Badge color="pink">pink</Badge>
      <Badge color="rose">rose</Badge>
    </div>
  ),
}

export const AsButton: Story = {
  render: () => (
    <BadgeButton color="blue" onClick={() => alert('Clicked!')}>
      Clickable Badge
    </BadgeButton>
  ),
}

export const AsLink: Story = {
  render: () => (
    <BadgeButton color="blue" href="https://github.com">
      Link Badge
    </BadgeButton>
  ),
}
