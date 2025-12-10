import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  Alert,
  AlertTitle,
  AlertDescription,
  AlertBody,
  AlertActions,
} from '@/src/components/molecules'
import { Button } from '@/src/components/atoms/button'
import { Field, Label, Description } from '@/src/components/atoms/fieldset'
import { Input } from '@/src/components/atoms/input'
import { Checkbox, CheckboxField } from '@/src/components/atoms/checkbox'

const meta: Meta<typeof Alert> = {
  title: 'Molecules/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Alert dialog component built on Headless UI Dialog. Used for confirmations,
warnings, and important messages that require user acknowledgment.

Features:
- Multiple size options
- Backdrop with blur effect
- Smooth enter/leave transitions
- Accessible focus management
- Dark mode support
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Alert>

export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Alert</Button>
        <Alert open={isOpen} onClose={() => setIsOpen(false)}>
          <AlertTitle>Alert Title</AlertTitle>
          <AlertDescription>
            This is an alert dialog. It can be used to display important
            information that requires user acknowledgment.
          </AlertDescription>
          <AlertActions>
            <Button plain onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsOpen(false)}>Confirm</Button>
          </AlertActions>
        </Alert>
      </>
    )
  },
}

export const Confirmation: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button color="red" onClick={() => setIsOpen(true)}>Delete Item</Button>
        <Alert open={isOpen} onClose={() => setIsOpen(false)}>
          <AlertTitle>Delete Item?</AlertTitle>
          <AlertDescription>
            Are you sure you want to delete this item? This action cannot be undone.
          </AlertDescription>
          <AlertActions>
            <Button plain onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button color="red" onClick={() => setIsOpen(false)}>Delete</Button>
          </AlertActions>
        </Alert>
      </>
    )
  },
}

export const WithBody: Story = {
  name: 'With Body Content',
  render: () => {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Edit Profile</Button>
        <Alert open={isOpen} onClose={() => setIsOpen(false)} size="lg">
          <AlertTitle>Edit Display Name</AlertTitle>
          <AlertDescription>
            Your display name will be visible to other users.
          </AlertDescription>
          <AlertBody>
            <Field>
              <Label>Display Name</Label>
              <Input placeholder="Enter your name" />
            </Field>
          </AlertBody>
          <AlertActions>
            <Button plain onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsOpen(false)}>Save</Button>
          </AlertActions>
        </Alert>
      </>
    )
  },
}

export const SizeVariants: Story = {
  render: () => {
    const [size, setSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md')
    const [isOpen, setIsOpen] = useState(false)

    return (
      <div className="flex flex-wrap gap-2">
        {(['sm', 'md', 'lg', 'xl'] as const).map((s) => (
          <Button
            key={s}
            outline
            onClick={() => {
              setSize(s)
              setIsOpen(true)
            }}
          >
            {s.toUpperCase()}
          </Button>
        ))}
        <Alert open={isOpen} onClose={() => setIsOpen(false)} size={size}>
          <AlertTitle>Size: {size.toUpperCase()}</AlertTitle>
          <AlertDescription>
            This alert has size set to &quot;{size}&quot;. Different sizes are useful
            for different amounts of content.
          </AlertDescription>
          <AlertActions>
            <Button onClick={() => setIsOpen(false)}>Close</Button>
          </AlertActions>
        </Alert>
      </div>
    )
  },
}

export const DeleteIssue: Story = {
  name: 'sxtnt: Delete Issue',
  render: () => {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button color="red" onClick={() => setIsOpen(true)}>Archive Issue</Button>
        <Alert open={isOpen} onClose={() => setIsOpen(false)}>
          <AlertTitle>Archive Issue #234?</AlertTitle>
          <AlertDescription>
            This will remove the issue from your triage queue. The issue will still
            exist in the repository but won&apos;t appear in sxtnt.
          </AlertDescription>
          <AlertActions>
            <Button plain onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button color="red" onClick={() => setIsOpen(false)}>Archive</Button>
          </AlertActions>
        </Alert>
      </>
    )
  },
}

export const BulkTriageConfirmation: Story = {
  name: 'sxtnt: Bulk Triage Confirmation',
  render: () => {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Mark 5 as Triaged</Button>
        <Alert open={isOpen} onClose={() => setIsOpen(false)} size="lg">
          <AlertTitle>Mark 5 Issues as Triaged?</AlertTitle>
          <AlertDescription>
            The following issues will be marked as triaged and removed from the queue.
          </AlertDescription>
          <AlertBody>
            <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>#234: Application becomes slow with large datasets</li>
              <li>#231: Windows: Path separator causes import failures</li>
              <li>#228: Add export to CSV functionality</li>
              <li>#225: Improve error messages for validation</li>
              <li>#222: Update documentation for new API</li>
            </ul>
          </AlertBody>
          <AlertActions>
            <Button plain onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsOpen(false)}>Mark as Triaged</Button>
          </AlertActions>
        </Alert>
      </>
    )
  },
}

export const AddToTheme: Story = {
  name: 'sxtnt: Add to Theme',
  render: () => {
    const [isOpen, setIsOpen] = useState(false)
    const [selected, setSelected] = useState<string[]>(['performance'])

    const toggleTheme = (id: string) => {
      setSelected(prev =>
        prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
      )
    }

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Add to Theme</Button>
        <Alert open={isOpen} onClose={() => setIsOpen(false)} size="lg">
          <AlertTitle>Add to Theme</AlertTitle>
          <AlertDescription>
            Select one or more themes to add issue #234 to.
          </AlertDescription>
          <AlertBody>
            <div className="space-y-3">
              <CheckboxField>
                <Checkbox
                  color="violet"
                  checked={selected.includes('performance')}
                  onChange={() => toggleTheme('performance')}
                />
                <Label>Performance Issues</Label>
                <Description>8 issues • 92% confidence</Description>
              </CheckboxField>
              <CheckboxField>
                <Checkbox
                  color="violet"
                  checked={selected.includes('memory')}
                  onChange={() => toggleTheme('memory')}
                />
                <Label>Memory Management</Label>
                <Description>5 issues • 78% confidence</Description>
              </CheckboxField>
              <CheckboxField>
                <Checkbox
                  color="violet"
                  checked={selected.includes('data')}
                  onChange={() => toggleTheme('data')}
                />
                <Label>Data Processing</Label>
                <Description>3 issues • 65% confidence</Description>
              </CheckboxField>
            </div>
          </AlertBody>
          <AlertActions>
            <Button plain onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsOpen(false)}>
              Add to {selected.length} Theme{selected.length !== 1 ? 's' : ''}
            </Button>
          </AlertActions>
        </Alert>
      </>
    )
  },
}

export const AIFeatureWarning: Story = {
  name: 'sxtnt: AI Feature Warning',
  render: () => {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Enable AI Features</Button>
        <Alert open={isOpen} onClose={() => setIsOpen(false)} size="lg">
          <AlertTitle>Enable AI Features?</AlertTitle>
          <AlertDescription>
            AI features will analyze your repository&apos;s issues to provide:
          </AlertDescription>
          <AlertBody>
            <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>Automatic issue summarization</li>
              <li>Theme detection and clustering</li>
              <li>Demand signal analysis</li>
              <li>Duplicate issue detection</li>
            </ul>
            <div className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">
              <strong>Note:</strong> Issue content will be sent to our AI service
              for processing. This may include sensitive information.
            </div>
          </AlertBody>
          <AlertActions>
            <Button plain onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button color="violet" onClick={() => setIsOpen(false)}>Enable AI</Button>
          </AlertActions>
        </Alert>
      </>
    )
  },
}
