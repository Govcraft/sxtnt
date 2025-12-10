import type { Meta, StoryObj } from '@storybook/react'
import { Tooltip, TooltipTrigger } from '@/src/components/atoms/tooltip'
import { Button } from '@/src/components/atoms/button'
import { InformationCircleIcon, QuestionMarkCircleIcon, Cog6ToothIcon } from '@heroicons/react/20/solid'

const meta: Meta<typeof Tooltip> = {
  title: 'Atoms/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Tooltip component for displaying contextual information on hover/focus.

## Design Specification

Per \`design-system-implementation-sxtnt.md\` Part 10:

- **Background**: \`zinc-900\` (light mode), \`zinc-100\` (dark mode)
- **Text**: White (light), \`zinc-900\` (dark)
- **Border-radius**: \`rounded-md\`
- **Padding**: \`px-2.5 py-1.5\`
- **Font**: \`text-xs font-medium\`
- **Max width**: \`max-w-xs\`
- **Shadow**: \`shadow-md\`

## Features

- **Accessible**: Shows on hover and keyboard focus
- **Smart positioning**: Auto-flips and shifts to stay within viewport
- **Dark mode support**: Inverted colors for visibility
- **Reduced motion**: Respects \`prefers-reduced-motion\`
- **Keyboard dismissible**: Press Escape to close

## Usage

\`\`\`tsx
import { Tooltip } from '@/components/atoms'

<Tooltip content="Helpful information">
  <button>Hover me</button>
</Tooltip>
\`\`\`

## Accessibility

- Uses \`role="tooltip"\` for screen readers
- Trigger element has \`aria-describedby\` linking to tooltip content
- Keyboard accessible via Tab navigation and focus
- Dismissible with Escape key
- Delay prevents accidental activation during mouse movement
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    content: {
      control: 'text',
      description: 'Content to display in the tooltip',
    },
    placement: {
      control: 'select',
      options: [
        'top',
        'top-start',
        'top-end',
        'right',
        'right-start',
        'right-end',
        'bottom',
        'bottom-start',
        'bottom-end',
        'left',
        'left-start',
        'left-end',
      ],
      description: 'Placement of the tooltip relative to the trigger',
    },
    showDelay: {
      control: { type: 'number', min: 0, max: 1000, step: 50 },
      description: 'Delay before showing the tooltip (ms)',
    },
    hideDelay: {
      control: { type: 'number', min: 0, max: 500, step: 50 },
      description: 'Delay before hiding the tooltip (ms)',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the tooltip is disabled',
    },
    showArrow: {
      control: 'boolean',
      description: 'Whether to show the arrow pointer',
    },
  },
}

export default meta
type Story = StoryObj<typeof Tooltip>

// ============================================================================
// Basic Usage
// ============================================================================

export const Default: Story = {
  args: {
    content: 'This is a tooltip',
    children: <Button>Hover me</Button>,
  },
}

export const WithLongContent: Story = {
  args: {
    content:
      'This tooltip contains a longer description that wraps to multiple lines within the max-width constraint.',
    children: <Button>Long tooltip</Button>,
  },
}

export const WithRichContent: Story = {
  args: {
    content: (
      <div>
        <strong>Pro tip:</strong> You can use keyboard shortcuts for faster navigation.
      </div>
    ),
    children: <Button>Rich content</Button>,
  },
}

// ============================================================================
// Placements
// ============================================================================

export const PlacementTop: Story = {
  name: 'Placement: Top (default)',
  args: {
    content: 'Tooltip on top',
    placement: 'top',
    children: <Button>Top</Button>,
  },
}

export const PlacementBottom: Story = {
  name: 'Placement: Bottom',
  args: {
    content: 'Tooltip on bottom',
    placement: 'bottom',
    children: <Button>Bottom</Button>,
  },
}

export const PlacementLeft: Story = {
  name: 'Placement: Left',
  args: {
    content: 'Tooltip on left',
    placement: 'left',
    children: <Button>Left</Button>,
  },
}

export const PlacementRight: Story = {
  name: 'Placement: Right',
  args: {
    content: 'Tooltip on right',
    placement: 'right',
    children: <Button>Right</Button>,
  },
}

export const AllPlacements: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-8 p-12">
      {/* Top row */}
      <div />
      <div className="flex justify-center">
        <Tooltip content="Top placement" placement="top">
          <Button>Top</Button>
        </Tooltip>
      </div>
      <div />

      {/* Middle row */}
      <div className="flex justify-end">
        <Tooltip content="Left placement" placement="left">
          <Button>Left</Button>
        </Tooltip>
      </div>
      <div className="flex justify-center">
        <span className="text-sm text-zinc-500">Hover each button</span>
      </div>
      <div className="flex justify-start">
        <Tooltip content="Right placement" placement="right">
          <Button>Right</Button>
        </Tooltip>
      </div>

      {/* Bottom row */}
      <div />
      <div className="flex justify-center">
        <Tooltip content="Bottom placement" placement="bottom">
          <Button>Bottom</Button>
        </Tooltip>
      </div>
      <div />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Tooltips automatically reposition to stay within viewport boundaries.',
      },
    },
  },
}

// ============================================================================
// Timing
// ============================================================================

export const NoDelay: Story = {
  name: 'Timing: No Delay',
  args: {
    content: 'Appears instantly',
    showDelay: 0,
    children: <Button>Instant</Button>,
  },
  parameters: {
    docs: {
      description: {
        story: 'Set `showDelay={0}` for immediate appearance.',
      },
    },
  },
}

export const LongDelay: Story = {
  name: 'Timing: Long Delay',
  args: {
    content: 'Appears after 500ms',
    showDelay: 500,
    children: <Button>Delayed</Button>,
  },
  parameters: {
    docs: {
      description: {
        story: 'Longer delays prevent accidental tooltip triggers.',
      },
    },
  },
}

// ============================================================================
// States
// ============================================================================

export const Disabled: Story = {
  args: {
    content: 'This will not appear',
    disabled: true,
    children: <Button>Disabled tooltip</Button>,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled tooltips do not show on hover or focus.',
      },
    },
  },
}

export const WithoutArrow: Story = {
  args: {
    content: 'No arrow pointer',
    showArrow: false,
    children: <Button>No arrow</Button>,
  },
  parameters: {
    docs: {
      description: {
        story: 'Hide the arrow for a cleaner look.',
      },
    },
  },
}

// ============================================================================
// Common Use Cases
// ============================================================================

export const IconButton: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Tooltip content="Get help">
        <Button plain aria-label="Help">
          <QuestionMarkCircleIcon className="h-5 w-5" />
        </Button>
      </Tooltip>
      <Tooltip content="View information">
        <Button plain aria-label="Information">
          <InformationCircleIcon className="h-5 w-5" />
        </Button>
      </Tooltip>
      <Tooltip content="Settings">
        <Button plain aria-label="Settings">
          <Cog6ToothIcon className="h-5 w-5" />
        </Button>
      </Tooltip>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Icon buttons should always have tooltips to explain their purpose. Note: Icon buttons also need `aria-label` for screen readers.',
      },
    },
  },
}

export const FormFieldHelp: Story = {
  render: () => (
    <div className="w-64">
      <label className="flex items-center gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Email address
        <Tooltip content="We'll never share your email with anyone else.">
          <button type="button" className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
            <InformationCircleIcon className="h-4 w-4" />
          </button>
        </Tooltip>
      </label>
      <input
        type="email"
        className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-800"
        placeholder="you@example.com"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Use tooltips to provide additional context for form fields.',
      },
    },
  },
}

export const TableHeader: Story = {
  render: () => (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-700">
      <table className="w-full text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800">
          <tr>
            <th className="px-4 py-2 text-left font-medium text-zinc-700 dark:text-zinc-300">
              Issue
            </th>
            <th className="px-4 py-2 text-left font-medium text-zinc-700 dark:text-zinc-300">
              <span className="flex items-center gap-1">
                Demand
                <Tooltip content="Calculated from reactions, comments, and enterprise mentions">
                  <button type="button" className="text-zinc-400">
                    <InformationCircleIcon className="h-4 w-4" />
                  </button>
                </Tooltip>
              </span>
            </th>
            <th className="px-4 py-2 text-left font-medium text-zinc-700 dark:text-zinc-300">
              <span className="flex items-center gap-1">
                Confidence
                <Tooltip content="AI confidence score for theme assignment">
                  <button type="button" className="text-zinc-400">
                    <InformationCircleIcon className="h-4 w-4" />
                  </button>
                </Tooltip>
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">#1234 - Memory leak</td>
            <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">High</td>
            <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">92%</td>
          </tr>
        </tbody>
      </table>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Tooltips can explain column meanings in data tables.',
      },
    },
  },
}

export const TruncatedText: Story = {
  render: () => (
    <div className="w-48">
      <Tooltip content="This is a very long issue title that needs to be truncated in the UI but shown in full on hover">
        <p className="truncate text-sm text-zinc-700 dark:text-zinc-300">
          This is a very long issue title that needs to be truncated in the UI but shown in full on
          hover
        </p>
      </Tooltip>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Show full text on hover when content is truncated.',
      },
    },
  },
}

export const ActionExplanation: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Tooltip content="Archive this issue and remove from triage queue">
        <Button color="zinc">Archive</Button>
      </Tooltip>
      <Tooltip content="Assign to a theme for categorization">
        <Button color="blue">Assign Theme</Button>
      </Tooltip>
      <Tooltip content="Mark as duplicate of another issue">
        <Button outline>Mark Duplicate</Button>
      </Tooltip>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Explain what actions do before the user clicks.',
      },
    },
  },
}

// ============================================================================
// TooltipTrigger Wrapper
// ============================================================================

function CustomComponent() {
  return (
    <span className="inline-flex items-center rounded bg-violet-100 px-2 py-1 text-xs font-medium text-violet-700 dark:bg-violet-900 dark:text-violet-300">
      AI Generated
    </span>
  )
}

export const WithTooltipTrigger: Story = {
  render: () => (
    <Tooltip content="This content was generated by AI with 95% confidence">
      <TooltipTrigger>
        <CustomComponent />
      </TooltipTrigger>
    </Tooltip>
  ),
  parameters: {
    docs: {
      description: {
        story: `
Use \`TooltipTrigger\` to wrap components that don't forward refs.

\`\`\`tsx
import { Tooltip, TooltipTrigger } from '@/components/atoms'

<Tooltip content="Info">
  <TooltipTrigger>
    <MyCustomComponent />
  </TooltipTrigger>
</Tooltip>
\`\`\`
        `,
      },
    },
  },
}

