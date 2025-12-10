import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Radio, RadioGroup, RadioField } from '@/src/components/atoms/radio'
import { Label, Description } from '@/src/components/atoms/fieldset'

const meta: Meta<typeof Radio> = {
  title: 'Atoms/Radio',
  component: Radio,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Radio button component built on Headless UI. Provides accessible single-choice
selection with multiple color variants.

Features:
- Multiple color variants
- Accessible keyboard navigation
- Radio groups with labels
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
type Story = StoryObj<typeof Radio>

export const Default: Story = {
  render: () => {
    const [selected, setSelected] = useState('option1')
    return (
      <RadioGroup value={selected} onChange={setSelected}>
        <RadioField>
          <Radio value="option1" />
          <Label>Option 1</Label>
        </RadioField>
        <RadioField>
          <Radio value="option2" />
          <Label>Option 2</Label>
        </RadioField>
        <RadioField>
          <Radio value="option3" />
          <Label>Option 3</Label>
        </RadioField>
      </RadioGroup>
    )
  },
}

export const WithDescriptions: Story = {
  render: () => {
    const [plan, setPlan] = useState('starter')
    return (
      <RadioGroup value={plan} onChange={setPlan}>
        <RadioField>
          <Radio value="starter" />
          <Label>Starter</Label>
          <Description>Perfect for small projects and individuals.</Description>
        </RadioField>
        <RadioField>
          <Radio value="pro" />
          <Label>Pro</Label>
          <Description>For growing teams and businesses.</Description>
        </RadioField>
        <RadioField>
          <Radio value="enterprise" />
          <Label>Enterprise</Label>
          <Description>Custom solutions for large organizations.</Description>
        </RadioField>
      </RadioGroup>
    )
  },
}

export const Disabled: Story = {
  render: () => {
    const [selected, setSelected] = useState('active')
    return (
      <RadioGroup value={selected} onChange={setSelected}>
        <RadioField>
          <Radio value="active" />
          <Label>Active option</Label>
        </RadioField>
        <RadioField>
          <Radio value="disabled" disabled />
          <Label>Disabled option</Label>
        </RadioField>
        <RadioField>
          <Radio value="another" />
          <Label>Another option</Label>
        </RadioField>
      </RadioGroup>
    )
  },
}

export const ColorVariants: Story = {
  render: () => {
    const [selected, setSelected] = useState('blue')
    return (
      <RadioGroup value={selected} onChange={setSelected}>
        {(['blue', 'green', 'red', 'amber', 'purple', 'pink', 'cyan'] as const).map((color) => (
          <RadioField key={color}>
            <Radio value={color} color={color} />
            <Label className="capitalize">{color}</Label>
          </RadioField>
        ))}
      </RadioGroup>
    )
  },
}

export const PrioritySetting: Story = {
  name: 'sxtnt: Priority Setting',
  render: () => {
    const [priority, setPriority] = useState('medium')
    return (
      <div className="w-72">
        <p className="mb-3 text-sm font-medium text-zinc-900 dark:text-white">Set Priority</p>
        <RadioGroup value={priority} onChange={setPriority}>
          <RadioField>
            <Radio value="critical" color="red" />
            <Label>Critical</Label>
            <Description>Requires immediate attention</Description>
          </RadioField>
          <RadioField>
            <Radio value="high" color="orange" />
            <Label>High</Label>
            <Description>Should be addressed soon</Description>
          </RadioField>
          <RadioField>
            <Radio value="medium" color="amber" />
            <Label>Medium</Label>
            <Description>Normal priority</Description>
          </RadioField>
          <RadioField>
            <Radio value="low" color="green" />
            <Label>Low</Label>
            <Description>Can wait</Description>
          </RadioField>
        </RadioGroup>
      </div>
    )
  },
}

export const SortOrder: Story = {
  name: 'sxtnt: Sort Order',
  render: () => {
    const [sort, setSort] = useState('demand')
    return (
      <div className="w-64 rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
        <p className="mb-3 text-sm font-medium text-zinc-900 dark:text-white">Sort issues by</p>
        <RadioGroup value={sort} onChange={setSort}>
          <RadioField>
            <Radio value="demand" />
            <Label>Demand signal</Label>
          </RadioField>
          <RadioField>
            <Radio value="recent" />
            <Label>Most recent</Label>
          </RadioField>
          <RadioField>
            <Radio value="reactions" />
            <Label>Most reactions</Label>
          </RadioField>
          <RadioField>
            <Radio value="comments" />
            <Label>Most comments</Label>
          </RadioField>
        </RadioGroup>
      </div>
    )
  },
}

export const ThemeViewMode: Story = {
  name: 'sxtnt: Theme View Mode',
  render: () => {
    const [viewMode, setViewMode] = useState('list')
    return (
      <div className="w-64">
        <p className="mb-3 text-sm font-medium text-zinc-900 dark:text-white">View mode</p>
        <RadioGroup value={viewMode} onChange={setViewMode} className="flex gap-4">
          <RadioField className="flex-row-reverse items-center gap-2">
            <Radio value="list" />
            <Label>List</Label>
          </RadioField>
          <RadioField className="flex-row-reverse items-center gap-2">
            <Radio value="grid" />
            <Label>Grid</Label>
          </RadioField>
          <RadioField className="flex-row-reverse items-center gap-2">
            <Radio value="kanban" />
            <Label>Kanban</Label>
          </RadioField>
        </RadioGroup>
      </div>
    )
  },
}
