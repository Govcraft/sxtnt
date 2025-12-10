import type { Meta, StoryObj } from '@storybook/react'
import { ChevronDownIcon, CodeBracketIcon, Cog6ToothIcon, ArrowRightOnRectangleIcon, UserIcon, QuestionMarkCircleIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid'
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
  DropdownHeader,
  DropdownSection,
  DropdownHeading,
  DropdownDivider,
  DropdownLabel,
  DropdownDescription,
  DropdownShortcut,
} from '@/src/components/molecules'
import { Button } from '@/src/components/atoms/button'
import { Avatar } from '@/src/components/atoms/avatar'

const meta: Meta = {
  title: 'Molecules/Dropdown',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Dropdown menu component built on Headless UI Menu. Provides accessible keyboard navigation,
focus management, and smooth transitions.

Features:
- Multiple anchor positions
- Sections with headings
- Keyboard shortcuts
- Icons and avatars
- Descriptions for items
        `,
      },
    },
  },
}

export default meta

export const Default: StoryObj = {
  render: () => (
    <Dropdown>
      <DropdownButton outline>
        Options
        <ChevronDownIcon className="size-4" data-slot="icon" />
      </DropdownButton>
      <DropdownMenu>
        <DropdownItem>
          <DropdownLabel>Edit</DropdownLabel>
        </DropdownItem>
        <DropdownItem>
          <DropdownLabel>Duplicate</DropdownLabel>
        </DropdownItem>
        <DropdownDivider />
        <DropdownItem>
          <DropdownLabel>Archive</DropdownLabel>
        </DropdownItem>
        <DropdownItem>
          <DropdownLabel>Delete</DropdownLabel>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  ),
}

export const WithIcons: StoryObj = {
  render: () => (
    <Dropdown>
      <DropdownButton outline>
        Actions
        <ChevronDownIcon className="size-4" data-slot="icon" />
      </DropdownButton>
      <DropdownMenu>
        <DropdownItem>
          <UserIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Profile</DropdownLabel>
        </DropdownItem>
        <DropdownItem>
          <Cog6ToothIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Settings</DropdownLabel>
        </DropdownItem>
        <DropdownDivider />
        <DropdownItem>
          <QuestionMarkCircleIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Help</DropdownLabel>
        </DropdownItem>
        <DropdownItem>
          <ArrowRightOnRectangleIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Sign out</DropdownLabel>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  ),
}

export const WithShortcuts: StoryObj = {
  render: () => (
    <Dropdown>
      <DropdownButton outline>
        Edit
        <ChevronDownIcon className="size-4" data-slot="icon" />
      </DropdownButton>
      <DropdownMenu>
        <DropdownItem>
          <DropdownLabel>Undo</DropdownLabel>
          <DropdownShortcut keys="⌘Z" />
        </DropdownItem>
        <DropdownItem>
          <DropdownLabel>Redo</DropdownLabel>
          <DropdownShortcut keys="⇧⌘Z" />
        </DropdownItem>
        <DropdownDivider />
        <DropdownItem>
          <DropdownLabel>Cut</DropdownLabel>
          <DropdownShortcut keys="⌘X" />
        </DropdownItem>
        <DropdownItem>
          <DropdownLabel>Copy</DropdownLabel>
          <DropdownShortcut keys="⌘C" />
        </DropdownItem>
        <DropdownItem>
          <DropdownLabel>Paste</DropdownLabel>
          <DropdownShortcut keys="⌘V" />
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  ),
}

export const WithSections: StoryObj = {
  render: () => (
    <Dropdown>
      <DropdownButton outline>
        Menu
        <ChevronDownIcon className="size-4" data-slot="icon" />
      </DropdownButton>
      <DropdownMenu>
        <DropdownSection>
          <DropdownHeading>Account</DropdownHeading>
          <DropdownItem>
            <UserIcon className="size-4" data-slot="icon" />
            <DropdownLabel>Profile</DropdownLabel>
          </DropdownItem>
          <DropdownItem>
            <Cog6ToothIcon className="size-4" data-slot="icon" />
            <DropdownLabel>Settings</DropdownLabel>
          </DropdownItem>
        </DropdownSection>
        <DropdownDivider />
        <DropdownSection>
          <DropdownHeading>Help</DropdownHeading>
          <DropdownItem>
            <QuestionMarkCircleIcon className="size-4" data-slot="icon" />
            <DropdownLabel>Documentation</DropdownLabel>
          </DropdownItem>
          <DropdownItem>
            <ArrowTopRightOnSquareIcon className="size-4" data-slot="icon" />
            <DropdownLabel>Support</DropdownLabel>
          </DropdownItem>
        </DropdownSection>
      </DropdownMenu>
    </Dropdown>
  ),
}

export const WithDescriptions: StoryObj = {
  render: () => (
    <Dropdown>
      <DropdownButton outline>
        Repository
        <ChevronDownIcon className="size-4" data-slot="icon" />
      </DropdownButton>
      <DropdownMenu>
        <DropdownItem>
          <CodeBracketIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Create branch</DropdownLabel>
          <DropdownDescription>Create a new branch from main</DropdownDescription>
        </DropdownItem>
        <DropdownItem>
          <Cog6ToothIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Repository settings</DropdownLabel>
          <DropdownDescription>Manage repository configuration</DropdownDescription>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  ),
}

export const WithHeader: StoryObj = {
  render: () => (
    <Dropdown>
      <DropdownButton outline>
        Account
        <ChevronDownIcon className="size-4" data-slot="icon" />
      </DropdownButton>
      <DropdownMenu>
        <DropdownHeader>
          <div className="flex items-center gap-3 py-1">
            <Avatar
              src="https://github.com/shadcn.png"
              className="size-10"
              alt="User avatar"
            />
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-white">John Doe</p>
              <p className="text-xs text-zinc-500">john@example.com</p>
            </div>
          </div>
        </DropdownHeader>
        <DropdownDivider />
        <DropdownItem>
          <UserIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Profile</DropdownLabel>
        </DropdownItem>
        <DropdownItem>
          <Cog6ToothIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Settings</DropdownLabel>
        </DropdownItem>
        <DropdownDivider />
        <DropdownItem>
          <ArrowRightOnRectangleIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Sign out</DropdownLabel>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  ),
}

export const RepositorySelector: StoryObj = {
  name: 'sxtnt: Repository Selector',
  render: () => (
    <Dropdown>
      <DropdownButton outline>
        <CodeBracketIcon className="size-4" data-slot="icon" />
        owner/repo-name
        <ChevronDownIcon className="size-4" data-slot="icon" />
      </DropdownButton>
      <DropdownMenu>
        <DropdownSection>
          <DropdownHeading>Your repositories</DropdownHeading>
          <DropdownItem>
            <CodeBracketIcon className="size-4" data-slot="icon" />
            <DropdownLabel>owner/repo-name</DropdownLabel>
          </DropdownItem>
          <DropdownItem>
            <CodeBracketIcon className="size-4" data-slot="icon" />
            <DropdownLabel>owner/another-repo</DropdownLabel>
          </DropdownItem>
          <DropdownItem>
            <CodeBracketIcon className="size-4" data-slot="icon" />
            <DropdownLabel>owner/third-repo</DropdownLabel>
          </DropdownItem>
        </DropdownSection>
        <DropdownDivider />
        <DropdownItem>
          <ArrowTopRightOnSquareIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Add repository</DropdownLabel>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  ),
}

export const UserMenu: StoryObj = {
  name: 'sxtnt: User Menu',
  render: () => (
    <Dropdown>
      <DropdownButton plain className="p-1">
        <Avatar
          src="https://github.com/shadcn.png"
          className="size-8"
          alt="User avatar"
        />
      </DropdownButton>
      <DropdownMenu anchor="bottom end">
        <DropdownHeader>
          <div className="py-1">
            <p className="text-sm font-medium text-zinc-900 dark:text-white">@johndoe</p>
            <p className="text-xs text-zinc-500">john@example.com</p>
          </div>
        </DropdownHeader>
        <DropdownDivider />
        <DropdownItem>
          <UserIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Your profile</DropdownLabel>
        </DropdownItem>
        <DropdownItem>
          <Cog6ToothIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Settings</DropdownLabel>
          <DropdownShortcut keys="⌘," />
        </DropdownItem>
        <DropdownDivider />
        <DropdownItem>
          <QuestionMarkCircleIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Help & Documentation</DropdownLabel>
        </DropdownItem>
        <DropdownDivider />
        <DropdownItem>
          <ArrowRightOnRectangleIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Sign out</DropdownLabel>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  ),
}

export const AnchorPositions: StoryObj = {
  render: () => (
    <div className="flex gap-4">
      <Dropdown>
        <DropdownButton outline>Bottom Start</DropdownButton>
        <DropdownMenu anchor="bottom start">
          <DropdownItem><DropdownLabel>Option 1</DropdownLabel></DropdownItem>
          <DropdownItem><DropdownLabel>Option 2</DropdownLabel></DropdownItem>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton outline>Bottom End</DropdownButton>
        <DropdownMenu anchor="bottom end">
          <DropdownItem><DropdownLabel>Option 1</DropdownLabel></DropdownItem>
          <DropdownItem><DropdownLabel>Option 2</DropdownLabel></DropdownItem>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton outline>Top Start</DropdownButton>
        <DropdownMenu anchor="top start">
          <DropdownItem><DropdownLabel>Option 1</DropdownLabel></DropdownItem>
          <DropdownItem><DropdownLabel>Option 2</DropdownLabel></DropdownItem>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton outline>Top End</DropdownButton>
        <DropdownMenu anchor="top end">
          <DropdownItem><DropdownLabel>Option 1</DropdownLabel></DropdownItem>
          <DropdownItem><DropdownLabel>Option 2</DropdownLabel></DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </div>
  ),
}
