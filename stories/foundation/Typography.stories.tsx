import type { Meta, StoryObj } from '@storybook/react'
import { Heading, Subheading } from '@/src/components/atoms/heading'
import { Text, Strong, Code } from '@/src/components/atoms/text'

const meta: Meta = {
  title: 'Foundation/Typography',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# sxtnt Typography System

Based on 16px base with ~1.25 ratio (Major Third).

## Font Families
- **Inter** - UI text (sans-serif)
- **JetBrains Mono** - Code, issue numbers (monospace)
        `,
      },
    },
  },
}

export default meta

export const FontSizes: StoryObj = {
  render: () => (
    <div className="space-y-6">
      <div>
        <Heading level={2}>Font Sizes</Heading>
        <Text className="mt-2">
          Typography scale with corresponding line heights and usage contexts.
        </Text>
      </div>

      <div className="space-y-6">
        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-700">
          <div className="mb-2 flex items-center gap-3">
            <Code>text-xs</Code>
            <Text className="text-xs!">12px / 16px</Text>
          </div>
          <Strong className="text-xs! font-normal!">
            The quick brown fox jumps over the lazy dog. Used for badges, metadata, and timestamps.
          </Strong>
        </div>

        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-700">
          <div className="mb-2 flex items-center gap-3">
            <Code>text-sm</Code>
            <Text className="text-xs!">14px / 20px</Text>
          </div>
          <Strong className="text-sm! font-normal!">
            The quick brown fox jumps over the lazy dog. Used for secondary text, labels, and buttons.
          </Strong>
        </div>

        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-700">
          <div className="mb-2 flex items-center gap-3">
            <Code>text-base</Code>
            <Text className="text-xs!">16px / 24px</Text>
          </div>
          <Strong className="text-base! font-normal!">
            The quick brown fox jumps over the lazy dog. Used for body text and descriptions.
          </Strong>
        </div>

        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-700">
          <div className="mb-2 flex items-center gap-3">
            <Code>text-lg</Code>
            <Text className="text-xs!">18px / 28px</Text>
          </div>
          <Strong className="text-lg! font-normal!">
            The quick brown fox jumps over the lazy dog. Used for card titles.
          </Strong>
        </div>

        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-700">
          <div className="mb-2 flex items-center gap-3">
            <Code>text-xl</Code>
            <Text className="text-xs!">20px / 28px</Text>
          </div>
          <Strong className="text-xl! font-normal!">
            The quick brown fox jumps over the lazy dog. Used for section headers.
          </Strong>
        </div>

        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-700">
          <div className="mb-2 flex items-center gap-3">
            <Code>text-2xl</Code>
            <Text className="text-xs!">24px / 32px</Text>
          </div>
          <Strong className="text-2xl! font-normal!">
            The quick brown fox jumps over the lazy dog. Page titles.
          </Strong>
        </div>

        <div className="pb-4">
          <div className="mb-2 flex items-center gap-3">
            <Code>text-3xl</Code>
            <Text className="text-xs!">30px / 36px</Text>
          </div>
          <Strong className="text-3xl! font-normal!">
            The quick brown fox jumps over the lazy dog.
          </Strong>
        </div>
      </div>
    </div>
  ),
}

export const FontWeights: StoryObj = {
  render: () => (
    <div className="space-y-6">
      <div>
        <Heading level={2}>Font Weights</Heading>
        <Text className="mt-2">
          Font weight scale showing visual differences at the same size (text-xl).
        </Text>
      </div>

      <div className="space-y-6">
        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-700">
          <div className="mb-3 flex items-center gap-3">
            <Code>font-normal</Code>
            <Text className="text-xs!">400</Text>
          </div>
          <Strong className="text-xl! font-normal!">
            The quick brown fox jumps over the lazy dog.
          </Strong>
          <Text className="mt-1 text-xs!">Used for body text and descriptions</Text>
        </div>

        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-700">
          <div className="mb-3 flex items-center gap-3">
            <Code>font-medium</Code>
            <Text className="text-xs!">500</Text>
          </div>
          <Strong className="text-xl!">
            The quick brown fox jumps over the lazy dog.
          </Strong>
          <Text className="mt-1 text-xs!">Used for labels, navigation items, and interactive elements</Text>
        </div>

        <div className="border-b border-zinc-200 pb-4 dark:border-zinc-700">
          <div className="mb-3 flex items-center gap-3">
            <Code>font-semibold</Code>
            <Text className="text-xs!">600</Text>
          </div>
          <Strong className="text-xl! font-semibold!">
            The quick brown fox jumps over the lazy dog.
          </Strong>
          <Text className="mt-1 text-xs!">Used for card titles, subheadings, and emphasis</Text>
        </div>

        <div className="pb-4">
          <div className="mb-3 flex items-center gap-3">
            <Code>font-bold</Code>
            <Text className="text-xs!">700</Text>
          </div>
          <Strong className="text-xl! font-bold!">
            The quick brown fox jumps over the lazy dog.
          </Strong>
          <Text className="mt-1 text-xs!">Used for headings and strong emphasis</Text>
        </div>
      </div>

      {/* Side-by-side comparison */}
      <div className="mt-8">
        <Subheading>Side-by-Side Comparison</Subheading>
        <div className="mt-4 grid grid-cols-4 gap-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <div className="text-center">
            <Strong className="text-lg! font-normal!">Aa</Strong>
            <Text className="mt-1 text-xs!">normal</Text>
          </div>
          <div className="text-center">
            <Strong className="text-lg!">Aa</Strong>
            <Text className="mt-1 text-xs!">medium</Text>
          </div>
          <div className="text-center">
            <Strong className="text-lg! font-semibold!">Aa</Strong>
            <Text className="mt-1 text-xs!">semibold</Text>
          </div>
          <div className="text-center">
            <Strong className="text-lg! font-bold!">Aa</Strong>
            <Text className="mt-1 text-xs!">bold</Text>
          </div>
        </div>
      </div>
    </div>
  ),
}

export const FontFamilies: StoryObj = {
  render: () => (
    <div className="space-y-6">
      <div>
        <Heading level={2}>Font Families</Heading>
      </div>

      <div className="space-y-6">
        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <Text className="mb-2 text-xs! font-medium uppercase">Sans-serif (Inter)</Text>
          <Strong className="block text-lg! font-normal! font-sans">
            The quick brown fox jumps over the lazy dog.
          </Strong>
          <Text className="mt-2 font-sans">
            ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
          </Text>
        </div>

        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <Text className="mb-2 text-xs! font-medium uppercase">Monospace (JetBrains Mono)</Text>
          <Strong className="block text-lg! font-normal! font-mono">
            The quick brown fox jumps over the lazy dog.
          </Strong>
          <Text className="mt-2 font-mono">
            ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
          </Text>
        </div>
      </div>

      <div className="space-y-3">
        <Subheading>Usage Examples</Subheading>
        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <Text>
            Issue number: <Strong className="font-mono font-normal! text-blue-600 dark:text-blue-400">#234</Strong>
          </Text>
          <Text className="mt-2">
            Code reference: <Code>const foo = bar</Code>
          </Text>
        </div>
      </div>
    </div>
  ),
}

export const TextHierarchy: StoryObj = {
  render: () => (
    <div className="space-y-6">
      <div>
        <Heading level={2}>Text Hierarchy</Heading>
        <Text className="mt-2">
          Example of how typography creates visual hierarchy in sxtnt.
        </Text>
      </div>

      <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-700">
        <Heading level={1}>Dashboard</Heading>
        <Text className="mt-1">Last sync: 2 minutes ago</Text>

        <div className="mt-6">
          <Subheading level={2}>Triage Queue (12)</Subheading>
          <div className="mt-3 space-y-3">
            <div className="rounded border border-zinc-200 p-3 dark:border-zinc-700">
              <Strong className="text-sm!">
                <span className="font-mono text-zinc-500">#234</span> Application becomes slow with large datasets
              </Strong>
              <Text className="mt-1 text-xs!">
                Performance • 3 related issues • 2d ago
              </Text>
              <Text className="mt-2">
                &ldquo;Users report timeout when dataset exceeds 10k rows...&rdquo;
              </Text>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
}

export const DesignSystemComponents: StoryObj = {
  name: 'Design System Components',
  render: () => (
    <div className="space-y-6">
      <div>
        <Heading level={2}>Typography Components</Heading>
        <Text className="mt-2">
          These are the actual atom components from the design system.
        </Text>
      </div>

      <div className="space-y-6">
        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <Text className="mb-2 text-xs! font-medium uppercase">Heading</Text>
          <Heading level={1}>Heading Level 1</Heading>
          <Code className="mt-2 inline-block">{'<Heading level={1}>...</Heading>'}</Code>
        </div>

        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <Text className="mb-2 text-xs! font-medium uppercase">Subheading</Text>
          <Subheading level={2}>Subheading Level 2</Subheading>
          <Code className="mt-2 inline-block">{'<Subheading level={2}>...</Subheading>'}</Code>
        </div>

        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <Text className="mb-2 text-xs! font-medium uppercase">Text</Text>
          <Text>This is body text using the Text component. It automatically handles light/dark mode.</Text>
          <Code className="mt-2 inline-block">{'<Text>...</Text>'}</Code>
        </div>

        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <Text className="mb-2 text-xs! font-medium uppercase">Strong</Text>
          <Text>Regular text with <Strong>strong emphasis</Strong> inline.</Text>
          <Code className="mt-2 inline-block">{'<Strong>...</Strong>'}</Code>
        </div>

        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <Text className="mb-2 text-xs! font-medium uppercase">Code</Text>
          <Text>Inline code like <Code>variable</Code> or <Code>function()</Code>.</Text>
          <Code className="mt-2 inline-block">{'<Code>...</Code>'}</Code>
        </div>
      </div>
    </div>
  ),
}
