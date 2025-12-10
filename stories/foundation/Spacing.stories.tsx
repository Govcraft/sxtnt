import type { Meta, StoryObj } from '@storybook/react'
import { Heading, Subheading } from '@/src/components/atoms/heading'
import { Text, Code } from '@/src/components/atoms/text'

const meta: Meta = {
  title: 'Foundation/Spacing',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# sxtnt Spacing System

Based on 4px base unit. Used for padding, margin, and gap.
        `,
      },
    },
  },
}

export default meta

const spacingScale = [
  { token: 'spacing-0', value: '0px', description: 'Reset' },
  { token: 'spacing-0.5', value: '2px', description: 'Micro spacing' },
  { token: 'spacing-1', value: '4px', description: 'Tight internal padding' },
  { token: 'spacing-1.5', value: '6px', description: 'Icon-text gap' },
  { token: 'spacing-2', value: '8px', description: 'Standard internal padding' },
  { token: 'spacing-2.5', value: '10px', description: 'Comfortable spacing' },
  { token: 'spacing-3', value: '12px', description: 'Card internal padding' },
  { token: 'spacing-4', value: '16px', description: 'Section padding, card gap' },
  { token: 'spacing-5', value: '20px', description: 'Large internal padding' },
  { token: 'spacing-6', value: '24px', description: 'Card padding' },
  { token: 'spacing-8', value: '32px', description: 'Section gap' },
  { token: 'spacing-10', value: '40px', description: 'Large section gap' },
  { token: 'spacing-12', value: '48px', description: 'Page section spacing' },
  { token: 'spacing-16', value: '64px', description: 'Major section spacing' },
]

export const SpacingScale: StoryObj = {
  render: () => (
    <div className="space-y-6">
      <div>
        <Heading level={2}>Spacing Scale</Heading>
        <Text className="mt-2">
          Based on 4px base unit following Tailwind conventions.
        </Text>
      </div>

      <div className="space-y-3">
        {spacingScale.map((item) => (
          <div key={item.token} className="flex items-center gap-4">
            <Code className="w-20">{item.token.replace('spacing-', '')}</Code>
            <Text className="w-16 text-xs!">{item.value}</Text>
            <div
              className="h-4 bg-blue-500"
              style={{ width: item.value }}
            />
            <Text className="text-xs!">{item.description}</Text>
          </div>
        ))}
      </div>
    </div>
  ),
}

export const ComponentSpacing: StoryObj = {
  render: () => (
    <div className="space-y-8">
      <div>
        <Heading level={2}>Component Spacing</Heading>
        <Text className="mt-2">
          Common spacing patterns used in sxtnt components.
        </Text>
      </div>

      {/* Button */}
      <div className="space-y-3">
        <Subheading>Button</Subheading>
        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <div className="flex items-center gap-4">
            <button className="rounded-lg bg-blue-500 px-3 py-1.5 text-sm font-medium text-white">
              Small (py-1.5, px-3)
            </button>
            <button className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white">
              Medium (py-2, px-4)
            </button>
            <button className="rounded-lg bg-blue-500 px-6 py-3 text-sm font-medium text-white">
              Large (py-3, px-6)
            </button>
          </div>
        </div>
      </div>

      {/* Card */}
      <div className="space-y-3">
        <Subheading>Card</Subheading>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-700">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <Text className="font-medium">Card with p-6 (24px)</Text>
            </div>
            <div className="mt-4 h-16 rounded bg-zinc-100 dark:bg-zinc-800" />
          </div>
        </div>
      </div>

      {/* Section */}
      <div className="space-y-3">
        <Subheading>Section Layout</Subheading>
        <div className="space-y-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <div className="h-8 rounded bg-zinc-200 dark:bg-zinc-700" />
          <Text className="text-center text-xs!">gap-4 (16px) between items</Text>
          <div className="h-8 rounded bg-zinc-200 dark:bg-zinc-700" />
        </div>
      </div>

      {/* Page */}
      <div className="space-y-3">
        <Subheading>Page Layout</Subheading>
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-700">
          <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-700">
            <Text className="text-xs!">px-6 (24px) page padding</Text>
          </div>
          <div className="space-y-8 p-6">
            <div className="h-12 rounded bg-zinc-100 dark:bg-zinc-800" />
            <Text className="text-center text-xs!">space-y-8 (32px) between sections</Text>
            <div className="h-12 rounded bg-zinc-100 dark:bg-zinc-800" />
          </div>
        </div>
      </div>
    </div>
  ),
}

export const BorderRadius: StoryObj = {
  render: () => (
    <div className="space-y-6">
      <div>
        <Heading level={2}>Border Radius Scale</Heading>
      </div>

      <div className="flex flex-wrap gap-6">
        <div className="text-center">
          <div className="mb-2 h-16 w-16 rounded-sm border border-zinc-300 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
          <Text className="text-xs!">rounded-sm (2px)</Text>
        </div>
        <div className="text-center">
          <div className="mb-2 h-16 w-16 rounded border border-zinc-300 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
          <Text className="text-xs!">rounded (4px)</Text>
        </div>
        <div className="text-center">
          <div className="mb-2 h-16 w-16 rounded-md border border-zinc-300 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
          <Text className="text-xs!">rounded-md (6px)</Text>
        </div>
        <div className="text-center">
          <div className="mb-2 h-16 w-16 rounded-lg border border-zinc-300 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
          <Text className="text-xs!">rounded-lg (8px)</Text>
        </div>
        <div className="text-center">
          <div className="mb-2 h-16 w-16 rounded-xl border border-zinc-300 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
          <Text className="text-xs!">rounded-xl (12px)</Text>
        </div>
        <div className="text-center">
          <div className="mb-2 h-16 w-16 rounded-full border border-zinc-300 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
          <Text className="text-xs!">rounded-full</Text>
        </div>
      </div>

      <div className="mt-6 space-y-2">
        <Subheading>Usage</Subheading>
        <ul className="space-y-1">
          <li><Text className="text-sm!"><Code>rounded-sm</Code> (2px) - Badges (subtle)</Text></li>
          <li><Text className="text-sm!"><Code>rounded</Code> (4px) - Buttons, inputs</Text></li>
          <li><Text className="text-sm!"><Code>rounded-md</Code> (6px) - Cards, dropdowns</Text></li>
          <li><Text className="text-sm!"><Code>rounded-lg</Code> (8px) - Modals, larger cards</Text></li>
          <li><Text className="text-sm!"><Code>rounded-full</Code> - Avatars, pills</Text></li>
        </ul>
      </div>
    </div>
  ),
}

export const Shadows: StoryObj = {
  render: () => (
    <div className="space-y-6">
      <div>
        <Heading level={2}>Shadow / Elevation</Heading>
        <Text className="mt-2">
          Shadows provide depth and hierarchy. In dark mode, use ring/border for elevation instead of shadows.
        </Text>
      </div>

      {/* Light mode showcase with explicit light background */}
      <div className="rounded-xl bg-zinc-100 p-8 dark:bg-zinc-800/50">
        <Subheading className="mb-6">Light Mode Shadows</Subheading>
        <div className="flex flex-wrap gap-8">
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-white ring-1 ring-zinc-200" />
            <Text className="text-xs!">ring only</Text>
          </div>
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-white shadow-sm" />
            <Text className="text-xs!">shadow-sm</Text>
          </div>
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-white shadow" />
            <Text className="text-xs!">shadow</Text>
          </div>
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-white shadow-md" />
            <Text className="text-xs!">shadow-md</Text>
          </div>
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-white shadow-lg" />
            <Text className="text-xs!">shadow-lg</Text>
          </div>
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-white shadow-xl" />
            <Text className="text-xs!">shadow-xl</Text>
          </div>
        </div>
      </div>

      {/* Dark mode showcase - using rings for elevation */}
      <div className="rounded-xl bg-zinc-900 p-8">
        <p className="mb-6 text-sm font-semibold text-zinc-300">Dark Mode Elevation (ring-based)</p>
        <div className="flex flex-wrap gap-8">
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-zinc-800" />
            <span className="text-xs text-zinc-500">base</span>
          </div>
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-zinc-800 ring-1 ring-white/5" />
            <span className="text-xs text-zinc-500">ring-white/5</span>
          </div>
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-zinc-800 ring-1 ring-white/10" />
            <span className="text-xs text-zinc-500">ring-white/10</span>
          </div>
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-zinc-700 ring-1 ring-white/10" />
            <span className="text-xs text-zinc-500">bg-zinc-700 + ring</span>
          </div>
          <div className="text-center">
            <div className="mb-3 h-20 w-32 rounded-lg bg-zinc-800 ring-1 ring-white/15 shadow-xl shadow-black/20" />
            <span className="text-xs text-zinc-500">ring + shadow</span>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-2">
        <Subheading>Usage Guidelines</Subheading>
        <ul className="space-y-1">
          <li><Text className="text-sm!"><Code>shadow-sm</Code> - Cards at rest, subtle elevation</Text></li>
          <li><Text className="text-sm!"><Code>shadow</Code> - Cards on hover, interactive elements</Text></li>
          <li><Text className="text-sm!"><Code>shadow-md</Code> - Dropdowns, popovers</Text></li>
          <li><Text className="text-sm!"><Code>shadow-lg</Code> - Modals, dialogs</Text></li>
          <li><Text className="text-sm!"><Code>shadow-xl</Code> - Floating panels, command palette</Text></li>
        </ul>
        <div className="mt-4 rounded-md bg-amber-50 p-3 dark:bg-amber-500/10">
          <Text className="text-sm! text-amber-800 dark:text-amber-200">
            <strong>Dark mode tip:</strong> Use <Code>ring-white/10</Code> and lighter background colors instead of shadows for elevation in dark mode.
          </Text>
        </div>
      </div>
    </div>
  ),
}
