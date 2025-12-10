import type { Meta, StoryObj } from '@storybook/react'
import { Kbd, KbdCombo, KeySymbols } from '@/src/components/atoms/kbd'

const meta: Meta<typeof Kbd> = {
  title: 'Atoms/Kbd',
  component: Kbd,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Keyboard shortcut indicator component for displaying keyboard shortcuts and key combinations.

## Design Specification

Per \`screen-mockups-sxtnt.md\` §5.1 (Search Modal):

- **Font**: \`text-xs\` monospace
- **Background**: \`slate-100\` (light mode), \`zinc-700\` (dark mode)
- **Border-radius**: \`rounded\`
- **Padding**: \`px-1\`
- **Shadow**: Subtle bottom shadow for 3D keycap effect

## Usage Examples

The Kbd component is used throughout Sextant for:
- Command palette triggers: \`⌘K\`
- Navigation shortcuts: \`⌘T\` (Go to Themes)
- Search modal shortcuts
- Keyboard accessibility hints

## Key Symbols

Import \`KeySymbols\` for common keyboard symbols:

\`\`\`tsx
import { KeySymbols } from '@/components/atoms/kbd'

// macOS symbols
KeySymbols.cmd      // ⌘
KeySymbols.option   // ⌥
KeySymbols.shift    // ⇧
KeySymbols.control  // ⌃

// Arrows
KeySymbols.up       // ↑
KeySymbols.down     // ↓
\`\`\`

## Accessibility

- Uses semantic \`<kbd>\` HTML element
- \`KbdCombo\` includes \`aria-label\` for screen readers
- High contrast in both light and dark modes
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md'],
      description: 'Size of the keyboard indicator',
    },
    variant: {
      control: 'select',
      options: ['default', 'outline', 'subtle'],
      description: 'Visual variant',
    },
    mono: {
      control: 'boolean',
      description: 'Use monospace font',
    },
  },
}

export default meta
type Story = StoryObj<typeof Kbd>

// ============================================================================
// Basic Usage
// ============================================================================

export const Default: Story = {
  args: {
    children: '⌘K',
  },
}

export const SingleKey: Story = {
  args: {
    children: 'K',
  },
}

export const ModifierKey: Story = {
  args: {
    children: '⌘',
  },
}

export const TextKey: Story = {
  args: {
    children: 'Esc',
  },
}

// ============================================================================
// Sizes
// ============================================================================

export const SizeXs: Story = {
  name: 'Size: Extra Small',
  args: {
    children: '⌘K',
    size: 'xs',
  },
}

export const SizeSm: Story = {
  name: 'Size: Small (default)',
  args: {
    children: '⌘K',
    size: 'sm',
  },
}

export const SizeMd: Story = {
  name: 'Size: Medium',
  args: {
    children: '⌘K',
    size: 'md',
  },
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="text-center">
        <p className="mb-2 text-xs font-medium text-zinc-500">xs</p>
        <Kbd size="xs">⌘K</Kbd>
      </div>
      <div className="text-center">
        <p className="mb-2 text-xs font-medium text-zinc-500">sm</p>
        <Kbd size="sm">⌘K</Kbd>
      </div>
      <div className="text-center">
        <p className="mb-2 text-xs font-medium text-zinc-500">md</p>
        <Kbd size="md">⌘K</Kbd>
      </div>
    </div>
  ),
}

// ============================================================================
// Variants
// ============================================================================

export const VariantDefault: Story = {
  name: 'Variant: Default',
  args: {
    children: '⌘K',
    variant: 'default',
  },
}

export const VariantOutline: Story = {
  name: 'Variant: Outline',
  args: {
    children: '⌘K',
    variant: 'outline',
  },
}

export const VariantSubtle: Story = {
  name: 'Variant: Subtle',
  args: {
    children: '⌘K',
    variant: 'subtle',
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="text-center">
        <p className="mb-2 text-xs font-medium text-zinc-500">default</p>
        <Kbd variant="default">⌘K</Kbd>
      </div>
      <div className="text-center">
        <p className="mb-2 text-xs font-medium text-zinc-500">outline</p>
        <Kbd variant="outline">⌘K</Kbd>
      </div>
      <div className="text-center">
        <p className="mb-2 text-xs font-medium text-zinc-500">subtle</p>
        <Kbd variant="subtle">⌘K</Kbd>
      </div>
    </div>
  ),
}

// ============================================================================
// Key Combinations (KbdCombo)
// ============================================================================

export const CombinationSimple: Story = {
  name: 'Combination: Simple',
  render: () => <KbdCombo keys={['⌘', 'K']} />,
}

export const CombinationTriple: Story = {
  name: 'Combination: Triple',
  render: () => <KbdCombo keys={['Ctrl', 'Shift', 'P']} />,
}

export const CombinationThenSeparator: Story = {
  name: 'Combination: "then" separator',
  render: () => <KbdCombo keys={['G', 'D']} separator="then" />,
  parameters: {
    docs: {
      description: {
        story: 'Sequential key press (press G, then D) - common in Vim-style shortcuts.',
      },
    },
  },
}

export const CombinationOrSeparator: Story = {
  name: 'Combination: "or" separator',
  render: () => <KbdCombo keys={['Enter', 'Tab']} separator="or" />,
  parameters: {
    docs: {
      description: {
        story: 'Alternative keys (press Enter or Tab).',
      },
    },
  },
}

// ============================================================================
// Common macOS Shortcuts
// ============================================================================

export const MacOSShortcuts: Story = {
  name: 'macOS Common Shortcuts',
  render: () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Open search</span>
        <KbdCombo keys={['⌘', 'K']} />
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Go to Themes</span>
        <KbdCombo keys={['⌘', 'T']} />
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Copy</span>
        <KbdCombo keys={['⌘', 'C']} />
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Paste</span>
        <KbdCombo keys={['⌘', 'V']} />
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Save</span>
        <KbdCombo keys={['⌘', 'S']} />
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Command Palette</span>
        <KbdCombo keys={['⌘', '⇧', 'P']} />
      </div>
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-64 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
        <Story />
      </div>
    ),
  ],
}

// ============================================================================
// Windows/Linux Shortcuts
// ============================================================================

export const WindowsShortcuts: Story = {
  name: 'Windows/Linux Shortcuts',
  render: () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Open search</span>
        <KbdCombo keys={['Ctrl', 'K']} />
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Copy</span>
        <KbdCombo keys={['Ctrl', 'C']} />
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Paste</span>
        <KbdCombo keys={['Ctrl', 'V']} />
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Command Palette</span>
        <KbdCombo keys={['Ctrl', 'Shift', 'P']} />
      </div>
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-64 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
        <Story />
      </div>
    ),
  ],
}

// ============================================================================
// Navigation Keys
// ============================================================================

export const NavigationKeys: Story = {
  name: 'Navigation Keys',
  render: () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Arrow keys</span>
        <div className="flex gap-1">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
          <Kbd>←</Kbd>
          <Kbd>→</Kbd>
        </div>
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Page navigation</span>
        <div className="flex gap-1">
          <Kbd>PgUp</Kbd>
          <Kbd>PgDn</Kbd>
        </div>
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-sm text-zinc-600 dark:text-zinc-300">Line navigation</span>
        <div className="flex gap-1">
          <Kbd>Home</Kbd>
          <Kbd>End</Kbd>
        </div>
      </div>
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-64 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
        <Story />
      </div>
    ),
  ],
}

// ============================================================================
// KeySymbols Reference
// ============================================================================

export const KeySymbolsReference: Story = {
  name: 'Key Symbols Reference',
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          macOS Modifiers
        </p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.cmd}</Kbd>
            <span className="text-xs text-zinc-500">Command</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.option}</Kbd>
            <span className="text-xs text-zinc-500">Option/Alt</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.shift}</Kbd>
            <span className="text-xs text-zinc-500">Shift</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.control}</Kbd>
            <span className="text-xs text-zinc-500">Control</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.fn}</Kbd>
            <span className="text-xs text-zinc-500">Function</span>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Special Keys
        </p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.return}</Kbd>
            <span className="text-xs text-zinc-500">Return/Enter</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.tab}</Kbd>
            <span className="text-xs text-zinc-500">Tab</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.delete}</Kbd>
            <span className="text-xs text-zinc-500">Delete</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.escape}</Kbd>
            <span className="text-xs text-zinc-500">Escape</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.space}</Kbd>
            <span className="text-xs text-zinc-500">Space</span>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Arrow Keys
        </p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.up}</Kbd>
            <span className="text-xs text-zinc-500">Up</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.down}</Kbd>
            <span className="text-xs text-zinc-500">Down</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.left}</Kbd>
            <span className="text-xs text-zinc-500">Left</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>{KeySymbols.right}</Kbd>
            <span className="text-xs text-zinc-500">Right</span>
          </div>
        </div>
      </div>
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-96 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: `
Import \`KeySymbols\` to access these common keyboard symbols:

\`\`\`tsx
import { KeySymbols } from '@/components/atoms/kbd'

<Kbd>{KeySymbols.cmd}</Kbd>  // ⌘
<Kbd>{KeySymbols.shift}</Kbd> // ⇧
\`\`\`
        `,
      },
    },
  },
}

