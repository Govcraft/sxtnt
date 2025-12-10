import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Checkbox, CheckboxGroup, CheckboxField } from '@/src/components/atoms/checkbox'
import { Label, Description } from '@/src/components/atoms/fieldset'

const meta: Meta<typeof Checkbox> = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Checkbox component built on Headless UI. Supports multiple color variants,
indeterminate state, and can be composed with labels and descriptions.

Features:
- Multiple color variants
- Indeterminate state support
- Accessible keyboard navigation
- Dark mode support
- Forced colors mode (high contrast)
        `,
      },
    },
  },
  argTypes: {
    color: {
      control: 'select',
      options: ['dark/zinc', 'dark/white', 'white', 'dark', 'zinc', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Checkbox>

export const Default: Story = {
  render: () => {
    const [checked, setChecked] = useState(false)
    return (
      <CheckboxField>
        <Checkbox checked={checked} onChange={setChecked} />
        <Label>Enable notifications</Label>
      </CheckboxField>
    )
  },
}

export const Checked: Story = {
  render: () => (
    <CheckboxField>
      <Checkbox defaultChecked />
      <Label>I agree to the terms</Label>
    </CheckboxField>
  ),
}

export const WithDescription: Story = {
  render: () => {
    const [checked, setChecked] = useState(false)
    return (
      <CheckboxField>
        <Checkbox checked={checked} onChange={setChecked} />
        <Label>Email notifications</Label>
        <Description>Receive email updates about your account activity.</Description>
      </CheckboxField>
    )
  },
}

export const Indeterminate: Story = {
  render: () => (
    <CheckboxField>
      <Checkbox indeterminate />
      <Label>Select all (some selected)</Label>
    </CheckboxField>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="space-y-4">
      <CheckboxField>
        <Checkbox disabled />
        <Label>Unchecked disabled</Label>
      </CheckboxField>
      <CheckboxField>
        <Checkbox disabled defaultChecked />
        <Label>Checked disabled</Label>
      </CheckboxField>
    </div>
  ),
}

export const ColorVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {(['blue', 'green', 'red', 'amber', 'purple', 'pink', 'cyan', 'dark/zinc'] as const).map((color) => (
        <CheckboxField key={color}>
          <Checkbox color={color} defaultChecked />
          <Label>{color}</Label>
        </CheckboxField>
      ))}
    </div>
  ),
}

export const CheckboxGroupExample: Story = {
  name: 'Checkbox Group',
  render: () => {
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['email'])

    const features = [
      { id: 'email', label: 'Email notifications', description: 'Get notified via email' },
      { id: 'sms', label: 'SMS notifications', description: 'Get notified via SMS' },
      { id: 'push', label: 'Push notifications', description: 'Get notified in the app' },
    ]

    const toggleFeature = (id: string) => {
      setSelectedFeatures(prev =>
        prev.includes(id)
          ? prev.filter(f => f !== id)
          : [...prev, id]
      )
    }

    return (
      <CheckboxGroup>
        {features.map((feature) => (
          <CheckboxField key={feature.id}>
            <Checkbox
              checked={selectedFeatures.includes(feature.id)}
              onChange={() => toggleFeature(feature.id)}
            />
            <Label>{feature.label}</Label>
            <Description>{feature.description}</Description>
          </CheckboxField>
        ))}
      </CheckboxGroup>
    )
  },
}

export const IssueFilters: Story = {
  name: 'sxtnt: Issue Filters',
  render: () => {
    const [filters, setFilters] = useState({
      bugs: true,
      features: true,
      questions: false,
      docs: false,
    })

    const toggleFilter = (key: keyof typeof filters) => {
      setFilters(prev => ({ ...prev, [key]: !prev[key] }))
    }

    return (
      <div className="w-64 rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
        <p className="mb-3 text-sm font-medium text-zinc-900 dark:text-white">Filter by type</p>
        <CheckboxGroup>
          <CheckboxField>
            <Checkbox color="red" checked={filters.bugs} onChange={() => toggleFilter('bugs')} />
            <Label>Bugs</Label>
          </CheckboxField>
          <CheckboxField>
            <Checkbox color="green" checked={filters.features} onChange={() => toggleFilter('features')} />
            <Label>Features</Label>
          </CheckboxField>
          <CheckboxField>
            <Checkbox color="blue" checked={filters.questions} onChange={() => toggleFilter('questions')} />
            <Label>Questions</Label>
          </CheckboxField>
          <CheckboxField>
            <Checkbox color="amber" checked={filters.docs} onChange={() => toggleFilter('docs')} />
            <Label>Documentation</Label>
          </CheckboxField>
        </CheckboxGroup>
      </div>
    )
  },
}
