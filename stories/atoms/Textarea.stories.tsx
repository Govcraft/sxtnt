import type { Meta, StoryObj } from '@storybook/react'
import { Textarea } from '@/src/components/atoms/textarea'
import { Field, Label, Description, ErrorMessage } from '@/src/components/atoms/fieldset'

const meta: Meta<typeof Textarea> = {
  title: 'Atoms/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Multi-line text input component with consistent styling. Provides a native
textarea with enhanced styling for forms and content editing.

Features:
- Resizable by default
- Focus ring styling
- Invalid state styling
- Disabled state
- Placeholder support
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {
  render: () => (
    <Field className="w-80">
      <Label>Description</Label>
      <Textarea placeholder="Enter a description..." />
    </Field>
  ),
}

export const WithDescription: Story = {
  render: () => (
    <Field className="w-80">
      <Label>Bio</Label>
      <Description>Tell us a little about yourself.</Description>
      <Textarea placeholder="I'm a software developer who..." rows={4} />
    </Field>
  ),
}

export const WithDefaultValue: Story = {
  render: () => (
    <Field className="w-80">
      <Label>Notes</Label>
      <Textarea defaultValue="This is some default content that was pre-filled." rows={3} />
    </Field>
  ),
}

export const Invalid: Story = {
  render: () => (
    <Field className="w-80">
      <Label>Feedback</Label>
      <Textarea data-invalid placeholder="Please provide your feedback..." />
      <ErrorMessage>Feedback is required and must be at least 10 characters.</ErrorMessage>
    </Field>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Field className="w-80">
      <Label>Locked Content</Label>
      <Textarea
        disabled
        defaultValue="This content is locked and cannot be edited."
        rows={3}
      />
      <Description>This field has been locked by an administrator.</Description>
    </Field>
  ),
}

export const Resizable: Story = {
  render: () => (
    <Field className="w-80">
      <Label>Comments</Label>
      <Description>You can resize this field by dragging the corner.</Description>
      <Textarea
        placeholder="Write your comments..."
        rows={3}
        className="resize-y"
      />
    </Field>
  ),
}

export const NoResize: Story = {
  name: 'Fixed Size (No Resize)',
  render: () => (
    <Field className="w-80">
      <Label>Fixed Size Input</Label>
      <Textarea
        placeholder="This textarea cannot be resized..."
        rows={4}
        className="resize-none"
      />
    </Field>
  ),
}

export const IssueSummary: Story = {
  name: 'sxtnt: Issue Summary',
  render: () => (
    <Field className="w-96">
      <Label>AI Summary</Label>
      <Description>Edit the AI-generated summary or write your own.</Description>
      <Textarea
        defaultValue="Users report that the application becomes slow when processing large datasets. The issue appears to be related to memory usage and affects datasets with more than 10,000 rows."
        rows={4}
      />
    </Field>
  ),
}

export const GoalDescription: Story = {
  name: 'sxtnt: Goal Description',
  render: () => (
    <Field className="w-96">
      <Label>Goal Description</Label>
      <Description>Describe what this roadmap goal aims to achieve.</Description>
      <Textarea
        placeholder="Describe the goal, its scope, and expected outcomes..."
        rows={5}
      />
    </Field>
  ),
}

export const BulkActionNote: Story = {
  name: 'sxtnt: Bulk Action Note',
  render: () => (
    <Field className="w-80">
      <Label>Note (Optional)</Label>
      <Description>Add a note to explain this bulk action.</Description>
      <Textarea
        placeholder="e.g., Moving all performance-related issues to the v2.0 milestone..."
        rows={3}
      />
    </Field>
  ),
}