// ============================================================================
// Real-World Examples
// ============================================================================

export const SearchModalExample: Story = {
  name: 'Example: Search Modal Trigger',
  render: () => (
    <button
      type="button"
      className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-500 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-700"
    >
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <span className="flex-1 text-left">Search...</span>
      <KbdCombo keys={['⌘', 'K']} size="xs" />
    </button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Search input with keyboard shortcut hint, as shown in screen-mockups §5.1.',
      },
    },
  },
}

export const QuickActionsMenu: Story = {
  name: 'Example: Quick Actions Menu',
  render: () => (
    <div className="space-y-1">
      <div className="flex items-center justify-between rounded px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700">
        <span className="text-zinc-700 dark:text-zinc-200">Go to Themes</span>
        <KbdCombo keys={['⌘', 'T']} size="xs" variant="subtle" />
      </div>
      <div className="flex items-center justify-between rounded px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700">
        <span className="text-zinc-700 dark:text-zinc-200">Go to Issues</span>
        <KbdCombo keys={['⌘', 'I']} size="xs" variant="subtle" />
      </div>
      <div className="flex items-center justify-between rounded px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700">
        <span className="text-zinc-700 dark:text-zinc-200">Go to Roadmap</span>
        <KbdCombo keys={['⌘', 'R']} size="xs" variant="subtle" />
      </div>
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-64 rounded-lg border border-zinc-200 bg-white p-2 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
        <p className="mb-2 px-3 py-1 text-xs font-medium text-zinc-500">Quick Actions</p>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          'Quick actions menu with keyboard shortcuts, matching screen-mockups §5.1 pattern.',
      },
    },
  },
}

