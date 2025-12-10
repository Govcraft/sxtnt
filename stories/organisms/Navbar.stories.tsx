import type { Meta, StoryObj } from '@storybook/react'
import {
  HomeIcon,
  RectangleStackIcon,
  MapIcon,
  InboxIcon,
  MagnifyingGlassIcon,
  Cog6ToothIcon,
  BellIcon,
} from '@heroicons/react/20/solid'
import {
  Navbar,
  NavbarDivider,
  NavbarSection,
  NavbarSpacer,
  NavbarItem,
  NavbarLabel,
} from '@/src/components/atoms/navbar'
import { Avatar } from '@/src/components/atoms/avatar'

const meta: Meta<typeof Navbar> = {
  title: 'Organisms/Navbar',
  component: Navbar,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Top navigation bar component built on Headless UI. Features animated current state indicator
and responsive design.

Used as the primary navigation in the sxtnt application header.
        `,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="border-b border-zinc-200 bg-white px-4 dark:border-zinc-700 dark:bg-zinc-900">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Navbar>

export const Default: Story = {
  render: () => (
    <Navbar>
      <NavbarSection>
        <NavbarItem href="#" current>
          <HomeIcon className="size-5" data-slot="icon" />
          <NavbarLabel>Dashboard</NavbarLabel>
        </NavbarItem>
        <NavbarItem href="#">
          <InboxIcon className="size-5" data-slot="icon" />
          <NavbarLabel>Issues</NavbarLabel>
        </NavbarItem>
        <NavbarItem href="#">
          <RectangleStackIcon className="size-5" data-slot="icon" />
          <NavbarLabel>Themes</NavbarLabel>
        </NavbarItem>
        <NavbarItem href="#">
          <MapIcon className="size-5" data-slot="icon" />
          <NavbarLabel>Roadmap</NavbarLabel>
        </NavbarItem>
      </NavbarSection>
      <NavbarSpacer />
      <NavbarSection>
        <NavbarItem href="#">
          <MagnifyingGlassIcon className="size-5" data-slot="icon" />
        </NavbarItem>
        <NavbarItem href="#">
          <Cog6ToothIcon className="size-5" data-slot="icon" />
        </NavbarItem>
      </NavbarSection>
    </Navbar>
  ),
}

export const WithAvatar: Story = {
  render: () => (
    <Navbar>
      <NavbarSection>
        <NavbarItem href="#" current>
          <NavbarLabel>Dashboard</NavbarLabel>
        </NavbarItem>
        <NavbarItem href="#">
          <NavbarLabel>Issues</NavbarLabel>
        </NavbarItem>
        <NavbarItem href="#">
          <NavbarLabel>Themes</NavbarLabel>
        </NavbarItem>
      </NavbarSection>
      <NavbarSpacer />
      <NavbarSection>
        <NavbarItem href="#">
          <BellIcon className="size-5" data-slot="icon" />
        </NavbarItem>
        <NavbarDivider />
        <NavbarItem href="#">
          <Avatar
            src="https://github.com/shadcn.png"
            className="size-7"
            alt="User"
          />
        </NavbarItem>
      </NavbarSection>
    </Navbar>
  ),
}

export const IconOnly: Story = {
  render: () => (
    <Navbar>
      <NavbarSection>
        <NavbarItem href="#" current>
          <HomeIcon className="size-5" data-slot="icon" />
        </NavbarItem>
        <NavbarItem href="#">
          <InboxIcon className="size-5" data-slot="icon" />
        </NavbarItem>
        <NavbarItem href="#">
          <RectangleStackIcon className="size-5" data-slot="icon" />
        </NavbarItem>
        <NavbarItem href="#">
          <MapIcon className="size-5" data-slot="icon" />
        </NavbarItem>
      </NavbarSection>
    </Navbar>
  ),
}

export const SxtntHeader: Story = {
  name: 'sxtnt: Application Header',
  render: () => (
    <Navbar>
      <NavbarSection>
        <NavbarItem href="#">
          <span className="text-lg font-bold text-blue-600">sxtnt</span>
        </NavbarItem>
        <NavbarDivider />
        <NavbarItem href="#">
          <span className="text-sm text-zinc-500">owner/repo-name</span>
        </NavbarItem>
      </NavbarSection>
      <NavbarSpacer />
      <NavbarSection>
        <NavbarItem href="#" current>
          <HomeIcon className="size-5" data-slot="icon" />
          <NavbarLabel>Dashboard</NavbarLabel>
        </NavbarItem>
        <NavbarItem href="#">
          <InboxIcon className="size-5" data-slot="icon" />
          <NavbarLabel>Issues</NavbarLabel>
        </NavbarItem>
        <NavbarItem href="#">
          <RectangleStackIcon className="size-5" data-slot="icon" />
          <NavbarLabel>Themes</NavbarLabel>
        </NavbarItem>
        <NavbarItem href="#">
          <MapIcon className="size-5" data-slot="icon" />
          <NavbarLabel>Roadmap</NavbarLabel>
        </NavbarItem>
      </NavbarSection>
      <NavbarSpacer />
      <NavbarSection>
        <NavbarItem>
          <MagnifyingGlassIcon className="size-5" data-slot="icon" />
        </NavbarItem>
        <NavbarItem>
          <Cog6ToothIcon className="size-5" data-slot="icon" />
        </NavbarItem>
        <NavbarDivider />
        <NavbarItem>
          <Avatar
            src="https://github.com/shadcn.png"
            className="size-7"
            alt="User"
          />
        </NavbarItem>
      </NavbarSection>
    </Navbar>
  ),
}

export const CurrentStates: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="border-b border-zinc-200 dark:border-zinc-700">
        <Navbar>
          <NavbarSection>
            <NavbarItem href="#" current>
              <NavbarLabel>Dashboard</NavbarLabel>
            </NavbarItem>
            <NavbarItem href="#">
              <NavbarLabel>Issues</NavbarLabel>
            </NavbarItem>
            <NavbarItem href="#">
              <NavbarLabel>Themes</NavbarLabel>
            </NavbarItem>
          </NavbarSection>
        </Navbar>
      </div>

      <div className="border-b border-zinc-200 dark:border-zinc-700">
        <Navbar>
          <NavbarSection>
            <NavbarItem href="#">
              <NavbarLabel>Dashboard</NavbarLabel>
            </NavbarItem>
            <NavbarItem href="#" current>
              <NavbarLabel>Issues</NavbarLabel>
            </NavbarItem>
            <NavbarItem href="#">
              <NavbarLabel>Themes</NavbarLabel>
            </NavbarItem>
          </NavbarSection>
        </Navbar>
      </div>

      <div className="border-b border-zinc-200 dark:border-zinc-700">
        <Navbar>
          <NavbarSection>
            <NavbarItem href="#">
              <NavbarLabel>Dashboard</NavbarLabel>
            </NavbarItem>
            <NavbarItem href="#">
              <NavbarLabel>Issues</NavbarLabel>
            </NavbarItem>
            <NavbarItem href="#" current>
              <NavbarLabel>Themes</NavbarLabel>
            </NavbarItem>
          </NavbarSection>
        </Navbar>
      </div>
    </div>
  ),
}
