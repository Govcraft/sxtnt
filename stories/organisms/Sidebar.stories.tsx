import type { Meta, StoryObj } from '@storybook/react'
import { HomeIcon, RectangleStackIcon, FlagIcon, InboxIcon, Cog6ToothIcon, QuestionMarkCircleIcon, CodeBracketIcon, SparklesIcon } from '@heroicons/react/20/solid'
import {
  Sidebar,
  SidebarHeader,
  SidebarBody,
  SidebarFooter,
  SidebarSection,
  SidebarDivider,
  SidebarSpacer,
  SidebarHeading,
  SidebarItem,
  SidebarLabel,
} from '@/src/components/organisms'
import { Avatar } from '@/src/components/atoms/avatar'

const meta: Meta<typeof Sidebar> = {
  title: 'Organisms/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Sidebar navigation component with header, body, and footer sections.
Supports sections with headings, animated current state indicator, and icons.

Primary navigation pattern for desktop layouts in sxtnt.
        `,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="h-[600px] w-64 border-r border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Sidebar>

export const Default: Story = {
  render: () => (
    <Sidebar>
      <SidebarBody>
        <SidebarSection>
          <SidebarItem href="#" current>
            <HomeIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Dashboard</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <InboxIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Issues</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <RectangleStackIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Themes</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <FlagIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Roadmap</SidebarLabel>
          </SidebarItem>
        </SidebarSection>
      </SidebarBody>
    </Sidebar>
  ),
}

export const WithHeaderAndFooter: Story = {
  render: () => (
    <Sidebar>
      <SidebarHeader>
        <SidebarSection>
          <SidebarItem href="#">
            <span className="text-lg font-bold text-blue-600">sxtnt</span>
          </SidebarItem>
        </SidebarSection>
      </SidebarHeader>

      <SidebarBody>
        <SidebarSection>
          <SidebarItem href="#" current>
            <HomeIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Dashboard</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <InboxIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Issues</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <RectangleStackIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Themes</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <FlagIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Roadmap</SidebarLabel>
          </SidebarItem>
        </SidebarSection>

        <SidebarSpacer />

        <SidebarSection>
          <SidebarItem href="#">
            <Cog6ToothIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Settings</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <QuestionMarkCircleIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Help</SidebarLabel>
          </SidebarItem>
        </SidebarSection>
      </SidebarBody>

      <SidebarFooter>
        <SidebarSection>
          <SidebarItem href="#">
            <Avatar
              src="https://github.com/shadcn.png"
              className="size-6"
              alt="User"
            />
            <SidebarLabel>@johndoe</SidebarLabel>
          </SidebarItem>
        </SidebarSection>
      </SidebarFooter>
    </Sidebar>
  ),
}

export const WithSections: Story = {
  render: () => (
    <Sidebar>
      <SidebarBody>
        <SidebarSection>
          <SidebarHeading>Navigation</SidebarHeading>
          <SidebarItem href="#" current>
            <HomeIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Dashboard</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <InboxIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Issues</SidebarLabel>
          </SidebarItem>
        </SidebarSection>

        <SidebarSection>
          <SidebarHeading>AI Features</SidebarHeading>
          <SidebarItem href="#">
            <RectangleStackIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Themes</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <SparklesIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Summaries</SidebarLabel>
          </SidebarItem>
        </SidebarSection>

        <SidebarSection>
          <SidebarHeading>Planning</SidebarHeading>
          <SidebarItem href="#">
            <FlagIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Roadmap</SidebarLabel>
          </SidebarItem>
        </SidebarSection>
      </SidebarBody>
    </Sidebar>
  ),
}

export const SxtntSidebar: Story = {
  name: 'sxtnt: Application Sidebar',
  render: () => (
    <Sidebar>
      <SidebarHeader>
        <SidebarSection>
          <SidebarItem href="#">
            <CodeBracketIcon className="size-5 text-blue-600" data-slot="icon" />
            <SidebarLabel>owner/repo-name</SidebarLabel>
          </SidebarItem>
        </SidebarSection>
      </SidebarHeader>

      <SidebarBody>
        <SidebarSection>
          <SidebarItem href="#" current>
            <HomeIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Dashboard</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <InboxIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Triage Queue</SidebarLabel>
            <span className="ml-auto rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700 dark:bg-red-500/20 dark:text-red-400">
              12
            </span>
          </SidebarItem>
        </SidebarSection>

        <SidebarDivider />

        <SidebarSection>
          <SidebarHeading>Intelligence</SidebarHeading>
          <SidebarItem href="#">
            <RectangleStackIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Themes</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <SparklesIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Living Summaries</SidebarLabel>
          </SidebarItem>
        </SidebarSection>

        <SidebarDivider />

        <SidebarSection>
          <SidebarHeading>Planning</SidebarHeading>
          <SidebarItem href="#">
            <FlagIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Roadmap</SidebarLabel>
          </SidebarItem>
        </SidebarSection>

        <SidebarSpacer />

        <SidebarSection>
          <SidebarItem href="#">
            <Cog6ToothIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Settings</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <QuestionMarkCircleIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Help & Docs</SidebarLabel>
          </SidebarItem>
        </SidebarSection>
      </SidebarBody>

      <SidebarFooter>
        <SidebarSection>
          <SidebarItem href="#">
            <Avatar
              src="https://github.com/shadcn.png"
              className="size-6"
              alt="User"
            />
            <SidebarLabel>John Doe</SidebarLabel>
          </SidebarItem>
        </SidebarSection>
      </SidebarFooter>
    </Sidebar>
  ),
}

export const Compact: Story = {
  decorators: [
    (Story) => (
      <div className="h-[600px] w-16 border-r border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <Sidebar>
      <SidebarBody className="items-center">
        <SidebarSection>
          <SidebarItem href="#" current>
            <HomeIcon className="size-5" data-slot="icon" />
          </SidebarItem>
          <SidebarItem href="#">
            <InboxIcon className="size-5" data-slot="icon" />
          </SidebarItem>
          <SidebarItem href="#">
            <RectangleStackIcon className="size-5" data-slot="icon" />
          </SidebarItem>
          <SidebarItem href="#">
            <FlagIcon className="size-5" data-slot="icon" />
          </SidebarItem>
        </SidebarSection>

        <SidebarSpacer />

        <SidebarSection>
          <SidebarItem href="#">
            <Cog6ToothIcon className="size-5" data-slot="icon" />
          </SidebarItem>
        </SidebarSection>
      </SidebarBody>
    </Sidebar>
  ),
}
