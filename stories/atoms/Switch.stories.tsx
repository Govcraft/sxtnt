import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Switch, SwitchGroup, SwitchField } from '@/src/components/atoms/switch'
import { Label, Description } from '@/src/components/atoms/fieldset'

const meta: Meta<typeof Switch> = {
  title: 'Atoms/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Toggle switch component built on Headless UI. Provides an accessible way to
toggle between two states with smooth animations.

Features:
- Multiple color variants
- Smooth transition animations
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
type Story = StoryObj<typeof Switch>

export const Default: Story = {
  render: () => {
    const [enabled, setEnabled] = useState(false)
    return (
      <SwitchField>
        <Label>Enable notifications</Label>
        <Switch checked={enabled} onChange={setEnabled} />
      </SwitchField>
    )
  },
}

export const Checked: Story = {
  render: () => (
    <SwitchField>
      <Label>Feature enabled</Label>
      <Switch defaultChecked />
    </SwitchField>
  ),
}

export const WithDescription: Story = {
  render: () => {
    const [enabled, setEnabled] = useState(true)
    return (
      <SwitchField>
        <Label>Email notifications</Label>
        <Description>Receive email updates about your account activity.</Description>
        <Switch checked={enabled} onChange={setEnabled} />
      </SwitchField>
    )
  },
}

export const Disabled: Story = {
  render: () => (
    <div className="space-y-4">
      <SwitchField>
        <Label>Disabled off</Label>
        <Switch disabled />
      </SwitchField>
      <SwitchField>
        <Label>Disabled on</Label>
        <Switch disabled defaultChecked />
      </SwitchField>
    </div>
  ),
}

export const ColorVariants: Story = {
  render: () => (
    <div className="space-y-4">
      {(['blue', 'green', 'red', 'amber', 'purple', 'pink', 'cyan', 'dark/zinc'] as const).map((color) => (
        <SwitchField key={color}>
          <Label className="capitalize">{color}</Label>
          <Switch color={color} defaultChecked />
        </SwitchField>
      ))}
    </div>
  ),
}

export const SwitchGroupExample: Story = {
  name: 'Switch Group',
  render: () => {
    const [settings, setSettings] = useState({
      email: true,
      sms: false,
      push: true,
    })

    const toggleSetting = (key: keyof typeof settings) => {
      setSettings(prev => ({ ...prev, [key]: !prev[key] }))
    }

    return (
      <SwitchGroup>
        <SwitchField>
          <Label>Email notifications</Label>
          <Description>Get notified via email</Description>
          <Switch checked={settings.email} onChange={() => toggleSetting('email')} />
        </SwitchField>
        <SwitchField>
          <Label>SMS notifications</Label>
          <Description>Get notified via SMS</Description>
          <Switch checked={settings.sms} onChange={() => toggleSetting('sms')} />
        </SwitchField>
        <SwitchField>
          <Label>Push notifications</Label>
          <Description>Get notified in the app</Description>
          <Switch checked={settings.push} onChange={() => toggleSetting('push')} />
        </SwitchField>
      </SwitchGroup>
    )
  },
}

export const AIFeatureToggles: Story = {
  name: 'sxtnt: AI Feature Toggles',
  render: () => {
    const [features, setFeatures] = useState({
      autoTheme: true,
      summarize: true,
      demandSignal: true,
      duplicateDetection: false,
    })

    const toggleFeature = (key: keyof typeof features) => {
      setFeatures(prev => ({ ...prev, [key]: !prev[key] }))
    }

    return (
      <div className="w-80 rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
        <p className="mb-4 text-sm font-medium text-zinc-900 dark:text-white">AI Features</p>
        <SwitchGroup>
          <SwitchField>
            <Label>Auto-Theme Detection</Label>
            <Description>Automatically cluster related issues</Description>
            <Switch
              color="violet"
              checked={features.autoTheme}
              onChange={() => toggleFeature('autoTheme')}
            />
          </SwitchField>
          <SwitchField>
            <Label>Issue Summarization</Label>
            <Description>Generate AI summaries for long issues</Description>
            <Switch
              color="violet"
              checked={features.summarize}
              onChange={() => toggleFeature('summarize')}
            />
          </SwitchField>
          <SwitchField>
            <Label>Demand Signal Analysis</Label>
            <Description>Calculate issue priority from signals</Description>
            <Switch
              color="violet"
              checked={features.demandSignal}
              onChange={() => toggleFeature('demandSignal')}
            />
          </SwitchField>
          <SwitchField>
            <Label>Duplicate Detection</Label>
            <Description>Flag potential duplicate issues</Description>
            <Switch
              color="violet"
              checked={features.duplicateDetection}
              onChange={() => toggleFeature('duplicateDetection')}
            />
          </SwitchField>
        </SwitchGroup>
      </div>
    )
  },
}