export const InlineShortcutHint: Story = {
  name: 'Example: Inline Shortcut Hint',
  render: () => (
    <p className="text-sm text-zinc-600 dark:text-zinc-300">
      Press <KbdCombo keys={['⌘', 'K']} size="xs" /> to open search or{' '}
      <Kbd size="xs">?</Kbd> for help.
    </p>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Keyboard shortcuts displayed inline with text.',
      },
    },
  },
}

export const TriageKeyboardNav: Story = {
  name: 'Example: Triage Keyboard Navigation',
  render: () => (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Keyboard Navigation
      </p>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-600 dark:text-zinc-300">Next issue</span>
          <Kbd size="sm">J</Kbd>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-600 dark:text-zinc-300">Previous issue</span>
          <Kbd size="sm">K</Kbd>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-600 dark:text-zinc-300">View details</span>
          <Kbd size="sm">L</Kbd>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-600 dark:text-zinc-300">Archive</span>
          <Kbd size="sm">A</Kbd>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-600 dark:text-zinc-300">Dismiss</span>
          <Kbd size="sm">D</Kbd>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-600 dark:text-zinc-300">Assign to theme</span>
          <Kbd size="sm">T</Kbd>
        </div>
      </div>
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-64 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          'Keyboard navigation hints for the Triage View, per wireframes WF-2 (j/k, l, a, d, c keys).',
      },
    },
  },
}

// ============================================================================
// Accessibility
// ============================================================================

export const Accessibility: Story = {
  name: 'Accessibility Features',
  render: () => (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">
          Semantic HTML (&lt;kbd&gt; element)
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Uses native <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-700">&lt;kbd&gt;</code>{' '}
          element for proper semantic meaning.
        </p>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">
          Screen reader support
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          KbdCombo includes <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-700">aria-label</code>{' '}
          for complete shortcut announcement.
        </p>
        <div className="mt-2">
          <KbdCombo keys={['⌘', 'Shift', 'P']} />
          <p className="mt-1 text-xs text-zinc-400">
            Screen reader: &quot;Keyboard shortcut: ⌘ Shift P&quot;
          </p>
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">
          High contrast
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Sufficient color contrast in both light and dark modes for readability.
        </p>
      </div>
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="w-96 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: `
The Kbd component follows accessibility best practices:

- Uses semantic \`<kbd>\` HTML element
- \`KbdCombo\` includes \`aria-label\` for screen reader announcement
- High color contrast in both themes
- Monospace font for clear character distinction
        `,
      },
    },
  },
}
