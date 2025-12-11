import type { Meta, StoryObj } from '@storybook/react'
import { useState, useCallback } from 'react'

import { Button } from '@/src/components/atoms/button'
import {
  ModalComposer,
  ConfirmModal,
  FormModal,
  SelectionModal,
  ModalProvider,
  useModal,
  ModalComposerSkeleton,
} from '@/src/components/molecules/modal-composer'
import { FormFieldInput, FormFieldTextarea, FormFieldSelect } from '@/src/components/molecules/form-field'

// =============================================================================
// Meta
// =============================================================================

const meta: Meta<typeof ModalComposer> = {
  title: 'Molecules/ModalComposer',
  component: ModalComposer,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
The Modal Composer provides pre-built modal patterns for common use cases in sxtnt:

- **ModalComposer**: Base composable modal with flexible content
- **ConfirmModal**: Confirmation dialogs with optional destructive actions
- **FormModal**: Modal with built-in form handling
- **SelectionModal**: Modal for selecting from a list of options
- **ModalProvider/useModal**: Context provider for imperative modal usage

All modals support dark mode, accessibility features (focus trap, escape to close), and variants (default, danger, warning, success, info).
        `,
      },
    },
  },
  tags: ['autodocs'],
}

export default meta

// =============================================================================
// Basic ModalComposer Stories
// =============================================================================

function ModalComposerDemo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <ModalComposer
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Modal Title"
        description="This is a description of what this modal is about."
        actions={
          <>
            <Button plain onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button color="blue" onClick={() => setIsOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          This is the content area of the modal. You can put any content here, including text,
          forms, lists, or other components. The modal will scroll if the content is too long.
        </p>
      </ModalComposer>
    </>
  )
}

export const Default: StoryObj<typeof ModalComposer> = {
  render: () => <ModalComposerDemo />,
}

// =============================================================================
// Variants
// =============================================================================

function VariantDemo({ variant }: { variant: 'default' | 'danger' | 'warning' | 'success' | 'info' }) {
  const [isOpen, setIsOpen] = useState(false)

  const variantConfig = {
    default: { buttonColor: 'zinc' as const, label: 'Default' },
    danger: { buttonColor: 'red' as const, label: 'Danger' },
    warning: { buttonColor: 'amber' as const, label: 'Warning' },
    success: { buttonColor: 'green' as const, label: 'Success' },
    info: { buttonColor: 'blue' as const, label: 'Info' },
  }

  const config = variantConfig[variant]

  return (
    <>
      <Button color={config.buttonColor} onClick={() => setIsOpen(true)}>
        {config.label} Modal
      </Button>
      <ModalComposer
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title={`${config.label} Modal`}
        description={`This is a ${variant} variant modal with appropriate styling.`}
        variant={variant}
        actions={
          <>
            <Button plain onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button color={config.buttonColor} onClick={() => setIsOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          The variant prop controls the icon and styling of the modal. Use the appropriate variant
          to convey the nature of the action or information.
        </p>
      </ModalComposer>
    </>
  )
}

export const Variants: StoryObj<typeof ModalComposer> = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <VariantDemo variant="default" />
      <VariantDemo variant="danger" />
      <VariantDemo variant="warning" />
      <VariantDemo variant="success" />
      <VariantDemo variant="info" />
    </div>
  ),
}

// =============================================================================
// Sizes
// =============================================================================

function SizeDemo({ size }: { size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Size: {size}</Button>
      <ModalComposer
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title={`Size: ${size}`}
        description="Modal size can be adjusted to fit the content."
        size={size}
        actions={
          <>
            <Button plain onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button color="blue" onClick={() => setIsOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          This modal is using the <code className="text-xs bg-zinc-100 dark:bg-zinc-800 px-1 rounded">{size}</code> size.
          The modal width adjusts based on the size prop while maintaining responsive behavior on smaller screens.
        </p>
      </ModalComposer>
    </>
  )
}

export const Sizes: StoryObj<typeof ModalComposer> = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <SizeDemo size="xs" />
      <SizeDemo size="sm" />
      <SizeDemo size="md" />
      <SizeDemo size="lg" />
      <SizeDemo size="xl" />
      <SizeDemo size="2xl" />
    </div>
  ),
}

// =============================================================================
// ConfirmModal Stories
// =============================================================================

function ConfirmModalDemo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Confirm Modal</Button>
      <ConfirmModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm Action"
        description="Are you sure you want to perform this action? This will update the selected items."
        onConfirm={async () => {
          await new Promise((resolve) => setTimeout(resolve, 1000))
          console.log('confirmed')
        }}
      />
    </>
  )
}

export const Confirmation: StoryObj<typeof ConfirmModal> = {
  render: () => <ConfirmModalDemo />,
}

function DestructiveConfirmDemo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button color="red" onClick={() => setIsOpen(true)}>
        Delete Item
      </Button>
      <ConfirmModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Delete Item"
        description="Are you sure you want to delete this item? This action cannot be undone and all associated data will be permanently removed."
        variant="danger"
        destructive
        confirmText="Delete"
        onConfirm={async () => {
          await new Promise((resolve) => setTimeout(resolve, 1000))
          console.log('deleted')
        }}
      />
    </>
  )
}

export const DestructiveConfirmation: StoryObj<typeof ConfirmModal> = {
  render: () => <DestructiveConfirmDemo />,
  parameters: {
    docs: {
      description: {
        story: 'Use the `destructive` prop for actions that cannot be undone.',
      },
    },
  },
}

// =============================================================================
// FormModal Stories
// =============================================================================

function FormModalDemo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Form Modal</Button>
      <FormModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Edit Profile"
        description="Update your profile information below."
        onSubmit={async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 1000))
          console.log('submitted', data)
        }}
      >
        <div className="space-y-4">
          <FormFieldInput
            label="Name"
            name="name"
            placeholder="Enter your name"
            required
          />
          <FormFieldInput
            label="Email"
            name="email"
            type="email"
            placeholder="Enter your email"
            required
          />
          <FormFieldTextarea
            label="Bio"
            name="bio"
            placeholder="Tell us about yourself"
            helperText="Max 500 characters"
          />
        </div>
      </FormModal>
    </>
  )
}

export const FormModalStory: StoryObj<typeof FormModal> = {
  name: 'Form Modal',
  render: () => <FormModalDemo />,
}

// =============================================================================
// SelectionModal Stories - Theme Selection
// =============================================================================

interface Theme {
  id: string
  name: string
  issueCount: number
  trend: 'growing' | 'stable' | 'declining'
}

const mockThemes: Theme[] = [
  { id: '1', name: 'Performance Issues', issueCount: 28, trend: 'growing' },
  { id: '2', name: 'Authentication & Login', issueCount: 12, trend: 'stable' },
  { id: '3', name: 'Documentation', issueCount: 8, trend: 'declining' },
  { id: '4', name: 'Windows Support', issueCount: 15, trend: 'growing' },
  { id: '5', name: 'Mobile Experience', issueCount: 6, trend: 'stable' },
  { id: '6', name: 'API Design', issueCount: 4, trend: 'stable' },
]

const trendIcons = {
  growing: '↑',
  stable: '→',
  declining: '↓',
}

const trendColors = {
  growing: 'text-green-600 dark:text-green-400',
  stable: 'text-zinc-500 dark:text-zinc-400',
  declining: 'text-blue-600 dark:text-blue-400',
}

function ThemeSelectionDemo() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null)

  return (
    <>
      <div className="flex items-center gap-4">
        <Button onClick={() => setIsOpen(true)}>Select Theme</Button>
        {selectedTheme && (
          <span className="text-sm text-zinc-600 dark:text-zinc-400">
            Selected: <strong>{selectedTheme.name}</strong>
          </span>
        )}
      </div>
      <SelectionModal<Theme>
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Select Theme"
        description="Link this issue to a theme for better organization."
        options={mockThemes}
        selected={selectedTheme}
        onSelect={(theme) => {
          setSelectedTheme(theme as Theme)
          console.log('selected', theme)
        }}
        getOptionKey={(theme) => theme.id}
        renderOption={(theme, isSelected) => (
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-zinc-900 dark:text-white">
                {theme.name}
              </div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400">
                {theme.issueCount} issues
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={trendColors[theme.trend]}>
                {trendIcons[theme.trend]}
              </span>
              {isSelected && (
                <span className="text-blue-600 dark:text-blue-400">✓</span>
              )}
            </div>
          </div>
        )}
        searchable
        searchPlaceholder="Search themes..."
        filterOptions={(options, query) =>
          options.filter((t) =>
            t.name.toLowerCase().includes(query.toLowerCase())
          )
        }
        confirmText="Link to Theme"
      />
    </>
  )
}

export const ThemeSelection: StoryObj<typeof SelectionModal> = {
  render: () => <ThemeSelectionDemo />,
  parameters: {
    docs: {
      description: {
        story: 'Use SelectionModal for selecting themes, goals, or other entities from a list.',
      },
    },
  },
}

// =============================================================================
// SelectionModal Stories - Multiple Selection
// =============================================================================

interface Label {
  id: string
  name: string
  color: string
}

const mockLabels: Label[] = [
  { id: '1', name: 'bug', color: 'bg-red-500' },
  { id: '2', name: 'enhancement', color: 'bg-blue-500' },
  { id: '3', name: 'documentation', color: 'bg-purple-500' },
  { id: '4', name: 'help wanted', color: 'bg-green-500' },
  { id: '5', name: 'good first issue', color: 'bg-yellow-500' },
  { id: '6', name: 'priority: high', color: 'bg-red-700' },
  { id: '7', name: 'priority: low', color: 'bg-zinc-500' },
]

function LabelSelectionDemo() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedLabels, setSelectedLabels] = useState<Label[]>([])

  return (
    <>
      <div className="space-y-2">
        <Button onClick={() => setIsOpen(true)}>Select Labels</Button>
        {selectedLabels.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {selectedLabels.map((label) => (
              <span
                key={label.id}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-white ${label.color}`}
              >
                {label.name}
              </span>
            ))}
          </div>
        )}
      </div>
      <SelectionModal<Label>
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Select Labels"
        description="Choose one or more labels to apply to this issue."
        options={mockLabels}
        selected={selectedLabels}
        onSelect={(labels) => {
          setSelectedLabels(labels as Label[])
          console.log('selected', labels)
        }}
        multiple
        getOptionKey={(label) => label.id}
        renderOption={(label, isSelected) => (
          <div className="flex items-center gap-3">
            <span
              className={`size-3 rounded-full ${label.color}`}
              aria-hidden="true"
            />
            <span className="text-zinc-900 dark:text-white">{label.name}</span>
            {isSelected && (
              <span className="ml-auto text-blue-600 dark:text-blue-400">✓</span>
            )}
          </div>
        )}
        searchable
        searchPlaceholder="Search labels..."
        filterOptions={(options, query) =>
          options.filter((l) =>
            l.name.toLowerCase().includes(query.toLowerCase())
          )
        }
        confirmText="Apply Labels"
      />
    </>
  )
}