// ============================================================================
// Keyboard Navigation
// ============================================================================

export const KeyboardAccessible: Story = {
  render: () => (
    <div className="space-y-4">
      <p className="text-sm text-zinc-500">
        Tab through the buttons below to see tooltips appear on focus.
      </p>
      <div className="flex items-center gap-4">
        <Tooltip content="First action tooltip">
          <Button>First</Button>
        </Tooltip>
        <Tooltip content="Second action tooltip">
          <Button>Second</Button>
        </Tooltip>
        <Tooltip content="Third action tooltip">
          <Button>Third</Button>
        </Tooltip>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Tooltips are fully keyboard accessible and show on focus for Tab navigation.',
      },
    },
  },
}

// ============================================================================
// Accessibility
// ============================================================================

export const Accessibility: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">
          Role &amp; ARIA
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          The tooltip uses <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-700">role=&quot;tooltip&quot;</code> and the
          trigger has <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-700">aria-describedby</code>.
        </p>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">
          Keyboard Support
        </p>
        <ul className="list-disc pl-4 text-sm text-zinc-600 dark:text-zinc-300 space-y-1">
          <li>Tab: Focus trigger element, showing tooltip</li>
          <li>Escape: Dismiss tooltip</li>
          <li>Shift+Tab: Move focus away, hiding tooltip</li>
        </ul>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">
          Reduced Motion
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Animation respects <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-700">prefers-reduced-motion</code>.
          When enabled, tooltip appears/disappears instantly.
        </p>
      </div>
      <div className="pt-4">
        <Tooltip content="Try using keyboard navigation!">
          <Button>Interactive Demo</Button>
        </Tooltip>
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
The Tooltip component follows WCAG 2.1 AA accessibility guidelines:

- **Screen readers**: Announced via \`aria-describedby\`
- **Keyboard**: Shows on focus, dismissible with Escape
- **Motion**: Respects \`prefers-reduced-motion\`
- **Timing**: Configurable delays prevent accidental activation
        `,
      },
    },
  },
}
