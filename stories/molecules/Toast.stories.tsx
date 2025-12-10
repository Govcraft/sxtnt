import type { Meta, StoryObj } from '@storybook/react'
import { useState, useCallback } from 'react'
import {
  ToastNotification,
  ToastProvider,
  ToastContainer,
  useToast,
  type Toast,
  type ToastVariant,
} from '@/src/components/molecules'
import { Button } from '@/src/components/atoms/button'

const meta: Meta<typeof ToastNotification> = {
  title: 'Molecules/Toast',
  component: ToastNotification,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Toast notification component for async operation feedback.

**Design Specs:**
- Per \`motion-specs-sxtnt.md\` Part 4.3
- Enter: translateY(-100%) → translateY(0), opacity 0 → 1, 300ms ease-out
- Exit: opacity 1 → 0, translateY(0) → translateY(-20px), 200ms ease-in
- Reduced motion: respects \`prefers-reduced-motion\`

**Features:**
- Four variants: success, error, warning, info
- Auto-dismiss with configurable duration
- Optional action button
- Accessible with ARIA live regions
- Stacking with configurable max count
- Six position options

**Usage:**
\`\`\`tsx
// Wrap your app with ToastProvider
<ToastProvider position="top-right" defaultDuration={5000}>
  <App />
</ToastProvider>

// Use the hook to show toasts
const { toast, dismiss, dismissAll } = useToast()

toast({
  title: 'Issue triaged',
  description: 'Issue #234 has been marked as triaged',
  variant: 'success',
})
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
    },
    title: {
      control: 'text',
    },
    description: {
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof ToastNotification>

// =============================================================================
// Individual Toast Stories
// =============================================================================

export const Success: Story = {
  args: {
    id: 'success-1',
    title: 'Issue triaged',
    description: 'Issue #234 has been marked as triaged and removed from the queue.',
    variant: 'success',
    onDismiss: () => {},
  },
  render: (args) => (
    <div className="w-96">
      <ToastNotification {...args} />
    </div>
  ),
}

export const Error: Story = {
  args: {
    id: 'error-1',
    title: 'Sync failed',
    description: 'Could not sync with GitHub. Please check your connection and try again.',
    variant: 'error',
    onDismiss: () => {},
  },
  render: (args) => (
    <div className="w-96">
      <ToastNotification {...args} />
    </div>
  ),
}

export const Warning: Story = {
  args: {
    id: 'warning-1',
    title: 'API rate limit warning',
    description: 'You have 10 API requests remaining this hour.',
    variant: 'warning',
    onDismiss: () => {},
  },
  render: (args) => (
    <div className="w-96">
      <ToastNotification {...args} />
    </div>
  ),
}

export const Info: Story = {
  args: {
    id: 'info-1',
    title: 'New themes detected',
    description: 'AI has identified 3 new themes from recent issues.',
    variant: 'info',
    onDismiss: () => {},
  },
  render: (args) => (
    <div className="w-96">
      <ToastNotification {...args} />
    </div>
  ),
}

export const WithAction: Story = {
  name: 'With Action Button',
  args: {
    id: 'action-1',
    title: 'Issue archived',
    description: 'Issue #234 has been archived.',
    variant: 'success',
    action: {
      label: 'Undo',
      onClick: () => alert('Undo clicked!'),
    },
    onDismiss: () => {},
  },
  render: (args) => (
    <div className="w-96">
      <ToastNotification {...args} />
    </div>
  ),
}

export const TitleOnly: Story = {
  name: 'Title Only (No Description)',
  args: {
    id: 'title-only-1',
    title: 'Changes saved',
    variant: 'success',
    onDismiss: () => {},
  },
  render: (args) => (
    <div className="w-96">
      <ToastNotification {...args} />
    </div>
  ),
}

export const AllVariants: Story = {
  name: 'All Variants',
  render: () => (
    <div className="flex w-96 flex-col gap-4">
      <ToastNotification
        id="success"
        title="Success"
        description="Operation completed successfully."
        variant="success"
        onDismiss={() => {}}
      />
      <ToastNotification
        id="error"
        title="Error"
        description="Something went wrong."
        variant="error"
        onDismiss={() => {}}
      />
      <ToastNotification
        id="warning"
        title="Warning"
        description="Please review before continuing."
        variant="warning"
        onDismiss={() => {}}
      />
      <ToastNotification
        id="info"
        title="Information"
        description="Here is some helpful information."
        variant="info"
        onDismiss={() => {}}
      />
    </div>
  ),
}

// =============================================================================
// Interactive Demo Stories
// =============================================================================

function InteractiveDemo() {
  const { toast, dismissAll } = useToast()

  const showSuccessToast = () => {
    toast({
      title: 'Issue triaged',
      description: 'Issue #234 has been marked as triaged and removed from the queue.',
      variant: 'success',
    })
  }

  const showErrorToast = () => {
    toast({
      title: 'Sync failed',
      description: 'Could not sync with GitHub. Please check your connection.',
      variant: 'error',
      action: {
        label: 'Retry',
        onClick: () => showSuccessToast(),
      },
    })
  }

  const showWarningToast = () => {
    toast({
      title: 'API rate limit warning',
      description: 'You have 10 API requests remaining this hour.',
      variant: 'warning',
    })
  }

  const showInfoToast = () => {
    toast({
      title: 'New themes detected',
      description: 'AI has identified 3 new themes from recent issues.',
      variant: 'info',
    })
  }

  return (
    <div className="flex flex-wrap gap-4">
      <Button onClick={showSuccessToast} color="green">
        Show Success
      </Button>
      <Button onClick={showErrorToast} color="red">
        Show Error
      </Button>
      <Button onClick={showWarningToast} color="amber">
        Show Warning
      </Button>
      <Button onClick={showInfoToast} color="blue">
        Show Info
      </Button>
      <Button onClick={dismissAll} outline>
        Dismiss All
      </Button>
    </div>
  )
}

export const InteractiveWithProvider: Story = {
  name: 'Interactive Demo',
  parameters: {
    docs: {
      description: {
        story: 'Click the buttons to trigger toast notifications. Uses the ToastProvider and useToast hook.',
      },
    },
  },
  render: () => (
    <ToastProvider position="top-right" defaultDuration={5000}>
      <InteractiveDemo />
    </ToastProvider>
  ),
}

// =============================================================================
// Position Stories
// =============================================================================

function PositionDemo({ position }: { position: 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center' }) {
  const { toast } = useToast()

  const showToast = () => {
    toast({
      title: `Toast at ${position}`,
      description: 'This toast appears at the specified position.',
      variant: 'info',
    })
  }

  return (
    <Button onClick={showToast}>
      Show Toast ({position})
    </Button>
  )
}

export const PositionTopRight: Story = {
  name: 'Position: Top Right',
  render: () => (
    <ToastProvider position="top-right">
      <PositionDemo position="top-right" />
    </ToastProvider>
  ),
}

export const PositionTopLeft: Story = {
  name: 'Position: Top Left',
  render: () => (
    <ToastProvider position="top-left">
      <PositionDemo position="top-left" />
    </ToastProvider>
  ),
}

export const PositionTopCenter: Story = {
  name: 'Position: Top Center',
  render: () => (
    <ToastProvider position="top-center">
      <PositionDemo position="top-center" />
    </ToastProvider>
  ),
}

export const PositionBottomRight: Story = {
  name: 'Position: Bottom Right',
  render: () => (
    <ToastProvider position="bottom-right">
      <PositionDemo position="bottom-right" />
    </ToastProvider>
  ),
}

export const PositionBottomLeft: Story = {
  name: 'Position: Bottom Left',
  render: () => (
    <ToastProvider position="bottom-left">
      <PositionDemo position="bottom-left" />
    </ToastProvider>
  ),
}

export const PositionBottomCenter: Story = {
  name: 'Position: Bottom Center',
  render: () => (
    <ToastProvider position="bottom-center">
      <PositionDemo position="bottom-center" />
    </ToastProvider>
  ),
}

// =============================================================================
// Stacking Demo
// =============================================================================

function StackingDemo() {
  const { toast } = useToast()
  const [count, setCount] = useState(0)

  const showToast = () => {
    const variants: ToastVariant[] = ['success', 'error', 'warning', 'info']
    setCount((c) => c + 1)
    toast({
      title: `Toast #${count + 1}`,
      description: 'Multiple toasts stack vertically.',
      variant: variants[count % 4],
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Click multiple times to see stacking behavior. Maximum 5 toasts visible.
      </p>
      <Button onClick={showToast}>
        Add Toast ({count} added)
      </Button>
    </div>
  )
}

