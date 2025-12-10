import type { Meta, StoryObj } from '@storybook/react'
import { Avatar, AvatarButton } from '@/src/components/atoms/avatar'

const meta: Meta<typeof Avatar> = {
  title: 'Atoms/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Avatar>

export const WithImage: Story = {
  args: {
    src: 'https://github.com/shadcn.png',
    alt: "User's avatar",
    className: 'size-10',
  },
}

export const WithInitials: Story = {
  args: {
    initials: 'JD',
    alt: 'John Doe',
    className: 'size-10 bg-blue-500 text-white',
  },
}

export const Square: Story = {
  args: {
    src: 'https://github.com/shadcn.png',
    alt: "User's avatar",
    square: true,
    className: 'size-10',
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <Avatar src="https://github.com/shadcn.png" className="size-6" alt="Extra small" />
      <Avatar src="https://github.com/shadcn.png" className="size-8" alt="Small" />
      <Avatar src="https://github.com/shadcn.png" className="size-10" alt="Medium" />
      <Avatar src="https://github.com/shadcn.png" className="size-12" alt="Large" />
      <Avatar src="https://github.com/shadcn.png" className="size-16" alt="Extra large" />
    </div>
  ),
}

export const InitialsSizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <Avatar initials="JD" className="size-6 bg-blue-500 text-white" alt="Extra small" />
      <Avatar initials="JD" className="size-8 bg-green-500 text-white" alt="Small" />
      <Avatar initials="JD" className="size-10 bg-violet-500 text-white" alt="Medium" />
      <Avatar initials="JD" className="size-12 bg-amber-500 text-white" alt="Large" />
      <Avatar initials="JD" className="size-16 bg-red-500 text-white" alt="Extra large" />
    </div>
  ),
}

export const AsButton: Story = {
  render: () => (
    <AvatarButton
      src="https://github.com/shadcn.png"
      className="size-10"
      alt="Click me"
      onClick={() => alert('Avatar clicked!')}
    />
  ),
}

export const AsLink: Story = {
  render: () => (
    <AvatarButton
      src="https://github.com/shadcn.png"
      className="size-10"
      alt="Go to profile"
      href="https://github.com"
    />
  ),
}

export const Group: Story = {
  render: () => (
    <div className="flex -space-x-2">
      <Avatar src="https://github.com/shadcn.png" className="size-8 ring-2 ring-white" alt="User 1" />
      <Avatar initials="AB" className="size-8 bg-blue-500 text-white ring-2 ring-white" alt="User 2" />
      <Avatar initials="CD" className="size-8 bg-green-500 text-white ring-2 ring-white" alt="User 3" />
      <Avatar initials="+5" className="size-8 bg-zinc-500 text-white ring-2 ring-white" alt="5 more users" />
    </div>
  ),
}