export const MultipleSelection: StoryObj<typeof SelectionModal> = {
  render: () => <LabelSelectionDemo />,
  parameters: {
    docs: {
      description: {
        story: 'Set `multiple={true}` to allow selecting multiple items.',
      },
    },
  },
}

// =============================================================================
// Issue Edit Modal - sxtnt Real-World Example
// =============================================================================

function IssueEditModalDemo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Edit Issue</Button>
      <FormModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Edit Issue #234"
        description="Update issue details and AI-generated content."
        size="lg"
        onSubmit={async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 1000))
          console.log('submitted', data)
        }}
        submitText="Save Changes"
      >
        <div className="space-y-6">
          <FormFieldInput
            label="Title"
            name="title"
            defaultValue="Application becomes slow with large datasets"
            required
          />

          <FormFieldTextarea
            label="Living Summary Override"
            name="summary"
            defaultValue="Users report timeout errors when processing datasets larger than 10,000 records. The issue appears to be related to inefficient memory usage during bulk operations."
            helperText="Override the AI-generated summary if needed"
            rows={4}
          />

          <FormFieldSelect
            label="Priority Override"
            name="priority"
            defaultValue="high"
            helperText="Override the AI-suggested priority"
          >
            <option value="">Use AI suggestion</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </FormFieldSelect>

          <div className="rounded-lg bg-violet-50 dark:bg-violet-900/20 p-4 border border-violet-200 dark:border-violet-800">
            <h4 className="text-sm font-medium text-violet-900 dark:text-violet-100 mb-2">
              AI Confidence Score
            </h4>
            <p className="text-sm text-violet-700 dark:text-violet-300">
              The AI has 87% confidence in the current priority assignment. Override if you have additional context.
            </p>
          </div>
        </div>
      </FormModal>
    </>
  )
}

