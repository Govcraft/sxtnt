import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { MagnifyingGlassIcon, EnvelopeIcon, UserIcon, LockClosedIcon, EyeIcon, EyeSlashIcon, CalendarIcon } from '@heroicons/react/20/solid'
import {
  FormField,
  FormFieldInput,
  FormFieldTextarea,
  FormFieldSelect,
  FormFieldSkeleton,
} from '@/src/components/molecules/form-field'
import { Button } from '@/src/components/atoms/button'

const meta: Meta<typeof FormFieldInput> = {
  title: 'Molecules/FormField',
  component: FormFieldInput,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Form Field molecule - composes label, input control, and helper/error text.

**Design Specs (component-specs-sxtnt.md §1.3):**
- Label: slate-700, 14px, medium weight, 4px margin-bottom
- Helper text: slate-500, 12px, 4px margin-top
- Error text: red-600, 12px, 4px margin-top
- Error state: border-red-500, icon indicator

**Features:**
- Three variants: Input, Textarea, Select
- Automatic ID generation for accessibility
- Required field indicator
- Error state with icon
- Leading/trailing icons for Input
- Loading skeleton state

**Usage:**
\`\`\`tsx
// Simple input
<FormField.Input
  label="Email"
  placeholder="you@example.com"
  type="email"
/>

// With error
<FormField.Input
  label="Email"
  error="Please enter a valid email address"
/>

// With icons
<FormField.Input
  label="Search"
  leadingIcon={<MagnifyingGlassIcon />}
  placeholder="Search issues..."
/>

// Textarea
<FormField.Textarea
  label="Description"
  helperText="Describe the issue in detail"
  rows={5}
/>

// Select
<FormField.Select label="Priority">
  <option value="">Select priority...</option>
  <option value="high">High</option>
  <option value="medium">Medium</option>
  <option value="low">Low</option>
</FormField.Select>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    helperText: { control: 'text' },
    error: { control: 'text' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof FormFieldInput>

// =============================================================================
// Input Variants
// =============================================================================

export const Default: Story = {
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    type: 'email',
  },
  render: (args) => (
    <div className="w-80">
      <FormField.Input {...args} />
    </div>
  ),
}

export const WithHelperText: Story = {
  name: 'With Helper Text',
  args: {
    label: 'Password',
    placeholder: 'Enter password',
    type: 'password',
    helperText: 'Password must be at least 8 characters',
  },
  render: (args) => (
    <div className="w-80">
      <FormField.Input {...args} />
    </div>
  ),
}

export const WithError: Story = {
  name: 'With Error',
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    type: 'email',
    error: 'Please enter a valid email address',
    defaultValue: 'invalid-email',
  },
  render: (args) => (
    <div className="w-80">
      <FormField.Input {...args} />
    </div>
  ),
}

export const Required: Story = {
  args: {
    label: 'Full name',
    placeholder: 'John Doe',
    required: true,
  },
  render: (args) => (
    <div className="w-80">
      <FormField.Input {...args} />
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    disabled: true,
    defaultValue: 'disabled@example.com',
  },
  render: (args) => (
    <div className="w-80">
      <FormField.Input {...args} />
    </div>
  ),
}

// =============================================================================
// Input with Icons
// =============================================================================

export const WithLeadingIcon: Story = {
  name: 'With Leading Icon',
  render: () => (
    <div className="w-80">
      <FormField.Input
        label="Search issues"
        placeholder="Search..."
        leadingIcon={<MagnifyingGlassIcon data-slot="icon" />}
      />
    </div>
  ),
}

export const WithTrailingIcon: Story = {
  name: 'With Trailing Icon',
  render: () => (
    <div className="w-80">
      <FormField.Input
        label="Email"
        placeholder="you@example.com"
        type="email"
        trailingIcon={<EnvelopeIcon data-slot="icon" />}
      />
    </div>
  ),
}

export const WithBothIcons: Story = {
  name: 'With Both Icons',
  render: () => (
    <div className="w-80">
      <FormField.Input
        label="Username"
        placeholder="Enter username"
        helperText="Choose a unique username"
        leadingIcon={<UserIcon data-slot="icon" />}
        trailingIcon={<MagnifyingGlassIcon data-slot="icon" />}
      />
    </div>
  ),
}

// =============================================================================
// Input Types
// =============================================================================

export const AllInputTypes: Story = {
  name: 'All Input Types',
  render: () => (
    <div className="flex w-80 flex-col gap-6">
      <FormField.Input
        label="Text"
        type="text"
        placeholder="Plain text input"
      />
      <FormField.Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        leadingIcon={<EnvelopeIcon data-slot="icon" />}
      />
      <FormField.Input
        label="Password"
        type="password"
        placeholder="Enter password"
        leadingIcon={<LockClosedIcon data-slot="icon" />}
      />
      <FormField.Input
        label="Number"
        type="number"
        placeholder="Enter a number"
      />
      <FormField.Input
        label="Phone"
        type="tel"
        placeholder="(555) 123-4567"
      />
      <FormField.Input
        label="URL"
        type="url"
        placeholder="https://example.com"
      />
      <FormField.Input
        label="Search"
        type="search"
        placeholder="Search..."
        leadingIcon={<MagnifyingGlassIcon data-slot="icon" />}
      />
      <FormField.Input
        label="Date"
        type="date"
        leadingIcon={<CalendarIcon data-slot="icon" />}
      />
    </div>
  ),
}

// =============================================================================
// Textarea Stories
// =============================================================================

export const TextareaDefault: Story = {
  name: 'Textarea: Default',
  render: () => (
    <div className="w-96">
      <FormField.Textarea
        label="Description"
        placeholder="Enter a description..."
      />
    </div>
  ),
}

export const TextareaWithHelper: Story = {
  name: 'Textarea: With Helper Text',
  render: () => (
    <div className="w-96">
      <FormField.Textarea
        label="Issue description"
        placeholder="Describe the issue in detail..."
        helperText="Include steps to reproduce if applicable"
        rows={5}
      />
    </div>
  ),
}

export const TextareaWithError: Story = {
  name: 'Textarea: With Error',
  render: () => (
    <div className="w-96">
      <FormField.Textarea
        label="Issue description"
        placeholder="Describe the issue..."
        error="Description is required and must be at least 20 characters"
        defaultValue="Too short"
      />
    </div>
  ),
}

export const TextareaNotResizable: Story = {
  name: 'Textarea: Not Resizable',
  render: () => (
    <div className="w-96">
      <FormField.Textarea
        label="Fixed size textarea"
        placeholder="This textarea cannot be resized"
        rows={4}
        resizable={false}
      />
    </div>
  ),
}

// =============================================================================
// Select Stories
// =============================================================================

export const SelectDefault: Story = {
  name: 'Select: Default',
  render: () => (
    <div className="w-80">
      <FormField.Select label="Priority">
        <option value="">Select priority...</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </FormField.Select>
    </div>
  ),
}

export const SelectWithHelper: Story = {
  name: 'Select: With Helper Text',
  render: () => (
    <div className="w-80">
      <FormField.Select
        label="Theme"
        helperText="Select the theme this issue belongs to"
      >
        <option value="">Select theme...</option>
        <option value="performance">Performance</option>
        <option value="security">Security</option>
        <option value="ux">User Experience</option>
        <option value="docs">Documentation</option>
      </FormField.Select>
    </div>
  ),
}

export const SelectWithError: Story = {
  name: 'Select: With Error',
  render: () => (
    <div className="w-80">
      <FormField.Select
        label="Status"
        error="Please select a status"
        required
      >
        <option value="">Select status...</option>
        <option value="open">Open</option>
        <option value="in-progress">In Progress</option>
        <option value="closed">Closed</option>
      </FormField.Select>
    </div>
  ),
}

export const SelectRequired: Story = {
  name: 'Select: Required',
  render: () => (
    <div className="w-80">
      <FormField.Select label="Repository" required>
        <option value="">Select repository...</option>
        <option value="owner/repo-1">owner/repo-1</option>
        <option value="owner/repo-2">owner/repo-2</option>
        <option value="owner/repo-3">owner/repo-3</option>
      </FormField.Select>
    </div>
  ),
}

export const SelectWithOptgroups: Story = {
  name: 'Select: With Option Groups',
  render: () => (
    <div className="w-80">
      <FormField.Select
        label="Assign to"
        helperText="Select a team member"
      >
        <option value="">Unassigned</option>
        <optgroup label="Engineering">
          <option value="alice">Alice Chen</option>
          <option value="bob">Bob Smith</option>
        </optgroup>
        <optgroup label="Design">
          <option value="carol">Carol Williams</option>
          <option value="dave">Dave Brown</option>
        </optgroup>
      </FormField.Select>
    </div>
  ),
}

// =============================================================================
// States Overview
// =============================================================================

export const AllStates: Story = {
  name: 'All States',
  render: () => (
    <div className="flex w-80 flex-col gap-6">
      <FormField.Input
        label="Default"
        placeholder="Default state"
      />
      <FormField.Input
        label="With helper text"
        placeholder="Enter value"
        helperText="This is helpful information"
      />
      <FormField.Input
        label="Required"
        placeholder="Required field"
        required
      />
      <FormField.Input
        label="With error"
        placeholder="Error state"
        error="This field has an error"
        defaultValue="Invalid value"
      />
      <FormField.Input
        label="Disabled"
        placeholder="Disabled state"
        disabled
        defaultValue="Cannot edit"
      />
    </div>
  ),
}

// =============================================================================
// Loading Skeleton
// =============================================================================

export const SkeletonInput: Story = {
  name: 'Skeleton: Input',
  render: () => (
    <div className="w-80">
      <FormField.Skeleton variant="input" />
    </div>
  ),
}

export const SkeletonTextarea: Story = {
  name: 'Skeleton: Textarea',
  render: () => (
    <div className="w-80">
      <FormField.Skeleton variant="textarea" />
    </div>
  ),
}

export const SkeletonWithHelper: Story = {
  name: 'Skeleton: With Helper Text',
  render: () => (
    <div className="w-80">
      <FormField.Skeleton variant="input" showHelperText />
    </div>
  ),
}

export const SkeletonForm: Story = {
  name: 'Skeleton: Form',
  render: () => (
    <div className="flex w-80 flex-col gap-6">
      <FormField.Skeleton variant="input" />
      <FormField.Skeleton variant="input" showHelperText />
      <FormField.Skeleton variant="textarea" />
      <FormField.Skeleton variant="select" />
    </div>
  ),
}

// =============================================================================
// Interactive Demo
// =============================================================================

function InteractiveFormDemo() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    description: '',
    priority: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showPassword, setShowPassword] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    if (formData.description && formData.description.length < 20) {
      newErrors.description = 'Description must be at least 20 characters'
    }

    if (!formData.priority) {
      newErrors.priority = 'Please select a priority'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      alert('Form submitted successfully!')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-96 flex-col gap-6">
      <FormField.Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        required
        leadingIcon={<EnvelopeIcon data-slot="icon" />}
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        error={errors.email}
      />

      <div className="relative">
        <FormField.Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter password"
          required
          leadingIcon={<LockClosedIcon data-slot="icon" />}
          helperText="Must be at least 8 characters"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          error={errors.password}
        />
        <button
          type="button"
          className="absolute right-3 top-10 text-zinc-400 hover:text-zinc-600"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? (
            <EyeSlashIcon className="h-5 w-5" />
          ) : (
            <EyeIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      <FormField.Textarea
        label="Description"
        placeholder="Describe your issue..."
        helperText="Optional, but helps us understand your needs"
        rows={4}
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        error={errors.description}
      />

      <FormField.Select
        label="Priority"
        required
        value={formData.priority}
        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
        error={errors.priority}
      >
        <option value="">Select priority...</option>
        <option value="high">High - Critical issue</option>
        <option value="medium">Medium - Important</option>
        <option value="low">Low - Nice to have</option>
      </FormField.Select>

      <div className="flex gap-3">
        <Button type="submit">Submit</Button>
        <Button
          type="button"
          outline
          onClick={() => {
            setFormData({ email: '', password: '', description: '', priority: '' })
            setErrors({})
          }}
        >
          Reset
        </Button>
      </div>
    </form>
  )
}

export const InteractiveForm: Story = {
  name: 'Interactive Form',
  parameters: {
    docs: {
      description: {
        story: 'Interactive form demonstrating validation, error states, and form submission.',
      },
    },
  },
  render: () => <InteractiveFormDemo />,
}

// =============================================================================
// sxtnt-specific Examples
// =============================================================================

export const SxtntIssueForm: Story = {
  name: 'sxtnt: Issue Triage Form',
  render: () => (
    <div className="flex w-96 flex-col gap-6">
      <FormField.Select
        label="Theme"
        helperText="Assign this issue to a theme"
        required
      >
        <option value="">Select theme...</option>
        <option value="performance">Performance Issues</option>
        <option value="security">Security Concerns</option>
        <option value="ux">User Experience</option>
        <option value="docs">Documentation</option>
      </FormField.Select>

      <FormField.Select label="Priority" required>
        <option value="">Select priority...</option>
        <option value="high">HIGH - Immediate attention needed</option>
        <option value="medium">MEDIUM - Should be addressed soon</option>
        <option value="low">LOW - Can wait</option>
      </FormField.Select>

      <FormField.Textarea
        label="Triage notes"
        placeholder="Add notes about this issue..."
        helperText="Your notes will be added to the Living Summary"
        rows={3}
      />
    </div>
  ),
}

export const SxtntSettingsForm: Story = {
  name: 'sxtnt: Settings Form',
  render: () => (
    <div className="flex w-96 flex-col gap-6">
      <FormField.Input
        label="Repository"
        placeholder="owner/repository"
        helperText="The GitHub repository to connect"
        leadingIcon={<MagnifyingGlassIcon data-slot="icon" />}
      />

      <FormField.Input
        label="GitHub Token"
        type="password"
        placeholder="ghp_xxxxxxxxxxxx"
        helperText="Personal access token with repo scope"
        required
      />

      <FormField.Select
        label="Sync frequency"
        helperText="How often to sync issues from GitHub"
      >
        <option value="5">Every 5 minutes</option>
        <option value="15">Every 15 minutes</option>
        <option value="30">Every 30 minutes</option>
        <option value="60">Every hour</option>
      </FormField.Select>

      <FormField.Select label="AI Model">
        <option value="gpt-4">GPT-4 (Best quality)</option>
        <option value="gpt-3.5">GPT-3.5 Turbo (Faster)</option>
        <option value="claude">Claude 3 (Alternative)</option>
      </FormField.Select>
    </div>
  ),
}

export const SxtntGoalForm: Story = {
  name: 'sxtnt: Goal Creation Form',
  render: () => (
    <div className="flex w-96 flex-col gap-6">
      <FormField.Input
        label="Goal title"
        placeholder="e.g., Improve Performance"
        required
      />

      <FormField.Textarea
        label="Description"
        placeholder="Describe what this goal aims to achieve..."
        rows={4}
        required
      />

      <FormField.Select label="Target release">
        <option value="">No target release</option>
        <option value="v2.0">v2.0</option>
        <option value="v2.1">v2.1</option>
        <option value="v3.0">v3.0</option>
      </FormField.Select>

      <FormField.Select label="Status" required>
        <option value="planned">Planned</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
        <option value="deferred">Deferred</option>
      </FormField.Select>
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
FormField components are accessible by default:

- **Label association**: Labels are properly associated with inputs via \`htmlFor\`/\`id\`
- **Error description**: Error messages use \`aria-describedby\` for screen reader support
- **Required indicator**: Required fields have \`aria-required="true"\` and visual asterisk
- **Invalid state**: Error inputs have \`aria-invalid="true"\`
- **Disabled state**: Disabled inputs have proper \`disabled\` attribute

**Keyboard Navigation:**
- Tab to move between fields
- Enter/Space to interact with selects
- Arrow keys to navigate select options
        `,
      },
    },
  },
  render: () => (
    <div className="flex w-80 flex-col gap-6">
      <FormField.Input
        label="Required field"
        placeholder="This field is required"
        required
        helperText="aria-required='true' is set"
      />
      <FormField.Input
        label="Error field"
        error="This error is announced to screen readers"
        defaultValue="invalid"
      />
      <FormField.Input
        label="Disabled field"
        disabled
        defaultValue="Cannot edit"
        helperText="Field is disabled"
      />
    </div>
  ),
}

// =============================================================================
// Dark Mode
// =============================================================================

export const DarkMode: Story = {
  name: 'Dark Mode',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark flex w-80 flex-col gap-6 rounded-lg bg-zinc-900 p-6">
      <FormField.Input
        label="Email"
        placeholder="you@example.com"
        type="email"
        leadingIcon={<EnvelopeIcon data-slot="icon" />}
      />
      <FormField.Input
        label="With error"
        error="This field has an error"
        defaultValue="Invalid"
      />
      <FormField.Textarea
        label="Description"
        placeholder="Enter description..."
        helperText="Helper text in dark mode"
      />
      <FormField.Select label="Theme">
        <option value="">Select theme...</option>
        <option value="performance">Performance</option>
        <option value="security">Security</option>
      </FormField.Select>
    </div>
  ),
}
