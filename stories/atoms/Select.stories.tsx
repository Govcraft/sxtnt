import type { Meta, StoryObj } from '@storybook/react'
import { Select } from '@/src/components/atoms/select'
import { Field, Label, Description, ErrorMessage } from '@/src/components/atoms/fieldset'

const meta: Meta<typeof Select> = {
  title: 'Atoms/Select',
  component: Select,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Native select component with custom styling. Provides a consistent appearance
across browsers while maintaining native accessibility and behavior.

Features:
- Custom styled dropdown arrow
- Focus ring styling
- Invalid state styling
- Disabled state
- Multiple select support
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Select>

export const Default: Story = {
  render: () => (
    <Field className="w-64">
      <Label>Country</Label>
      <Select>
        <option value="">Select a country</option>
        <option value="us">United States</option>
        <option value="uk">United Kingdom</option>
        <option value="ca">Canada</option>
        <option value="au">Australia</option>
      </Select>
    </Field>
  ),
}

export const WithDescription: Story = {
  render: () => (
    <Field className="w-64">
      <Label>Timezone</Label>
      <Description>Select your local timezone for accurate scheduling.</Description>
      <Select>
        <option value="">Select a timezone</option>
        <option value="pst">Pacific Time (PT)</option>
        <option value="mst">Mountain Time (MT)</option>
        <option value="cst">Central Time (CT)</option>
        <option value="est">Eastern Time (ET)</option>
      </Select>
    </Field>
  ),
}

export const Invalid: Story = {
  render: () => (
    <Field className="w-64">
      <Label>Priority</Label>
      <Select data-invalid>
        <option value="">Select priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </Select>
      <ErrorMessage>Please select a priority level.</ErrorMessage>
    </Field>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Field className="w-64">
      <Label>Status</Label>
      <Select disabled defaultValue="locked">
        <option value="locked">Locked</option>
      </Select>
      <Description>This field is locked and cannot be changed.</Description>
    </Field>
  ),
}

export const MultipleSelect: Story = {
  name: 'Multiple Select',
  render: () => (
    <Field className="w-64">
      <Label>Languages</Label>
      <Description>Select all languages you speak.</Description>
      <Select multiple className="h-32">
        <option value="en">English</option>
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="de">German</option>
        <option value="it">Italian</option>
        <option value="pt">Portuguese</option>
        <option value="zh">Chinese</option>
        <option value="ja">Japanese</option>
      </Select>
    </Field>
  ),
}

export const WithOptgroups: Story = {
  name: 'With Option Groups',
  render: () => (
    <Field className="w-64">
      <Label>Category</Label>
      <Select>
        <option value="">Select a category</option>
        <optgroup label="Development">
          <option value="bug">Bug Report</option>
          <option value="feature">Feature Request</option>
          <option value="enhancement">Enhancement</option>
        </optgroup>
        <optgroup label="Support">
          <option value="question">Question</option>
          <option value="help">Help Wanted</option>
          <option value="docs">Documentation</option>
        </optgroup>
        <optgroup label="Meta">
          <option value="discussion">Discussion</option>
          <option value="announcement">Announcement</option>
        </optgroup>
      </Select>
    </Field>
  ),
}

export const IssueTypeSelector: Story = {
  name: 'sxtnt: Issue Type Selector',
  render: () => (
    <Field className="w-72">
      <Label>Issue Type</Label>
      <Description>Categorize this issue for better organization.</Description>
      <Select defaultValue="bug">
        <option value="">Select type...</option>
        <optgroup label="Problems">
          <option value="bug">🐛 Bug</option>
          <option value="security">🔒 Security Issue</option>
          <option value="regression">📉 Regression</option>
        </optgroup>
        <optgroup label="Improvements">
          <option value="feature">✨ Feature Request</option>
          <option value="enhancement">🔧 Enhancement</option>
          <option value="performance">⚡ Performance</option>
        </optgroup>
        <optgroup label="Information">
          <option value="question">❓ Question</option>
          <option value="docs">📚 Documentation</option>
        </optgroup>
      </Select>
    </Field>
  ),
}

export const DemandSignalSelector: Story = {
  name: 'sxtnt: Demand Signal Selector',
  render: () => (
    <Field className="w-64">
      <Label>Demand Signal</Label>
      <Description>Override the calculated demand signal.</Description>
      <Select defaultValue="">
        <option value="">Auto-detect</option>
        <option value="critical">🔴 Critical</option>
        <option value="high">🟠 High</option>
        <option value="medium">🟡 Medium</option>
        <option value="low">🟢 Low</option>
      </Select>
    </Field>
  ),
}