export const Stacking: Story = {
  name: 'Stacking Behavior',
  parameters: {
    docs: {
      description: {
        story: 'Toasts stack vertically when multiple are shown. Oldest toast is dismissed when max (5) is exceeded.',
      },
    },
  },
  render: () => (
    <ToastProvider position="top-right" maxToasts={5}>
      <StackingDemo />
    </ToastProvider>
  ),
}

// =============================================================================
// Duration Demo
// =============================================================================

function DurationDemo() {
  const { toast } = useToast()

  const showShortToast = () => {
    toast({
      title: 'Quick notification',
      description: 'This toast auto-dismisses in 2 seconds.',
      variant: 'info',
      duration: 2000,
    })
  }

  const showPersistentToast = () => {
    toast({
      title: 'Persistent notification',
      description: 'This toast will not auto-dismiss. Click X to close.',
      variant: 'warning',
      duration: 0,
    })
  }

  return (
    <div className="flex gap-4">
      <Button onClick={showShortToast}>
        Short (2s)
      </Button>
      <Button onClick={showPersistentToast} color="amber">
        Persistent
      </Button>
    </div>
  )
}

export const CustomDuration: Story = {
  name: 'Custom Duration',
  parameters: {
    docs: {
      description: {
        story: 'Toast duration can be customized. Set duration to 0 for persistent toasts.',
      },
    },
  },
  render: () => (
    <ToastProvider position="top-right">
      <DurationDemo />
    </ToastProvider>
  ),
}

