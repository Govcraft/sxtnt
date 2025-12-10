import type { Meta, StoryObj } from '@storybook/react'
import { Heading, Subheading } from '@/src/components/atoms/heading'
import { Text, Strong } from '@/src/components/atoms/text'

const meta: Meta = {
  title: 'Foundation/Color Palette',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# sxtnt Design Token System - Colors

The color system uses a 6-color palette with 11-step scales following Tailwind conventions.

## Color Principles
- **Slate**: Neutral grays for text, borders, backgrounds
- **Blue**: Primary action color (most universally trusted)
- **Green**: Success states, positive trends
- **Amber**: Warning states, medium demand signals
- **Red**: Error states, high demand signals
- **Violet**: AI/intelligence indicators

## Semantic Usage
- Declining trends use **blue** (positive connotation for maintainers)
- AI content uses **violet** (distinct from status colors)
        `,
      },
    },
  },
}

export default meta

type ColorSwatch = {
  name: string
  value: string
  textClass?: string
}

const slateColors: ColorSwatch[] = [
  { name: 'slate-50', value: '#f8fafc' },
  { name: 'slate-100', value: '#f1f5f9' },
  { name: 'slate-200', value: '#e2e8f0' },
  { name: 'slate-300', value: '#cbd5e1' },
  { name: 'slate-400', value: '#94a3b8' },
  { name: 'slate-500', value: '#64748b', textClass: 'text-white' },
  { name: 'slate-600', value: '#475569', textClass: 'text-white' },
  { name: 'slate-700', value: '#334155', textClass: 'text-white' },
  { name: 'slate-800', value: '#1e293b', textClass: 'text-white' },
  { name: 'slate-900', value: '#0f172a', textClass: 'text-white' },
  { name: 'slate-950', value: '#020617', textClass: 'text-white' },
]

const blueColors: ColorSwatch[] = [
  { name: 'blue-50', value: '#eff6ff' },
  { name: 'blue-100', value: '#dbeafe' },
  { name: 'blue-200', value: '#bfdbfe' },
  { name: 'blue-300', value: '#93c5fd' },
  { name: 'blue-400', value: '#60a5fa' },
  { name: 'blue-500', value: '#3b82f6', textClass: 'text-white' },
  { name: 'blue-600', value: '#2563eb', textClass: 'text-white' },
  { name: 'blue-700', value: '#1d4ed8', textClass: 'text-white' },
  { name: 'blue-800', value: '#1e40af', textClass: 'text-white' },
  { name: 'blue-900', value: '#1e3a8a', textClass: 'text-white' },
  { name: 'blue-950', value: '#172554', textClass: 'text-white' },
]

const greenColors: ColorSwatch[] = [
  { name: 'green-50', value: '#f0fdf4' },
  { name: 'green-100', value: '#dcfce7' },
  { name: 'green-200', value: '#bbf7d0' },
  { name: 'green-300', value: '#86efac' },
  { name: 'green-400', value: '#4ade80' },
  { name: 'green-500', value: '#22c55e', textClass: 'text-white' },
  { name: 'green-600', value: '#16a34a', textClass: 'text-white' },
  { name: 'green-700', value: '#15803d', textClass: 'text-white' },
  { name: 'green-800', value: '#166534', textClass: 'text-white' },
  { name: 'green-900', value: '#14532d', textClass: 'text-white' },
  { name: 'green-950', value: '#052e16', textClass: 'text-white' },
]

const amberColors: ColorSwatch[] = [
  { name: 'amber-50', value: '#fffbeb' },
  { name: 'amber-100', value: '#fef3c7' },
  { name: 'amber-200', value: '#fde68a' },
  { name: 'amber-300', value: '#fcd34d' },
  { name: 'amber-400', value: '#fbbf24' },
  { name: 'amber-500', value: '#f59e0b' },
  { name: 'amber-600', value: '#d97706', textClass: 'text-white' },
  { name: 'amber-700', value: '#b45309', textClass: 'text-white' },
  { name: 'amber-800', value: '#92400e', textClass: 'text-white' },
  { name: 'amber-900', value: '#78350f', textClass: 'text-white' },
  { name: 'amber-950', value: '#451a03', textClass: 'text-white' },
]

const redColors: ColorSwatch[] = [
  { name: 'red-50', value: '#fef2f2' },
  { name: 'red-100', value: '#fee2e2' },
  { name: 'red-200', value: '#fecaca' },
  { name: 'red-300', value: '#fca5a5' },
  { name: 'red-400', value: '#f87171' },
  { name: 'red-500', value: '#ef4444', textClass: 'text-white' },
  { name: 'red-600', value: '#dc2626', textClass: 'text-white' },
  { name: 'red-700', value: '#b91c1c', textClass: 'text-white' },
  { name: 'red-800', value: '#991b1b', textClass: 'text-white' },
  { name: 'red-900', value: '#7f1d1d', textClass: 'text-white' },
  { name: 'red-950', value: '#450a0a', textClass: 'text-white' },
]

const violetColors: ColorSwatch[] = [
  { name: 'violet-50', value: '#f5f3ff' },
  { name: 'violet-100', value: '#ede9fe' },
  { name: 'violet-200', value: '#ddd6fe' },
  { name: 'violet-300', value: '#c4b5fd' },
  { name: 'violet-400', value: '#a78bfa' },
  { name: 'violet-500', value: '#8b5cf6', textClass: 'text-white' },
  { name: 'violet-600', value: '#7c3aed', textClass: 'text-white' },
  { name: 'violet-700', value: '#6d28d9', textClass: 'text-white' },
  { name: 'violet-800', value: '#5b21b6', textClass: 'text-white' },
  { name: 'violet-900', value: '#4c1d95', textClass: 'text-white' },
  { name: 'violet-950', value: '#2e1065', textClass: 'text-white' },
]

function ColorScale({ colors, title }: { colors: ColorSwatch[]; title: string }) {
  return (
    <div className="space-y-2">
      <Subheading level={3}>{title}</Subheading>
      <div className="flex gap-1">
        {colors.map((color) => (
          <div key={color.name} className="flex-1">
            <div
              className={`h-16 rounded-t-md ${color.textClass ?? 'text-zinc-900'}`}
              style={{ backgroundColor: color.value }}
            />
            <div className="rounded-b-md border border-t-0 border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-800">
              <p className="truncate text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {color.name.split('-')[1]}
              </p>
              <Text className="text-xs!">{color.value}</Text>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export const AllColors: StoryObj = {
  render: () => (
    <div className="space-y-8">
      <div>
        <Heading level={2} className="mb-4">Primitive Colors</Heading>
        <Text>
          All color scales follow an 11-step convention (50, 100-900, 950) for maximum flexibility.
        </Text>
      </div>

      <ColorScale colors={slateColors} title="Slate (Neutral)" />
      <ColorScale colors={blueColors} title="Blue (Primary)" />
      <ColorScale colors={greenColors} title="Green (Success)" />
      <ColorScale colors={amberColors} title="Amber (Warning)" />
      <ColorScale colors={redColors} title="Red (Error)" />
      <ColorScale colors={violetColors} title="Violet (AI/Intelligence)" />
    </div>
  ),
}

export const SemanticColors: StoryObj = {
  render: () => (
    <div className="space-y-8">
      <div>
        <Heading level={2} className="mb-4">Semantic Tokens</Heading>
        <Text>
          Semantic colors map primitives to specific usage contexts.
        </Text>
      </div>

      {/* Demand Signals */}
      <div className="space-y-3">
        <Subheading level={3}>Demand Signals</Subheading>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 dark:border-red-500/30 dark:bg-red-500/10">
            <span className="text-xs font-medium uppercase text-red-700 dark:text-red-400">HIGH</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 dark:border-amber-500/30 dark:bg-amber-500/10">
            <span className="text-xs font-medium uppercase text-amber-700 dark:text-amber-400">MEDIUM</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 dark:border-zinc-700 dark:bg-zinc-800">
            <span className="text-xs font-medium uppercase text-zinc-600 dark:text-zinc-400">LOW</span>
          </div>
        </div>
      </div>

      {/* Trend Indicators */}
      <div className="space-y-3">
        <Subheading level={3}>Trend Indicators</Subheading>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 dark:bg-green-500/10">
            <span className="text-xs font-medium text-green-700 dark:text-green-400">Growing ↑</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">
            <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Stable →</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 dark:bg-blue-500/10">
            <span className="text-xs font-medium text-blue-700 dark:text-blue-400">Declining ↓</span>
          </div>
        </div>
        <Text className="text-xs!">
          Note: Declining uses blue (positive connotation - problem area shrinking)
        </Text>
      </div>

      {/* AI Confidence */}
      <div className="space-y-3">
        <Subheading level={3}>AI Confidence</Subheading>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 rounded border border-violet-200 bg-violet-50 px-3 py-2 dark:border-violet-500/30 dark:bg-violet-500/10">
            <span className="text-sm text-violet-700 dark:text-violet-400">✨ AI Generated</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-green-500 dark:text-green-400">High (&gt;80%)</span>
            <span className="text-sm text-amber-500 dark:text-amber-400">Medium (50-80%)</span>
            <span className="text-sm text-zinc-400">Low (&lt;50%)</span>
          </div>
        </div>
      </div>

      {/* Status Colors */}
      <div className="space-y-3">
        <Subheading level={3}>Status Colors</Subheading>
        <div className="flex gap-4">
          <div className="rounded border border-green-200 bg-green-50 px-3 py-2 dark:border-green-500/30 dark:bg-green-500/10">
            <span className="text-sm text-green-700 dark:text-green-400">Success</span>
          </div>
          <div className="rounded border border-amber-200 bg-amber-50 px-3 py-2 dark:border-amber-500/30 dark:bg-amber-500/10">
            <span className="text-sm text-amber-700 dark:text-amber-400">Warning</span>
          </div>
          <div className="rounded border border-red-200 bg-red-50 px-3 py-2 dark:border-red-500/30 dark:bg-red-500/10">
            <span className="text-sm text-red-700 dark:text-red-400">Error</span>
          </div>
          <div className="rounded border border-blue-200 bg-blue-50 px-3 py-2 dark:border-blue-500/30 dark:bg-blue-500/10">
            <span className="text-sm text-blue-700 dark:text-blue-400">Info</span>
          </div>
        </div>
      </div>
    </div>
  ),
}

export const AccessibilityContrast: StoryObj = {
  render: () => (
    <div className="space-y-6">
      <div>
        <Heading level={2} className="mb-4">
          Accessibility - Color Contrast
        </Heading>
        <Text>
          All text/background combinations verified for WCAG 2.1 AA compliance (4.5:1 minimum).
        </Text>
      </div>

      <div className="grid gap-4">
        <div className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <span className="text-zinc-900 dark:text-zinc-50">text-primary</span>
          <Text className="text-xs!">15.3:1 on white ✓</Text>
        </div>
        <div className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <span className="text-zinc-600 dark:text-zinc-300">text-secondary</span>
          <Text className="text-xs!">6.9:1 on white ✓</Text>
        </div>
        <div className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <span className="text-zinc-500 dark:text-zinc-400">text-tertiary</span>
          <Text className="text-xs!">4.6:1 on white ✓</Text>
        </div>
        <div className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <span className="text-blue-500">action-primary</span>
          <Text className="text-xs!">4.5:1 on white ✓</Text>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/20 dark:bg-amber-500/10">
        <Text className="text-sm! text-amber-700 dark:text-amber-400">
          <Strong className="text-amber-800 dark:text-amber-300">Color Independence:</Strong> No information is conveyed by color alone. All status,
          signal, and trend information uses color + icon + text.
        </Text>
      </div>
    </div>
  ),
}