export const IssueEditModal: StoryObj<typeof FormModal> = {
  render: () => <IssueEditModalDemo />,
  parameters: {
    docs: {
      description: {
        story: 'Real-world example: Edit modal for overriding AI-generated content on issues.',
      },
    },
  },
}

// =============================================================================
// Goal Linking Modal - sxtnt Real-World Example
// =============================================================================

interface Goal {
  id: string
  title: string
  status: 'planned' | 'in_progress' | 'completed'
  progress: number
}

const mockGoals: Goal[] = [
  { id: '1', title: 'v2.1 Performance Improvements', status: 'in_progress', progress: 67 },
  { id: '2', title: 'v2.1 Accessibility', status: 'in_progress', progress: 45 },
  { id: '3', title: 'Documentation Overhaul', status: 'planned', progress: 0 },
  { id: '4', title: 'v3.0 Major Rewrite', status: 'planned', progress: 0 },
  { id: '5', title: 'v2.0 Release', status: 'completed', progress: 100 },
]

const statusColors = {
  planned: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
  in_progress: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  completed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
}

function GoalLinkingDemo() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null)

  return (
    <>
      <div className="flex items-center gap-4">
        <Button onClick={() => setIsOpen(true)}>Link to Goal</Button>
        {selectedGoal && (
          <span className="text-sm text-zinc-600 dark:text-zinc-400">
            Linked to: <strong>{selectedGoal.title}</strong>
          </span>
        )}
      </div>
      <SelectionModal<Goal>
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Link Issue to Goal"
        description="Choose a roadmap goal to associate with this issue."
        size="lg"
        options={mockGoals}
        selected={selectedGoal}
        onSelect={(goal) => {
          setSelectedGoal(goal as Goal)
          console.log('linked', goal)
        }}
        getOptionKey={(goal) => goal.id}
        renderOption={(goal, isSelected) => (
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-zinc-900 dark:text-white truncate">
                  {goal.title}
                </span>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusColors[goal.status]}`}
                >
                  {goal.status.replace('_', ' ')}
                </span>
              </div>
              {goal.status !== 'planned' && (
                <div className="mt-1 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                    {goal.progress}%
                  </span>
                </div>
              )}
            </div>
            {isSelected && (
              <span className="ml-4 text-blue-600 dark:text-blue-400">✓</span>
            )}
          </div>
        )}
        searchable
        searchPlaceholder="Search goals..."
        filterOptions={(options, query) =>
          options.filter((g) =>
            g.title.toLowerCase().includes(query.toLowerCase())
          )
        }
        confirmText="Link to Goal"
      />
    </>
  )
}

export const GoalLinking: StoryObj<typeof SelectionModal> = {
  render: () => <GoalLinkingDemo />,
  parameters: {
    docs: {
      description: {
        story: 'Real-world example: Link an issue to a roadmap goal.',
      },
    },
  },
}

// =============================================================================
// Imperative Modal Usage
// =============================================================================

function ImperativeModalConsumer() {
  const modal = useModal()

  const handleDelete = useCallback(async () => {
    const confirmed = await modal.confirm({
      title: 'Delete Issue',
      description: 'Are you sure you want to delete issue #234? This action cannot be undone.',
      variant: 'danger',
      destructive: true,
      confirmText: 'Delete',
      onConfirm: async () => {
        await new Promise((resolve) => setTimeout(resolve, 500))
        console.log('deleted')
      },
    })

    if (confirmed) {
      await modal.alert({
        title: 'Issue Deleted',
        description: 'Issue #234 has been permanently deleted.',
        variant: 'success',
      })
    }
  }, [modal])

  const handleInfo = useCallback(async () => {
    await modal.alert({
      title: 'Information',
      description: 'This is an informational message using the imperative modal API.',
      variant: 'info',
    })
  }, [modal])

  return (
    <div className="flex gap-3">
      <Button color="red" onClick={handleDelete}>
        Delete Issue
      </Button>
      <Button onClick={handleInfo}>Show Info</Button>
    </div>
  )
}

function ImperativeModalDemo() {
  return (
    <ModalProvider>
      <ImperativeModalConsumer />
    </ModalProvider>
  )
}

export const ImperativeUsage: StoryObj = {
  render: () => <ImperativeModalDemo />,
  parameters: {
    docs: {
      description: {
        story: `
Use \`ModalProvider\` and \`useModal\` hook for imperative modal control:

\`\`\`tsx
const modal = useModal()

// Confirmation with result
const confirmed = await modal.confirm({
  title: 'Delete Item',
  description: 'Are you sure?',
  destructive: true,
  onConfirm: () => deleteItem()
})

// Simple alert
await modal.alert({
  title: 'Success',
  description: 'Item deleted.',
  variant: 'success'
})
\`\`\`
        `,
      },
    },
  },
}

// =============================================================================
// Skeleton Loading State
// =============================================================================

export const Skeleton: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">Small</h3>
        <ModalComposerSkeleton size="sm" />
      </div>
      <div>
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">Medium</h3>
        <ModalComposerSkeleton size="md" contentLines={4} />
      </div>
      <div>
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">Large (no description)</h3>
        <ModalComposerSkeleton size="lg" hasDescription={false} contentLines={5} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Use ModalComposerSkeleton when modal content is loading asynchronously.',
      },
    },
  },
}

// =============================================================================
// All Modal Types
// =============================================================================

export const AllTypes: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">
          Base Modal (ModalComposer)
        </h3>
        <ModalComposerDemo />
      </div>
      <div>
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">
          Confirmation (ConfirmModal)
        </h3>
        <ConfirmModalDemo />
      </div>
      <div>
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">
          Form (FormModal)
        </h3>
        <FormModalDemo />
      </div>
      <div>
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">
          Selection (SelectionModal)
        </h3>
        <ThemeSelectionDemo />
      </div>
      <div>
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">
          Imperative (useModal hook)
        </h3>
        <ImperativeModalDemo />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Overview of all available modal types in the Modal Composer system.',
      },
    },
  },
}
