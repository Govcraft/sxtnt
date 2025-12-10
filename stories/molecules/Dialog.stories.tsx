import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Button } from '@/src/components/atoms/button'
import {
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogActions,
} from '@/src/components/molecules'

const meta: Meta<typeof Dialog> = {
  title: 'Molecules/Dialog',
  component: Dialog,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Dialog>

function DialogDemo({ size = 'lg' }: { size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Dialog</Button>
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} size={size}>
        <DialogTitle>Dialog Title</DialogTitle>
        <DialogDescription>
          This is a description of what this dialog is about. It provides context to the user.
        </DialogDescription>
        <DialogBody>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            This is the body content of the dialog. You can put any content here, including forms,
            lists, or other components.
          </p>
        </DialogBody>
        <DialogActions>
          <Button plain onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button color="blue" onClick={() => setIsOpen(false)}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export const Default: Story = {
  render: () => <DialogDemo />,
}

export const SmallSize: Story = {
  render: () => <DialogDemo size="sm" />,
}

export const LargeSize: Story = {
  render: () => <DialogDemo size="xl" />,
}

function ConfirmationDialog() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button color="red" onClick={() => setIsOpen(true)}>
        Delete Item
      </Button>
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} size="sm">
        <DialogTitle>Delete Item</DialogTitle>
        <DialogDescription>
          Are you sure you want to delete this item? This action cannot be undone.
        </DialogDescription>
        <DialogActions>
          <Button plain onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button color="red" onClick={() => setIsOpen(false)}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export const Confirmation: Story = {
  render: () => <ConfirmationDialog />,
}
