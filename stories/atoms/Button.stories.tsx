import type { Meta, StoryObj } from '@storybook/react'
import { PlusIcon, ArrowRightIcon } from '@heroicons/react/20/solid'
import { Button } from '@/src/components/atoms/button'

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: [
        'dark/zinc',
        'light',
        'dark/white',
        'dark',
        'white',
        'zinc',
        'indigo',
        'cyan',
        'red',
        'orange',
        'amber',
        'yellow',
        'lime',
        'green',
        'emerald',
        'teal',
        'sky',
        'blue',
        'violet',
        'purple',
        'fuchsia',
        'pink',
        'rose',
      ],
    },
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Solid: Story = {
  args: {
    children: 'Button',
    color: 'blue',
  },
}

export const Outline: Story = {
  args: {
    children: 'Button',
    outline: true,
  },
}

export const Plain: Story = {
  args: {
    children: 'Button',
    plain: true,
  },
}

export const WithLeadingIcon: Story = {
  args: {
    children: (
      <>
        <PlusIcon data-slot="icon" />
        Add item
      </>
    ),
    color: 'blue',
  },
}

export const WithTrailingIcon: Story = {
  args: {
    children: (
      <>
        Continue
        <ArrowRightIcon data-slot="icon" />
      </>
    ),
    color: 'blue',
  },
}

export const Disabled: Story = {
  args: {
    children: 'Button',
    color: 'blue',
    disabled: true,
  },
}

export const AsLink: Story = {
  args: {
    children: 'Go to GitHub',
    href: 'https://github.com',
    color: 'blue',
  },
}

export const AllColors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button color="dark/zinc">dark/zinc</Button>
      <Button color="light">light</Button>
      <Button color="dark">dark</Button>
      <Button color="white">white</Button>
      <Button color="zinc">zinc</Button>
      <Button color="red">red</Button>
      <Button color="orange">orange</Button>
      <Button color="amber">amber</Button>
      <Button color="yellow">yellow</Button>
      <Button color="lime">lime</Button>
      <Button color="green">green</Button>
      <Button color="emerald">emerald</Button>
      <Button color="teal">teal</Button>
      <Button color="cyan">cyan</Button>
      <Button color="sky">sky</Button>
      <Button color="blue">blue</Button>
      <Button color="indigo">indigo</Button>
      <Button color="violet">violet</Button>
      <Button color="purple">purple</Button>
      <Button color="fuchsia">fuchsia</Button>
      <Button color="pink">pink</Button>
      <Button color="rose">rose</Button>
    </div>
  ),
}