// =============================================================================
// Standalone Container Demo
// =============================================================================

export const StandaloneContainer: Story = {
  name: 'Standalone Container',
  parameters: {
    docs: {
      description: {
        story: 'ToastContainer can be used standalone for demos and testing without the full provider.',
      },
    },
  },
  render: () => {
    const [toasts, setToasts] = useState<Array<Toast & { isExiting?: boolean }>>([
      {
        id: '1',
        title: 'Welcome to sxtnt',
        description: 'Your repository has been connected.',
        variant: 'success',
      },
      {
        id: '2',
        title: '3 issues need attention',
        description: 'New high-priority issues detected.',
        variant: 'warning',
      },
    ])

    const handleDismiss = useCallback((id: string) => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, isExiting: true } : t))
      )
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 200)
    }, [])

    return (
      <div className="relative h-64 w-full rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800">
        <p className="p-4 text-sm text-zinc-600 dark:text-zinc-400">
          Standalone ToastContainer renders toasts in a fixed position within this container.
        </p>
        <ToastContainer toasts={toasts} onDismiss={handleDismiss} position="top-right" />
      </div>
    )
  },
}

// =============================================================================
// sxtnt-specific Examples
// =============================================================================

export const SxtntTriageComplete: Story = {
  name: 'sxtnt: Triage Complete',
  render: () => (
    <div className="w-96">
      <ToastNotification
        id="triage-1"
        title="5 issues triaged"
        description="Issues have been marked as triaged and removed from the queue."
        variant="success"
        onDismiss={() => {}}
      />
    </div>
  ),
}

export const SxtntSyncError: Story = {
  name: 'sxtnt: GitHub Sync Error',
  render: () => (
    <div className="w-96">
      <ToastNotification
        id="sync-error-1"
        title="GitHub sync failed"
        description="Could not fetch latest issues. Rate limit may have been exceeded."
        variant="error"
        action={{
          label: 'View details',
          onClick: () => alert('Navigate to settings'),
        }}
        onDismiss={() => {}}
      />
    </div>
  ),
}

export const SxtntThemeCreated: Story = {
  name: 'sxtnt: Theme Created',
  render: () => (
    <div className="w-96">
      <ToastNotification
        id="theme-1"
        title="Theme created"
        description="Performance Issues theme created with 8 linked issues."
        variant="success"
        action={{
          label: 'View theme',
          onClick: () => alert('Navigate to theme'),
        }}
        onDismiss={() => {}}
      />
    </div>
  ),
}

export const SxtntAIProcessing: Story = {
  name: 'sxtnt: AI Processing',
  render: () => (
    <div className="w-96">
      <ToastNotification
        id="ai-1"
        title="AI analysis starting"
        description="Analyzing 47 issues for themes and patterns. This may take a moment."
        variant="info"
        onDismiss={() => {}}
      />
    </div>
  ),
}

export const SxtntBulkAction: Story = {
  name: 'sxtnt: Bulk Action',
  render: () => (
    <div className="w-96">
      <ToastNotification
        id="bulk-1"
        title="12 issues added to theme"
        description="Issues have been linked to the Performance theme."
        variant="success"
        action={{
          label: 'Undo',
          onClick: () => alert('Undo action'),
        }}
        onDismiss={() => {}}
      />
    </div>
  ),
}

// =============================================================================
// Accessibility
// =============================================================================

export const Accessibility: Story = {
  name: 'Accessibility',
  parameters: {
    docs: {
      description: {
        story: `
Toast notifications are accessible by default:

- Uses \`role="alert"\` for immediate announcements
- \`aria-live\` is "assertive" for errors, "polite" for other variants
- \`aria-atomic="true"\` ensures full content is announced
- Dismiss button has \`sr-only\` label
- Supports keyboard navigation (Tab to dismiss button)
- Respects \`prefers-reduced-motion\` for animations
        `,
      },
    },
  },
  render: () => (
    <div className="flex w-96 flex-col gap-4">
      <ToastNotification
        id="a11y-error"
        title="Error: Assertive announcement"
        description="Error toasts use aria-live='assertive' for immediate screen reader notification."
        variant="error"
        onDismiss={() => {}}
      />
      <ToastNotification
        id="a11y-info"
        title="Info: Polite announcement"
        description="Non-error toasts use aria-live='polite' to avoid interrupting the user."
        variant="info"
        onDismiss={() => {}}
      />
    </div>
  ),
}
