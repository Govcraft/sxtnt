import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  Fieldset,
  Legend,
  FieldGroup,
  Field,
  Label,
  Description,
  ErrorMessage,
} from '@/src/components/atoms/fieldset'
import { Input } from '@/src/components/atoms/input'
import { Select } from '@/src/components/atoms/select'
import { Textarea } from '@/src/components/atoms/textarea'
import { Checkbox, CheckboxField } from '@/src/components/atoms/checkbox'
import { Button } from '@/src/components/atoms/button'

const meta: Meta = {
  title: 'Atoms/Fieldset',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Form fieldset components for grouping related form controls. Includes Legend,
FieldGroup, Field, Label, Description, and ErrorMessage components.

Features:
- Semantic HTML fieldset/legend
- Consistent spacing and layout
- Error message display
- Description text support
- Disabled state propagation
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj

export const BasicFieldset: Story = {
  render: () => (
    <Fieldset className="w-96">
      <Legend>Personal Information</Legend>
      <FieldGroup>
        <Field>
          <Label>Full Name</Label>
          <Input placeholder="John Doe" />
        </Field>
        <Field>
          <Label>Email</Label>
          <Input type="email" placeholder="john@example.com" />
        </Field>
      </FieldGroup>
    </Fieldset>
  ),
}

export const WithDescriptions: Story = {
  render: () => (
    <Fieldset className="w-96">
      <Legend>Account Settings</Legend>
      <FieldGroup>
        <Field>
          <Label>Username</Label>
          <Description>This will be your public display name.</Description>
          <Input placeholder="johndoe" />
        </Field>
        <Field>
          <Label>Bio</Label>
          <Description>Tell others about yourself in 160 characters or less.</Description>
          <Textarea placeholder="I'm a developer..." rows={3} />
        </Field>
      </FieldGroup>
    </Fieldset>
  ),
}

export const WithErrors: Story = {
  render: () => (
    <Fieldset className="w-96">
      <Legend>Registration</Legend>
      <FieldGroup>
        <Field>
          <Label>Email</Label>
          <Input type="email" data-invalid placeholder="invalid-email" />
          <ErrorMessage>Please enter a valid email address.</ErrorMessage>
        </Field>
        <Field>
          <Label>Password</Label>
          <Input type="password" data-invalid />
          <ErrorMessage>Password must be at least 8 characters.</ErrorMessage>
        </Field>
      </FieldGroup>
    </Fieldset>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Fieldset className="w-96" disabled>
      <Legend>Locked Settings</Legend>
      <FieldGroup>
        <Field>
          <Label>Organization</Label>
          <Input defaultValue="Acme Corp" />
        </Field>
        <Field>
          <Label>Plan</Label>
          <Select defaultValue="enterprise">
            <option value="enterprise">Enterprise</option>
          </Select>
        </Field>
      </FieldGroup>
    </Fieldset>
  ),
}

export const ComplexForm: Story = {
  render: () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      role: 'developer',
      bio: '',
      notifications: false,
    })

    return (
      <form className="w-[28rem] space-y-6">
        <Fieldset>
          <Legend>Profile Information</Legend>
          <FieldGroup>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <Label>First Name</Label>
                <Input placeholder="John" />
              </Field>
              <Field>
                <Label>Last Name</Label>
                <Input placeholder="Doe" />
              </Field>
            </div>
            <Field>
              <Label>Email</Label>
              <Input type="email" placeholder="john@example.com" />
            </Field>
            <Field>
              <Label>Role</Label>
              <Select defaultValue="developer">
                <option value="developer">Developer</option>
                <option value="designer">Designer</option>
                <option value="manager">Manager</option>
              </Select>
            </Field>
          </FieldGroup>
        </Fieldset>

        <Fieldset>
          <Legend>Preferences</Legend>
          <FieldGroup>
            <Field>
              <Label>Bio</Label>
              <Description>Write a short description about yourself.</Description>
              <Textarea rows={3} placeholder="Tell us about yourself..." />
            </Field>
            <CheckboxField>
              <Checkbox />
              <Label>Email notifications</Label>
              <Description>Receive updates about your account.</Description>
            </CheckboxField>
          </FieldGroup>
        </Fieldset>

        <div className="flex justify-end gap-3">
          <Button plain>Cancel</Button>
          <Button>Save Changes</Button>
        </div>
      </form>
    )
  },
}

export const CreateIssueForm: Story = {
  name: 'sxtnt: Create Issue Form',
  render: () => (
    <form className="w-[32rem] space-y-6">
      <Fieldset>
        <Legend>Issue Details</Legend>
        <FieldGroup>
          <Field>
            <Label>Title</Label>
            <Description>A clear, concise summary of the issue.</Description>
            <Input placeholder="Bug: Application crashes when..." />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <Label>Type</Label>
              <Select defaultValue="">
                <option value="">Select type...</option>
                <option value="bug">Bug</option>
                <option value="feature">Feature</option>
                <option value="enhancement">Enhancement</option>
              </Select>
            </Field>
            <Field>
              <Label>Priority</Label>
              <Select defaultValue="">
                <option value="">Select priority...</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </Select>
            </Field>
          </div>
          <Field>
            <Label>Description</Label>
            <Description>Provide as much detail as possible.</Description>
            <Textarea rows={5} placeholder="Steps to reproduce..." />
          </Field>
        </FieldGroup>
      </Fieldset>

      <Fieldset>
        <Legend>Organization</Legend>
        <FieldGroup>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <Label>Theme</Label>
              <Select defaultValue="">
                <option value="">Auto-detect</option>
                <option value="performance">Performance</option>
                <option value="ux">User Experience</option>
                <option value="security">Security</option>
              </Select>
            </Field>
            <Field>
              <Label>Milestone</Label>
              <Select defaultValue="">
                <option value="">No milestone</option>
                <option value="v2.0">v2.0 Release</option>
                <option value="v2.1">v2.1 Release</option>
              </Select>
            </Field>
          </div>
          <CheckboxField>
            <Checkbox />
            <Label>Add to triage queue</Label>
            <Description>This issue will appear in the triage queue for review.</Description>
          </CheckboxField>
        </FieldGroup>
      </Fieldset>

      <div className="flex justify-end gap-3">
        <Button plain>Cancel</Button>
        <Button>Create Issue</Button>
      </div>
    </form>
  ),
}

export const GoalSettingsForm: Story = {
  name: 'sxtnt: Goal Settings Form',
  render: () => (
    <form className="w-[28rem] space-y-6">
      <Fieldset>
        <Legend>Goal Configuration</Legend>
        <FieldGroup>
          <Field>
            <Label>Goal Title</Label>
            <Input placeholder="v2.0 Release" />
          </Field>
          <Field>
            <Label>Description</Label>
            <Textarea rows={3} placeholder="Major release with new features..." />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <Label>Status</Label>
              <Select defaultValue="in_progress">
                <option value="not_started">Not Started</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="blocked">Blocked</option>
              </Select>
            </Field>
            <Field>
              <Label>Target Release</Label>
              <Input placeholder="Q1 2025" />
            </Field>
          </div>
        </FieldGroup>
      </Fieldset>

      <div className="flex justify-end gap-3">
        <Button plain>Cancel</Button>
        <Button>Save Goal</Button>
      </div>
    </form>
  ),
}
