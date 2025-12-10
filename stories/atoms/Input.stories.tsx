import type { Meta, StoryObj } from '@storybook/react'
import { MagnifyingGlassIcon, EnvelopeIcon } from '@heroicons/react/20/solid'
import { Input, InputGroup } from '@/src/components/atoms/input'

const meta: Meta<typeof Input> = {
  title: 'Atoms/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
}

export const WithType: Story = {
  args: {
    type: 'email',
    placeholder: 'email@example.com',
  },
}

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled input',
    disabled: true,
  },
}

export const Invalid: Story = {
  render: () => (
    <Input placeholder="Invalid input" invalid defaultValue="invalid value" />
  ),
}

export const WithLeadingIcon: Story = {
  render: () => (
    <InputGroup>
      <MagnifyingGlassIcon data-slot="icon" />
      <Input placeholder="Search..." />
    </InputGroup>
  ),
}

export const WithTrailingIcon: Story = {
  render: () => (
    <InputGroup>
      <Input type="email" placeholder="email@example.com" />
      <EnvelopeIcon data-slot="icon" />
    </InputGroup>
  ),
}

export const WithBothIcons: Story = {
  render: () => (
    <InputGroup>
      <MagnifyingGlassIcon data-slot="icon" />
      <Input placeholder="Search emails..." />
      <EnvelopeIcon data-slot="icon" />
    </InputGroup>
  ),
}

export const DateInput: Story = {
  args: {
    type: 'date',
  },
}

export const AllTypes: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <Input type="text" placeholder="Text" />
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <Input type="number" placeholder="Number" />
      <Input type="tel" placeholder="Phone" />
      <Input type="url" placeholder="URL" />
      <Input type="search" placeholder="Search" />
      <Input type="date" />
      <Input type="time" />
    </div>
  ),
}
